"""
Unit tests for src/ai_tactics_recap.py
"""

import json
from pathlib import Path
import pytest

from ai_tactics_recap import (
    is_gemini_available,
    update_tactics_recap_file,
    get_default_market_facts_0924,
)


def test_is_gemini_available_env(monkeypatch):
    import ai_tactics_recap

    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEY", "test_key")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEY_2", "")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEYS", "")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_ENABLE", True)
    monkeypatch.setattr(ai_tactics_recap, "CPA_ENABLE", False)
    monkeypatch.setattr(ai_tactics_recap, "CPA_API_KEY", "")
    assert is_gemini_available() is True

    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEY", "")
    assert is_gemini_available() is False

    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEY_2", "backup_key")
    assert is_gemini_available() is True

    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEY_2", "")
    monkeypatch.setattr(ai_tactics_recap, "CPA_ENABLE", True)
    monkeypatch.setattr(ai_tactics_recap, "CPA_API_KEY", "cpa_test_key")
    assert is_gemini_available() is True

    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEY", "test_key")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_ENABLE", False)
    monkeypatch.setattr(ai_tactics_recap, "CPA_ENABLE", False)
    assert is_gemini_available() is False


def test_update_tactics_recap_mocked_gemini(tmp_path, monkeypatch):
    import ai_tactics_recap

    # 1. Setup temporary file
    fake_recap = {
        "report_date": "2026-09-23",
        "target_date": "2026-09-24",
        "status_summary": {"tactical_stance": "old"},
        "tactics_system": [{"name": "战法1"}],
        "today_recap": {"market_qualitative": "old", "zhongjun_analysis": "old"},
        "yesterday_comparison": [],
        "tomorrow_plan": {"auction_beacons": []},
    }
    recap_file = tmp_path / "tactics_recap.json"
    recap_file.write_text(json.dumps(fake_recap, ensure_ascii=False), encoding="utf-8")
    history_file = tmp_path / "tactics_recap_history.jsonl"

    monkeypatch.setattr(ai_tactics_recap, "TACTICS_RECAP_PATH", recap_file)
    monkeypatch.setattr(ai_tactics_recap, "TACTICS_HISTORY_PATH", history_file)

    # 2. Mock call_gemini_json
    mock_ai_output = {
        "market_qualitative": "今日市场普跌，资金防御。",
        "zhongjun_analysis": "中军回踩均线承接良好。",
        "yesterday_comparison": [
            {
                "point": "【P0 龙头】",
                "yesterday_plan": "冲高止盈",
                "today_reality": "早盘冲高20%",
                "result_badge": "✅ 完全兑现",
                "badge_color": "#3fb950",
                "eval": "执行完美",
            }
        ],
        "auction_beacons": [
            {
                "beacon": "雷达 1",
                "target": "总高标",
                "metric": "竞价金额>5000万",
                "judgment": "高开可看高一线",
            }
        ],
    }

    monkeypatch.setattr(ai_tactics_recap, "call_gemini_json", lambda *a, **kw: mock_ai_output)

    # 3. Execute
    res = update_tactics_recap_file(report_date="2026-09-24", target_date="2026-09-25",
                                    market_facts=get_default_market_facts_0924())

    # 4. Verify in-memory result
    assert res["facts_source"] == "report_context"
    assert res["status_summary"]["core_beacons"].startswith("新华文轩(5板")
    assert res["report_date"] == "2026-09-24"
    assert res["target_date"] == "2026-09-25"
    assert res["today_recap"]["market_qualitative"] == "今日市场普跌，资金防御。"
    assert res["today_recap"]["zhongjun_analysis"] == "中军回踩均线承接良好。"
    assert res["yesterday_comparison"][0]["result_badge"] == "✅ 完全兑现"
    assert res["tomorrow_plan"]["auction_beacons"][0]["beacon"] == "雷达 1"

    # 5. Verify file written atomically
    saved = json.loads(recap_file.read_text(encoding="utf-8"))
    assert saved["report_date"] == "2026-09-24"

    # 6. Verify history appended
    history_lines = history_file.read_text(encoding="utf-8").strip().splitlines()
    assert len(history_lines) == 1
    h_rec = json.loads(history_lines[0])
    assert h_rec["report_date"] == "2026-09-24"
    assert h_rec["yesterday_comparison"][0]["point"] == "【P0 龙头】"


