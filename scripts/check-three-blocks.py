#!/usr/bin/env python3
"""测量页面纵向三块（查询卡片/操作按钮行/列表卡片）的对齐与间距。

用法:
  python3 check-three-blocks.py [--base http://localhost:8899] <page-slug> [<page-slug> ...]
  python3 check-three-blocks.py inventory-adjustments --ref purchase-plan-2

page-slug 为 pages/ 下的目录名。--ref 指定参考页，输出与参考页的 PASS/FAIL 对照。
需要本地 http 服务已启动，且环境中已安装 playwright（pip install playwright）。
"""
import argparse
import os
import json
import sys

MEASURE_JS = """() => {
  const pick = () =>
    document.querySelector('.query-panel,.query-card,.ui-query-card,.product-query-card,.mapping-query-card,.workflow-query,.user-query,.filter-panel');
  const strip = () =>
    document.querySelector('.action-strip,.fba-tool-strip,.toolbar,.product-actions,.mapping-actions,.ui-action-row,.page-action-bar,.action-bar,.list-action-bar');
  const list = () =>
    document.querySelector('.status-card,.list-card,.ui-list-card,.product-table-card,.mapping-table-card,.plan-list-card,.fba-list-card,.business-card,.table-card,.status-bar,.table-area,.list-panel,.workflow-list');
  const box = el => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {x: +r.x.toFixed(1), right: +r.right.toFixed(1), top: +r.top.toFixed(1), bottom: +r.bottom.toFixed(1)};
  };
  const q = pick(), s = strip(), l = list();
  const bq = box(q), bs = box(s), bl = box(l);
  const out = {query: bq, action: bs, list: bl};
  if (bq && bs) out.gap_query_action = +(bs.top - bq.bottom).toFixed(1);
  if (bs && bl) out.gap_action_list = +(bl.top - bs.bottom).toFixed(1);
  if (bs) out.action_height = +(bs.bottom - bs.top).toFixed(1);
  if (q) out.query_padding = getComputedStyle(q).padding;
  return out;
}"""


def measure(page, base, slug):
    url = f'{base.rstrip("/")}/pages/{slug}/index.html'
    page.goto(url, wait_until='domcontentloaded')
    page.wait_for_timeout(700)
    return page.evaluate(MEASURE_JS)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('slugs', nargs='+')
    ap.add_argument('--base', default='http://localhost:8899')
    ap.add_argument('--ref', help='参考页 slug，用于 PASS/FAIL 对照')
    args = ap.parse_args()

    from playwright.sync_api import sync_playwright

    exe = os.getenv('CHROME_BIN')
    launch_kwargs = {'executable_path': exe} if exe else {'channel': 'chrome'}
    results = {}
    with sync_playwright() as p:
        browser = p.chromium.launch(**launch_kwargs)
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        all_slugs = ([args.ref] if args.ref else []) + args.slugs
        for slug in dict.fromkeys(all_slugs):
            try:
                results[slug] = measure(page, args.base, slug)
            except Exception as e:
                results[slug] = {'error': str(e)[:120]}
        browser.close()

    print(json.dumps(results, ensure_ascii=False, indent=2))

    for slug, result in results.items():
        if not all(result.get(block) for block in ('query', 'action', 'list')):
            sys.exit(f'FAIL {slug}: 测量不完整')

    if args.ref:
        ref = results[args.ref]
        ok = True
        for slug in args.slugs:
            cur = results.get(slug, {})
            if 'error' in cur or not cur.get('query') or not cur.get('action') or not cur.get('list'):
                print(f'FAIL {slug}: 测量不完整')
                ok = False
                continue
            checks = [
                cur['query']['x'] == cur['action']['x'] == cur['list']['x'],
                cur['query']['right'] == cur['action']['right'] == cur['list']['right'],
                cur.get('gap_query_action') == ref.get('gap_query_action'),
                cur.get('gap_action_list') == ref.get('gap_action_list'),
                cur.get('action_height') == ref.get('action_height'),
            ]
            status = 'PASS' if all(checks) else 'FAIL'
            if status == 'FAIL':
                ok = False
            print(f'{status} {slug} vs {args.ref}')
        sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
