"""Check the economically significant edge cases of flat-price window expiry."""
import importlib.util
from pathlib import Path

import pandas as pd
import pytest

spec = importlib.util.spec_from_file_location('watch_builder', Path(__file__).resolve().parents[1]/'tools/build_regulation_watch.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def frames(prices):
    dates=pd.bdate_range('2026-01-01',periods=len(prices))
    return (pd.DataFrame({'date':dates,'close_used':prices}),
            pd.DataFrame({'date':dates,'index_close':[100.0]*len(prices)}))


def test_expiring_low_base_releases_space_only_after_it_leaves_window():
    p,i=frames([10.0]+[19.0]*10)
    r=module.flat_projection(p,i,1)
    assert r[0]['price']==pytest.approx(20)
    assert r[0]['space_pct']==pytest.approx((20/19-1)*100)
    # Once 10-day base expires, the 30-day channel still caps at 30, not 38.
    assert r[1]['window']==30
    assert r[1]['price']==pytest.approx(30)


def test_missing_middle_session_is_not_compressed_into_a_valid_window():
    p,i=frames([10.0,None]+[19.0]*8)
    r=module.flat_projection(p,i,0)
    assert r[0]['price']==pytest.approx(38)


def test_lower_classification_index_lowers_trigger_price():
    p,i=frames([10.0]+[19.0]*10)
    i.loc[len(i)-1,'index_close']=99
    r=module.flat_projection(p,i,0)
    assert r[0]['price']==pytest.approx(19.9)