def test_update_tactics_recap_fallback_when_gemini_unavailable(tmp_path, monkeypatch):
    import ai_tactics_recap

    fake_recap = {
        "report_date": "2026-09-23",
        "today_recap": {"zhongjun_analysis": "保持不变"},
    }
    recap_file = tmp_path / "tactics_recap.json"
    recap_file.write_text(json.dumps(fake_recap, ensure_ascii=False), encoding="utf-8")
    monkeypatch.setattr(ai_tactics_recap, "TACTICS_RECAP_PATH", recap_file)
    monkeypatch.setattr(ai_tactics_recap, "call_gemini_json", lambda *a, **kw: None)

    res = update_tactics_recap_file(report_date="2026-09-24", target_date="2026-09-25",
                                    market_facts=get_default_market_facts_0924())
    # Graceful fallback: file is untouched
    assert res["report_date"] == "2026-09-23"
    assert res["today_recap"]["zhongjun_analysis"] == "保持不变"


def test_update_tactics_recap_skips_without_same_day_facts(tmp_path, monkeypatch):
    """缺行情或日期对不上时不许调 AI —— 曾经默认回落到写死的 9/24 盘面, 每天冒充当天生成对账。"""
    import ai_tactics_recap

    recap_file = tmp_path / "tactics_recap.json"
    recap_file.write_text(json.dumps({"report_date": "2026-09-24"}), encoding="utf-8")
    monkeypatch.setattr(ai_tactics_recap, "TACTICS_RECAP_PATH", recap_file)
    calls = []
    monkeypatch.setattr(ai_tactics_recap, "call_gemini_json", lambda *a, **kw: calls.append(1) or {})

    for facts in (None, get_default_market_facts_0924()):
        res = update_tactics_recap_file(report_date="20260925", target_date="2026-09-28", market_facts=facts)
        assert res["report_date"] == "2026-09-24"
    assert calls == []


def test_dual_gemini_keys_race_on_hydrogen_and_return_fastest(monkeypatch):
    """验证双 Key 同时并发调用 gemini-4-hydrogen，先出结果立即返回，且不引入 3.6 保底。"""
    import time
    import ai_tactics_recap

    monkeypatch.setattr(ai_tactics_recap, "GEMINI_ENABLE", True)
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEY", "key_alpha")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEY_2", "key_beta")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEYS", "")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_MODEL", "gemini-4-hydrogen")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_FALLBACK_MODEL", "gemini-3-flash-preview")
    monkeypatch.setattr(ai_tactics_recap, "CPA_ENABLE", False)
    monkeypatch.setattr(ai_tactics_recap, "CPA_API_KEY", "")

    assert ai_tactics_recap.get_gemini_api_keys() == ["key_alpha", "key_beta"]

    seen_calls = []

    class FakeResp:
        def __init__(self, code, data=None, text=""):
            self.status_code = code
            self._data = data
            self.text = text

        def json(self):
            return self._data

    def fake_post(url, json=None, timeout=None, **kwargs):
        seen_calls.append(url)
        assert "3.6" not in url
        if "key=key_alpha" in url:
            time.sleep(0.35)
            return FakeResp(200, {"candidates": [{"content": {"parts": [{"text": '{"winner": "alpha"}'}]}}]})
        if "key=key_beta" in url:
            time.sleep(0.02)
            return FakeResp(200, {"candidates": [{"content": {"parts": [{"text": '{"winner": "beta"}'}]}}]})
        return FakeResp(500, text="unexpected")

    monkeypatch.setattr(ai_tactics_recap.requests, "post", fake_post)

    t0 = time.monotonic()
    result = ai_tactics_recap.call_gemini_json("测试双key竞速")
    elapsed = time.monotonic() - t0

    assert result == {"winner": "beta"}
    # 必须直接采用最快返回的 beta，而不是阻塞等待 0.35s 的 alpha
    assert elapsed < 0.25
    assert any("gemini-4-hydrogen:generateContent?key=key_alpha" in u for u in seen_calls)
    assert any("gemini-4-hydrogen:generateContent?key=key_beta" in u for u in seen_calls)
    assert all("3.6" not in u for u in seen_calls)


