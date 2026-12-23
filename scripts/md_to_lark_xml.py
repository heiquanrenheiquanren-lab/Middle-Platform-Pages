#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 PRD Markdown 转换为飞书 DocxXML（用于 lark-cli docs +update --doc-format xml）。

支持：标题 / 段落 / 有序无序列表 / 引用块 / 表格（表内可内嵌 <ul><li>）/ 链接 /
行内代码 / 加粗 / 斜体 / 内嵌 HTML 标记（<span text-color="red">、<br> 等）/
mermaid 代码块 → 飞书画板。

用法： python3 scripts/md_to_lark_xml.py <input.md> <output.xml>
"""
import re
import sys

TAG_RE = re.compile(r'</?(?:span|b|em|strong|br|ul|li|ol|code|a)\b[^>]*>')
SEP_RE = re.compile(r'\s*:?-{2,}:?\s*')


def esc(s: str) -> str:
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def inline(text: str) -> str:
    """行内 Markdown → XML（保护原有 HTML 标签与行内代码）"""
    tags, codes = [], []

    def keep_tag(m):
        tags.append(m.group(0))
        return '\x00%d\x00' % (len(tags) - 1)

    t = TAG_RE.sub(keep_tag, text)

    def keep_code(m):
        codes.append(m.group(1))
        return '\x01%d\x01' % (len(codes) - 1)

    t = re.sub(r'`([^`]*)`', keep_code, t)
    t = esc(t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)

    def link(m):
        label, url = m.group(1), m.group(2)
        if url.startswith('#'):
            return label
        return '<a href="%s">%s</a>' % (url, label)

    t = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', link, t)
    t = re.sub(r'(?<!\*)\*([^*\n]+)\*(?!\*)', r'<em>\1</em>', t)
    t = re.sub(r'\x01(\d+)\x01', lambda m: '<code>%s</code>' % esc(codes[int(m.group(1))]), t)
    t = re.sub(r'\x00(\d+)\x00', lambda m: tags[int(m.group(1))], t)
    t = re.sub(r'<br\s*/?>', '<br/>', t)
    return t


def cell_xml(cell: str) -> str:
    body = inline(cell)
    if body.startswith('<ul>') or body.startswith('<ol>'):
        return '<td vertical-align="top">%s</td>' % body
    return '<td vertical-align="top"><p>%s</p></td>' % body


def convert(md_text: str) -> str:
    lines = md_text.splitlines()
    out, title, i = [], None, 0
    n = len(lines)
    while i < n:
        s = lines[i].strip()
        if not s:
            i += 1
            continue
        # 代码块
        if s.startswith('```'):
            lang = s[3:].strip()
            j = i + 1
            buf = []
            while j < n and not lines[j].strip().startswith('```'):
                buf.append(lines[j])
                j += 1
            code = '\n'.join(buf)
            if lang.startswith('mermaid'):
                out.append('<whiteboard type="mermaid">\n%s\n</whiteboard>' % code)
            else:
                out.append('<pre lang="%s"><code>%s</code></pre>' % (lang, esc(code)))
            i = j + 1
            continue
        # 标题
        m = re.match(r'^(#{1,6}) (.*)$', s)
        if m:
            level = len(m.group(1))
            text = inline(m.group(2).strip())
            if level == 1 and title is None:
                title = text
            else:
                out.append('<h%d>%s</h%d>' % (level, text, level))
            i += 1
            continue
        if s == '---':
            out.append('<hr/>')
            i += 1
            continue
        # 表格
        if s.startswith('|'):
            rows = []
            while i < n and lines[i].strip().startswith('|'):
                rows.append([c.strip() for c in lines[i].strip().strip('|').split('|')])
                i += 1
            head, body = rows[0], rows[1:]
            if body and all(SEP_RE.fullmatch(c) for c in body[0]):
                body = body[1:]
            parts = ['<table>', '<thead><tr>']
            for c in head:
                parts.append('<th background-color="light-gray"><p>%s</p></th>' % inline(c))
            parts.append('</tr></thead><tbody>')
            for r in body:
                parts.append('<tr>')
                for c in r:
                    parts.append(cell_xml(c))
                parts.append('</tr>')
            parts.append('</tbody></table>')
            out.append(''.join(parts))
            continue
        # 引用块
        if s.startswith('>'):
            qlines = []
            while i < n and lines[i].lstrip().startswith('>'):
                content = lines[i].lstrip()[1:]
                if content.startswith(' '):
                    content = content[1:]
                qlines.append(content)
                i += 1
            paras, cur = [], []
            for q in qlines:
                if q.strip() == '':
                    if cur:
                        paras.append(' '.join(cur))
                        cur = []
                else:
                    cur.append(q.strip())
            if cur:
                paras.append(' '.join(cur))
            out.append('<blockquote>' + ''.join('<p>%s</p>' % inline(p) for p in paras) + '</blockquote>')
            continue
        # 有序列表
        if re.match(r'^\d+\. ', s):
            items = []
            while i < n and re.match(r'^\d+\. ', lines[i].strip()):
                items.append(inline(re.sub(r'^\d+\. ', '', lines[i].strip())))
                i += 1
            out.append('<ol>' + ''.join('<li>%s</li>' % x for x in items) + '</ol>')
            continue
        # 无序列表
        if s.startswith('- '):
            items = []
            while i < n and lines[i].strip().startswith('- '):
                items.append(inline(lines[i].strip()[2:]))
                i += 1
            out.append('<ul>' + ''.join('<li>%s</li>' % x for x in items) + '</ul>')
            continue
        # 普通段落
        para = []
        while i < n:
            t = lines[i].strip()
            if (not t or t.startswith('#') or t.startswith('|') or t.startswith('>')
                    or t.startswith('```') or t == '---' or t.startswith('- ')
                    or re.match(r'^\d+\. ', t)):
                break
            para.append(t)
            i += 1
        out.append('<p>%s</p>' % inline(' '.join(para)))

    head = '<title>%s</title>' % (title or '未命名文档')
    return head + '\n' + '\n'.join(out) + '\n'


if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]
    md = open(src, encoding='utf-8').read()
    xml = convert(md)
    open(dst, 'w', encoding='utf-8').write(xml)
    print('converted', len(md), '->', len(xml), 'chars')
