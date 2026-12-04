"""Read-only company descriptions, with observation times and immutable evidence."""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta
import json
import os
from pathlib import Path
import re

from crowding_monitor_data import TZ, session


def fetch_business_profile(code):
    from bs4 import BeautifulSoup
    digits = str(code)[-6:]
    if not re.fullmatch(r'\d{6}', digits):
        raise ValueError('Invalid stock identifier')
    url = f'https://money.finance.sina.com.cn/corp/go.php/vCI_CorpInfo/stockid/{digits}.phtml'
    with session() as client:
        response = client.get(url, timeout=15)
        response.raise_for_status()
    response.encoding = response.apparent_encoding
    soup = BeautifulSoup(response.text, 'html.parser')
    if not soup.title or digits not in soup.title.get_text():
        raise ValueError('Company page identifier mismatch')
    def field(label):
        node = next((td for td in soup.select('td.ct') if td.get_text(strip=True) == label), None)
        value = node.find_next_sibling('td') if node else None
        return value.get_text(' ', strip=True) if value else ''
    business, name = field('主营业务：'), field('公司名称：')
    if not business or not name:
        raise ValueError('Missing company description')
    return {'code': code, 'company': name, 'business': business, 'website': field('公司网址：'),
            'url': url, 'provider': '新浪财经公司资料', 'published_at': None,
            'observed_at': datetime.now(TZ).isoformat(),
            'limitation': '资料页未标业务更新日期；只作为抓取日业务分类依据，不证明今日催化或未来业绩。'}


def _resolve_profile_cache(data_dir=None) -> Path | None:
    root = data_dir or os.environ.get('QF_DATA_DIR')
    if not root:
        return None
    return Path(root) / 'business_profiles_cache.json'


def collect_business_profiles(codes, *, data_dir=None, ttl_days: int = 30):
    """批量收集公司主营资料，优先命中本地30日持久化缓存以大幅减少HTTP抓取耗时。"""
    unique_codes = sorted(set(codes))
    cache_path = _resolve_profile_cache(data_dir)
    cache_data = {}
    if cache_path and cache_path.exists():
        try:
            cache_data = json.loads(cache_path.read_text(encoding='utf-8')) or {}
        except Exception:
            cache_data = {}

    now = datetime.now(TZ)
    cutoff = now - timedelta(days=ttl_days)
    profiles, errors, to_fetch = {}, [], []
    for code in unique_codes:
        cached = cache_data.get(code)
        if isinstance(cached, dict) and cached.get('business'):
            obs = cached.get('observed_at')
            try:
                if obs and datetime.fromisoformat(obs) >= cutoff:
                    profiles[code] = cached
                    continue
            except Exception:
                pass
        to_fetch.append(code)

    def one(code):
        try:
            return code, fetch_business_profile(code), None
        except Exception as exc:
            return code, None, {'kind': 'business_profile', 'code': code, 'error': type(exc).__name__}

    if to_fetch:
        updated = False
        with ThreadPoolExecutor(max_workers=4) as pool:
            for code, record, error in pool.map(one, to_fetch):
                if record:
                    profiles[code] = record
                    cache_data[code] = record
                    updated = True
                if error:
                    errors.append(error)
        if updated and cache_path:
            try:
                cache_path.parent.mkdir(parents=True, exist_ok=True)
                cache_path.write_text(json.dumps(cache_data, ensure_ascii=False, indent=2), encoding='utf-8')
            except Exception:
                pass

    return profiles, errors