def test_cpa_and_studio_keys_race_concurrently_on_hydrogen(monkeypatch):
    """验证 AI Studio 直连 Key 与 CPA 网关 Key 同时并发竞速 gemini-4-hydrogen。"""
    import time
    import ai_tactics_recap

    monkeypatch.setattr(ai_tactics_recap, "GEMINI_ENABLE", True)
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEY", "studio_key")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEY_2", "")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEYS", "")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_MODEL", "gemini-4-hydrogen")
    monkeypatch.setattr(ai_tactics_recap, "CPA_ENABLE", True)
    monkeypatch.setattr(ai_tactics_recap, "CPA_BASE_URL", "http://127.0.0.1:8317")
    monkeypatch.setattr(ai_tactics_recap, "CPA_API_KEY", "cpa_secret_key")
    monkeypatch.setattr(ai_tactics_recap, "CPA_MODEL", "gemini-4-hydrogen-xhigh")

    seen = []

    class FakeResp:
        def __init__(self, code, data=None, text=""):
            self.status_code = code
            self._data = data
            self.text = text

        def json(self):
            return self._data

    def fake_post(url, json=None, timeout=None, **kwargs):
        seen.append((url, kwargs.get("headers")))
        if "generativelanguage.googleapis.com" in url:
            time.sleep(0.35)
            return FakeResp(200, {"candidates": [{"content": {"parts": [{"text": '{"via": "studio"}'}]}}]})
        if "127.0.0.1:8317" in url:
            time.sleep(0.02)
            return FakeResp(200, {"candidates": [{"content": {"parts": [
                {"thought": True, "text": ""},
                {"thoughtSignature": "sig", "text": '```json\n{"via": "cpa"}\n```'},
            ]}}]})
        return FakeResp(500, text="unexpected")

    monkeypatch.setattr(ai_tactics_recap.requests, "post", fake_post)

    t0 = time.monotonic()
    res = ai_tactics_recap.call_gemini_json("测试双通道竞速")
    elapsed = time.monotonic() - t0

    assert res == {"via": "cpa"}
    assert elapsed < 0.25
    assert any("127.0.0.1:8317/v1beta/models/gemini-4-hydrogen-xhigh:generateContent" in u and (h or {}).get("x-goog-api-key") == "cpa_secret_key" for u, h in seen)
    assert any("generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=studio_key" in u for u, _ in seen)


def test_get_gemini_api_keys_deduplicates_identical_keys(monkeypatch):
    import ai_tactics_recap

    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEY", "same_key")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEY_2", "same_key")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEYS", "same_key, extra_key")
    assert ai_tactics_recap.get_gemini_api_keys() == ["same_key", "extra_key"]


def test_hydrogen_retries_transient_503_before_fallback_and_records_meta(monkeypatch):
    """CPA 偶发 503 应先在同一优先轮重试 gemini-4-hydrogen-xhigh，不直接降级到备用模型."""
    import ai_tactics_recap

    monkeypatch.setattr(ai_tactics_recap, "GEMINI_ENABLE", True)
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEY", "studio_key")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEY_2", "")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_API_KEYS", "")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_MODEL", "gemini-4-hydrogen")
    monkeypatch.setattr(ai_tactics_recap, "GEMINI_FALLBACK_MODEL", "gemini-3-flash-preview")
    monkeypatch.setattr(ai_tactics_recap, "CPA_ENABLE", True)
    monkeypatch.setattr(ai_tactics_recap, "CPA_BASE_URL", "http://127.0.0.1:8317")
    monkeypatch.setattr(ai_tactics_recap, "CPA_API_KEY", "cpa_key")
    monkeypatch.setattr(ai_tactics_recap, "CPA_MODEL", "gemini-4-hydrogen-xhigh")
    monkeypatch.setattr(ai_tactics_recap.time, "sleep", lambda _s: None)

    calls = []
    cpa_attempts = {"n": 0}

    class FakeResp:
        def __init__(self, code, data=None, text=""):
            self.status_code = code
            self._data = data
            self.text = text

        def json(self):
            return self._data

    def fake_post(url, json=None, timeout=None, **kwargs):
        calls.append(url)
        if "127.0.0.1:8317" in url:
            assert "gemini-4-hydrogen-xhigh" in url
            cpa_attempts["n"] += 1
            if cpa_attempts["n"] == 1:
                return FakeResp(503, text="high demand")
            return FakeResp(200, {"candidates": [{"content": {"parts": [{"text": '{"via": "cpa_retry"}'}]}}]})
        return FakeResp(503, text="studio busy")

    monkeypatch.setattr(ai_tactics_recap.requests, "post", fake_post)

    res = ai_tactics_recap.call_gemini_json("测试瞬态503重试", model="gemini-4-hydrogen")
    assert res == {"via": "cpa_retry"}
    assert cpa_attempts["n"] == 2
    assert all("gemini-3-flash" not in u and "gemini-2.5-flash" not in u for u in calls)
    meta = ai_tactics_recap.get_last_gemini_call_meta()
    assert meta["channel"] == "CPA"
    assert meta["model"] == "gemini-4-hydrogen-xhigh"


