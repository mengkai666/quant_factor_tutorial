# -*- coding: utf-8 -*-
"""mobile_stock_catalysts 单元测试：验证板块、概念、涨停原因与电报催化融合逻辑。"""
from __future__ import annotations

import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT / "src") not in sys.path:
    sys.path.insert(0, str(ROOT / "src"))

import mobile_stock_catalysts as msc


class _FakeCLSClient:
    def __init__(self, up_reasons: dict[str, str], telegraphs: list[dict] | None = None):
        self._up_reasons = up_reasons
        self._telegraphs = telegraphs or []
        self.requested_chunks: list[list[str]] = []

    def get_stock_up_reason(self, codes):
        chunk = list(codes)
        self.requested_chunks.append(chunk)
        return {c: self._up_reasons[c] for c in chunk if c in self._up_reasons}

    def get_telegraph_list(self, category="", rn=80):
        if category == "red":
            return [t for t in self._telegraphs if t.get("is_red")][:rn]
        return list(self._telegraphs)[:rn]


def test_enrich_merges_kaipanla_cls_and_prioritizes_direct_telegraph():
    fake_cls = _FakeCLSClient(
        up_reasons={
            "sz002197": "华为昇腾+算力租赁+国有企业|公司依托华中地区算力中心资源，携手生态伙伴深化智算业务合作。",
            "sz000158": "华为鸿蒙+信创|华为核心战略合作伙伴，深度参与鸿蒙生态交付与政企国产化底座建设。",
        },
        telegraphs=[
            {
                "id": "t_sector",
                "title": "工信部加快全国算力基础设施协同调度",
                "brief": "政策持续加码智算中心建设与算力租赁需求。",
                "time": 1764552000,
                "is_red": True,
                "stock_list": [],
                "plate_list": [{"name": "算力租赁"}],
            },
            {
                "id": "t_direct",
                "title": "证通电子回应智算中心上架进展：算力资源订单稳步推进",
                "brief": "公司大湾区与华中算力机柜利用率持续提升。",
                "time": 1764552600,
                "is_red": False,
                "stock_list": [{"code": "002197", "name": "证通电子"}],
                "plate_list": [{"name": "AI算力"}],
            },
        ],
    )

    plate_resumption = {
        "plates": [
            {
                "plate_name": "其他",
                "stocks": [
                    {
                        "code": "002197",
                        "core_concept": "算力租赁",
                        "tags": "算力租赁、东数西算、融资融券",
                        "reason_text": "据2026年半年报表示，公司持续推进智算中心上架率提升及金融科技数字化转型。",
                    }
                ],
            },
            {
                "plate_name": "AI算力",
                "stocks": [
                    {
                        "code": "000158",
                        "core_concept": "华为鸿蒙",
                        "tags": "华为鸿蒙、信创、华为昇腾",
                        "reason_text": "华为核心战略合作伙伴，深度参与鸿蒙生态交付与政企国产化底座建设。其余细节补充说明。",
                    }
                ],
            },
        ]
    }

    mood_module = {
        "tianti_stocks": [
            {"code": "002197", "name": "证通电子", "plate_name": "其他", "height": 5}
        ]
    }
    focus_stocks = [
        {"code": "sz000158", "name": "常山北明", "sector": "其他"}
    ]
    strategy_module = {
        "baotuan_stock_targets": [
            {
                "sector": "AI算力",
                "stock_details": [
                    {"code": "sz002197", "name": "证通电子"},
                ],
            }
        ]
    }

    msc.enrich_mobile_bundle_stock_catalysts(
        cls_client=fake_cls,
        plate_resumption=plate_resumption,
        dingpan_module={},
        mood_module=mood_module,
        focus_stocks=focus_stocks,
        strategy_module=strategy_module,
        report_date="",
    )

    # 1) 天梯里的 002197 应过滤掉无意义的 "其他"，回退至财联社板块概念
    tianti_row = mood_module["tianti_stocks"][0]
    assert tianti_row["plate_name"] == "华为昇腾"
    assert tianti_row["sector_label"] == "华为昇腾"
    assert "国有企业" not in tianti_row["concept_tags"]
    assert "融资融券" not in tianti_row["concept_tags"]
    assert len(tianti_row["concept_tags"]) <= 4
    assert "算力租赁" in tianti_row["concept_tags"]
    assert tianti_row["reason_source"] == "开盘啦+财联社"
    assert "【财联社补充】" in tianti_row["limit_reason"]

    # 2) 直击个股的电报应排在同板块题材电报之前
    assert len(tianti_row["catalyst_news"]) == 2
    assert tianti_row["catalyst_news"][0]["match_type"] == "个股直击"
    assert tianti_row["catalyst_news"][0]["title"].startswith("证通电子")
    assert tianti_row["catalyst_news"][1]["match_type"] == "题材催化"

    # 3) 策略页逐股详情与 Focus 池同样完成补齐
    strat_detail = strategy_module["baotuan_stock_targets"][0]["stock_details"][0]
    assert strat_detail["sector_label"] == "AI算力"
    assert strat_detail["limit_reason"] == tianti_row["limit_reason"]
    assert focus_stocks[0]["sector"] == "AI算力"
    assert "华为鸿蒙" in focus_stocks[0]["concept_tags"]
    # 相同重叠原因应走去重分支而非重复拼接【财联社补充】
    assert "【财联社补充】" not in focus_stocks[0]["limit_reason"]


def test_enrich_offline_fallback_uses_local_evidence_and_handles_missing_apis(tmp_path, monkeypatch):
    ev_dir = tmp_path / "hot_theme_evidence"
    ev_dir.mkdir(parents=True)
    report_date = "2026-12-01"
    (ev_dir / f"{report_date}.json").write_text(
        json.dumps(
            {
                "sources": {
                    "watch": {
                        "value": {
                            "items": [
                                {
                                    "title": "商业航天发射窗口临近，卫星载荷产业链持续活跃",
                                    "content": "中国卫通等卫星运营及地面终端企业订单预期升温。",
                                    "published_at": "2026-12-01T14:20:00",
                                    "kind": "点评复盘",
                                    "stocks": [{"StockID": "sh601698", "Name": "中国卫通"}],
                                }
                            ]
                        }
                    }
                }
            },
            ensure_ascii=False,
        ),
        encoding="utf-8",
    )
    monkeypatch.setattr(msc, "DATA_DIR", tmp_path)

    focus_stocks = [{"code": "601698", "name": "中国卫通", "sector": "商业航天"}]
    msc.enrich_mobile_bundle_stock_catalysts(
        cls_client=None,
        plate_resumption=None,
        dingpan_module=None,
        mood_module=None,
        focus_stocks=focus_stocks,
        strategy_module=None,
        report_date=report_date,
    )

    row = focus_stocks[0]
    assert row["sector_label"] == "商业航天"
    assert len(row["catalyst_news"]) == 1
    assert row["catalyst_news"][0]["match_type"] == "个股直击"
    assert row["catalyst_news"][0]["source"] == "财联社看盘"
    assert row["catalyst_news"][0]["time_str"] == "12-01 14:20"
