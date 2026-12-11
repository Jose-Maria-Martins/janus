"""Port the Segurinho .dc.html mockups into the app's React screens.

Usage, from the repo root:
    python3 scripts/port-segurinho-mockups.py design/segurinho-mockups .

For every mockup it writes src/segurinho/screens/<Name>.tsx (the markup),
<Name>.logic.ts (the mockup's own logic, as written) and <Name>.css (its styles,
scoped to the screen), and saves inline images to public/segurinho/img/.
Run it again after changing a mockup; don't edit the generated files by hand.
"""
import hashlib
import base64
import html
import json
import os
import re
import sys
from html.parser import HTMLParser

MK, APP = sys.argv[1], sys.argv[2]
OUT = os.path.join(APP, 'src/segurinho/screens')
IMG_OUT = os.path.join(APP, 'public/segurinho/img')
os.makedirs(OUT, exist_ok=True)
os.makedirs(IMG_OUT, exist_ok=True)

ROUTES = {
    'Welcome': '/welcome', 'WelcomeDesktop': '/welcome',
    'Login': '/welcome/login', 'LoginDesktop': '/welcome/login',
    'SignUp': '/welcome/account', 'SignUpDesktop': '/welcome/account',
    'Connect': '/welcome/connect', 'ConnectDesktop': '/welcome/connect',
    'Insurers': '/welcome/insurers', 'InsurersDesktop': '/welcome/insurers',
    'Consent': '/welcome/consent', 'ConsentDesktop': '/welcome/consent',
    'Tracking': '/welcome/arriving', 'TrackingDesktop': '/welcome/arriving',
    'Main': '/', 'HomeDesktop': '/',
    'CheckIn': '/check-in', 'CheckInDesktop': '/check-in',
    'Buy': '/buy', 'BuyDesktop': '/buy',
    'BuyReview': '/buy/bike', 'BuyReviewDesktop': '/buy/bike',
    'Policies': '/policies', 'PoliciesDesktop': '/policies',
    'PolicyDetail': '/policies/open', 'PolicyDesktop': '/policies/open',
    'CompareOffers': '/compare', 'CompareDesktop': '/compare',
    'Ask': '/ask', 'AskDesktop': '/ask',
    'Claims': '/claims', 'ClaimsDesktop': '/claims',
    'ReportCovered': '/claims/new', 'ReportCoveredDesktop': '/claims/new',
    'ClaimDetail': '/claims/open', 'ClaimDetailDesktop': '/claims/open',
    'Profile': '/profile', 'ProfileDesktop': '/profile',
}
BLOBS = {
    'fc9c6de911f6f11f1e8ecf5ae06cda27': '/segurinho/ageas.png',
    'f8d9111ff794da7d20931d810ff83752': '/segurinho/allianz.png',
    '2c5c740f0f176f5af7c327d175a7a4bd': '/segurinho/generali.png',
    'b3be3cb056adec5db6a00406a5e0cb8f': '/segurinho/tranquilidade.png',
    'ac7a0322573ff84ab339d416fb82b8ac': '/segurinho/rita.png',
    '2750ed4c97d42d83740cf9df2bccbb2e': '/segurinho/me.png',
}
BOOL_ATTRS = {'open', 'disabled', 'checked', 'defaultChecked', 'hidden', 'required', 'readOnly', 'autoFocus', 'multiple', 'selected', 'novalidate', 'noValidate'}
VOID = {'input', 'img', 'br', 'hr', 'meta', 'link', 'source', 'col', 'wbr'}
FLEXY = re.compile(r'display:\s*(inline-)?(flex|grid)')
INLINE = {'a', 'span', 'strong', 'em', 'b', 'i', 'img', 'code', 'small', 'br', 'abbr', 'mark', 'sup', 'sub', 'time', 'kbd', 'q', 'x-import', 'link-a'}
ATTR = {
    'class': 'className', 'for': 'htmlFor', 'onclick': 'onClick', 'tabindex': 'tabIndex', 'readonly': 'readOnly',
    'onsubmit': 'onSubmit', 'onchange': 'onChange', 'oninput': 'onInput',
    'onpointerdown': 'onPointerDown', 'onpointermove': 'onPointerMove', 'onpointerup': 'onPointerUp', 'onpointerleave': 'onPointerLeave',
    'maxlength': 'maxLength', 'autocomplete': 'autoComplete', 'inputmode': 'inputMode', 'enterkeyhint': 'enterKeyHint',
    'autofocus': 'autoFocus', 'spellcheck': 'spellCheck', 'srcset': 'srcSet', 'crossorigin': 'crossOrigin',
    'colspan': 'colSpan', 'rowspan': 'rowSpan', 'viewbox': 'viewBox', 'preserveaspectratio': 'preserveAspectRatio',
    'gradientunits': 'gradientUnits', 'gradienttransform': 'gradientTransform', 'xlink:href': 'xlinkHref',
    'pathlength': 'pathLength', 'datetime': 'dateTime', 'contenteditable': 'contentEditable', 'novalidate': 'noValidate',
    'allowfullscreen': 'allowFullScreen', 'frameborder': 'frameBorder', 'accept-charset': 'acceptCharset',
}

img_cache = {}


def save_data_uri(uri):
    if uri in img_cache:
        return img_cache[uri]
    m = re.match(r'data:image/([a-z+]+);base64,(.*)', uri, re.S)
    ext = {'png': 'png', 'jpeg': 'jpg', 'jpg': 'jpg', 'webp': 'webp', 'svg+xml': 'svg', 'gif': 'gif'}[m.group(1)]
    raw = base64.b64decode(m.group(2))
    name = hashlib.sha1(raw).hexdigest()[:10] + '.' + ext
    with open(os.path.join(IMG_OUT, name), 'wb') as f:
        f.write(raw)
    img_cache[uri] = '/segurinho/img/' + name
    return img_cache[uri]


def fix_urls(s):
    s = re.sub(r'data:image/[a-z+]+;base64,[A-Za-z0-9+/=]+', lambda m: save_data_uri(m.group(0)), s)
    s = re.sub(r'/_blob/([0-9a-f]{32})', lambda m: BLOBS[m.group(1)], s)
    return s


def route_of(href):
    m = re.fullmatch(r'([A-Za-z]+)\.dc\.html(#[\w-]+)?', href)
    if not m:
        return None
    return ROUTES[m.group(1)] + (m.group(2) or '')


def camel(prop):
    if prop.startswith('--'):
        return prop
    if prop.startswith('-webkit-'):
        prop = 'Webkit-' + prop[len('-webkit-'):]
    elif prop.startswith('-moz-'):
        prop = 'Moz-' + prop[len('-moz-'):]
    parts = prop.split('-')
    return parts[0] + ''.join(p[:1].upper() + p[1:] for p in parts[1:])


def split_decls(style):
    out, buf, depth, q = [], '', 0, None
    for ch in style:
        if q:
            buf += ch
            if ch == q:
                q = None
            continue
        if ch in '"\'':
            q = ch
        elif ch == '(':
            depth += 1
        elif ch == ')':
            depth -= 1
        elif ch == ';' and depth == 0:
            out.append(buf)
            buf = ''
            continue
        buf += ch
    out.append(buf)
    return [d.strip() for d in out if d.strip()]


class Ctx:
    def __init__(self, name, keyframes):
        self.name = name
        self.keyframes = keyframes
        self.scope = []  # loop variable names
        self.idx = 0


def expr(e, ctx):
    e = e.strip()
    if e in ('true', 'false', 'null') or re.fullmatch(r'-?\d+(\.\d+)?', e):
        return e
    root = re.match(r'[A-Za-z_$][\w$]*', e)
    if not root:
        raise ValueError('odd hole %r in %s' % (e, ctx.name))
    if not re.fullmatch(r'[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*|\[\d+\])*', e):
        raise ValueError('odd hole %r in %s' % (e, ctx.name))
    return e if root.group(0) in ctx.scope else 'vals.' + e


HOLE = re.compile(r'\{\{(.*?)\}\}')


def js_str(s):
    return json.dumps(s, ensure_ascii=False)


def tpl(value, ctx):
    """Attribute value that may contain holes -> JSX expression source (without braces)."""
    holes = HOLE.findall(value)
    if not holes:
        return js_str(value)
    if HOLE.fullmatch(value.strip()):
        return expr(HOLE.fullmatch(value.strip()).group(1), ctx)
    out = '`' + HOLE.sub(lambda m: '${' + expr(m.group(1), ctx) + '}', value.replace('`', '\\`')) + '`'
    return out


def rename_anim(value, ctx):
    for k in ctx.keyframes:
        value = re.sub(r'(?<![\w-])' + re.escape(k) + r'(?![\w-])', ctx.name + '-' + k, value)
    return value


def style_obj(style, ctx, extra=None):
    items = []
    for d in split_decls(style):
        if ':' not in d:
            continue
        prop, val = d.split(':', 1)
        prop, val = prop.strip(), val.strip()
        if prop in ('animation', 'animation-name'):
            val = rename_anim(val, ctx)
        key = camel(prop)
        k = key if re.fullmatch(r'[A-Za-z]\w*', key) else js_str(key)
        items.append((k, tpl(val, ctx)))
    if extra:
        d = dict(items)
        d.update(extra)
        items = list(d.items())
    return '{ ' + ', '.join('%s: %s' % kv for kv in items) + ' }'


class Node:
    def __init__(self, tag, attrs, parent):
        self.tag, self.attrs, self.parent, self.children = tag, attrs, parent, []


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node('#root', [], None)
        self.cur = self.root

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.cur)
        self.cur.children.append(n)
        if tag not in VOID:
            self.cur = n

    def handle_startendtag(self, tag, attrs):
        self.cur.children.append(Node(tag, attrs, self.cur))

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        n = self.cur
        while n is not self.root and n.tag != tag:
            n = n.parent
        if n is not self.root:
            self.cur = n.parent

    def handle_data(self, data):
        self.cur.children.append(data)


def is_flexy(node):
    return isinstance(node, Node) and bool(FLEXY.search(dict(node.attrs).get('style') or ''))


def text_jsx(s, ctx):
    parts = []
    pos = 0
    for m in HOLE.finditer(s):
        if m.start() > pos:
            parts.append(('t', s[pos:m.start()]))
        parts.append(('e', expr(m.group(1), ctx)))
        pos = m.end()
    if pos < len(s):
        parts.append(('t', s[pos:]))
    out = ''
    for kind, v in parts:
        if kind == 'e':
            out += '{' + v + '}'
        elif re.search(r'[{}<>]', v) or v != v.strip(' ') or '  ' in v:
            out += '{' + js_str(v).replace('\u00a0', '\\u00a0') + '}'
        else:
            out += v.replace('\u00a0', '&nbsp;')
    return out


def children_jsx(node, ctx, ind):
    kids = node.children
    flexy = is_flexy(node)
    out = []
    for i, c in enumerate(kids):
        if isinstance(c, str):
            prev_ = kids[i - 1] if i > 0 else None
            next_ = kids[i + 1] if i + 1 < len(kids) else None
            t = re.sub(r'[ \t\n\r\f\v]+', ' ', c)
            if not t.strip(' '):
                if flexy or prev_ is None or next_ is None:
                    continue
                inl = lambda x: isinstance(x, str) or (isinstance(x, Node) and x.tag in INLINE)
                if inl(prev_) or inl(next_):
                    out.append(ind + "{' '}")
                continue
            if flexy:
                t = t.strip(' ')
            elif node.tag not in INLINE:
                if prev_ is None:
                    t = t.lstrip(' ')
                if next_ is None:
                    t = t.rstrip(' ')
            out.append(ind + text_jsx(t, ctx))
        else:
            out.append(node_jsx(c, ctx, ind))
    return [o for o in out if o is not None]


def attrs_jsx(node, ctx, extra_style=None, extra_class=None):
    tag = node.tag
    res = []
    for k, v in node.attrs:
        if k.startswith('hint-'):
            continue
        if k == 'style':
            res.append('style={%s}' % style_obj(v or '', ctx, extra_style))
            extra_style = None
            continue
        if k == 'class' and extra_class:
            v = extra_class + ' ' + (v or '')
            extra_class = None
        if tag == 'input' and k == 'value':
            k = 'defaultValue'
        elif tag == 'input' and k == 'checked':
            k = 'defaultChecked'
        elif tag == 'textarea' and k == 'value':
            k = 'defaultValue'
        else:
            k = ATTR.get(k, k)
            if not (k.startswith('aria-') or k.startswith('data-')) and '-' in k:
                k = camel(k)
        if v is None or (v == '' and k in BOOL_ATTRS):
            res.append(k)
            continue
        if k in ('aria-valuenow', 'aria-valuemin', 'aria-valuemax', 'aria-level', 'aria-setsize', 'aria-posinset') and re.fullmatch(r'-?\d+(\.\d+)?', v):
            res.append('%s={%s}' % (k, v))
            continue
        v = fix_urls(v)
        src = tpl(v, ctx)
        res.append('%s=%s' % (k, src if src.startswith('"') and '\\' not in src else '{' + src + '}'))
    if extra_class:
        res.insert(0, 'className="%s"' % extra_class)
    if extra_style:
        res.append('style={%s}' % ('{ ' + ', '.join('%s: %s' % kv for kv in extra_style.items()) + ' }'))
    return res


def open_tag(name, attrs):
    return '<' + name + (' ' + ' '.join(attrs) if attrs else '')


def node_jsx(node, ctx, ind, root_class=None, root_style=None):
    tag = node.tag
    a = dict(node.attrs)
    if tag == 'sc-for':
        lst = HOLE.fullmatch(a['list']).group(1)
        var = a['as']
        lst_src = expr(lst, ctx)
        ctx.idx += 1
        k = '_k%d' % ctx.idx if ctx.idx > 1 else '_k'
        ctx.scope.append(var)
        elems = [c for c in node.children if isinstance(c, Node)]
        texts = [c for c in node.children if isinstance(c, str) and c.strip()]
        if len(elems) == 1 and not texts and elems[0].tag not in ('sc-for', 'sc-if'):
            inner = node_jsx(elems[0], ctx, ind + '  ', key=k)
            body = ind + '{%s.map((%s: any, %s: number) => (\n%s\n%s))}' % (lst_src, var, k, inner, ind)
        else:
            kids = children_jsx(node, ctx, ind + '    ')
            body = ind + '{%s.map((%s: any, %s: number) => (\n%s  <Fragment key={%s}>\n%s\n%s  </Fragment>\n%s))}' % (
                lst_src, var, k, ind, k, '\n'.join(kids), ind, ind)
        ctx.scope.pop()
        ctx.idx -= 1
        ctx.uses.add('Fragment') if 'Fragment' in body else None
        return body
    if tag == 'sc-if':
        cond = expr(HOLE.fullmatch(a['value']).group(1), ctx)
        kids = children_jsx(node, ctx, ind + '    ')
        return ind + '{%s ? (\n%s  <>\n%s\n%s  </>\n%s) : null}' % (cond, ind, '\n'.join(kids), ind, ind)
    if tag == 'x-import':
        comp = a['component-from-global-scope'].split('.')[-1]
        ctx.uses.add(comp)
        props = [p for p in attrs_jsx(Node(tag, [(k, v) for k, v in node.attrs if k != 'component-from-global-scope'], None), ctx)]
        return ind + open_tag(comp, props) + ' />'
    if tag == 'dc-import':
        comp = a['name']
        ctx.uses.add(comp)
        props = ['%s="%s"' % (k, v) for k, v in node.attrs if k not in ('name',) and not k.startswith('hint-')]
        return ind + open_tag(comp, props) + ' />'
    raise RuntimeError('unreachable')


def element_jsx(node, ctx, ind, key=None, root_class=None, root_style=None):
    tag = node.tag
    a = dict(node.attrs)
    name = tag
    attrs_list = list(node.attrs)
    if tag == 'a':
        href = a.get('href') or ''
        r = route_of(href)
        if r is not None or HOLE.fullmatch(href.strip() or 'x'):
            name = 'Link'
            ctx.uses.add('Link')
            attrs_list = [('to', r if r is not None else v) if k == 'href' else (k, v) for k, v in attrs_list]
    n2 = Node(tag, attrs_list, node.parent)
    n2.children = node.children
    attrs = attrs_jsx(n2, ctx, root_style, root_class)
    if key:
        attrs.insert(0, 'key={%s}' % key)
    if tag in VOID or not node.children:
        return ind + open_tag(name, attrs) + ' />'
    kids = children_jsx(node, ctx, ind + '  ')
    if not kids:
        return ind + open_tag(name, attrs) + ' />'
    one = len(kids) == 1 and '\n' not in kids[0] and len(ind) + len(kids[0]) < 150 and not kids[0].strip().startswith('<')
    if one:
        return ind + open_tag(name, attrs) + '>' + kids[0].strip() + '</' + name + '>'
    return ind + open_tag(name, attrs) + '>\n' + '\n'.join(kids) + '\n' + ind + '</' + name + '>'


_node_jsx = node_jsx


def node_jsx(node, ctx, ind, key=None, root_class=None, root_style=None):  # noqa: F811
    if node.tag in ('sc-for', 'sc-if', 'x-import', 'dc-import'):
        s = _node_jsx(node, ctx, ind)
        return s
    return element_jsx(node, ctx, ind, key, root_class, root_style)


def scope_css(css, name, keyframes):
    out = []
    # keyframes
    def kf(m):
        return '@keyframes %s-%s %s' % (name, m.group(1), m.group(2))
    css = re.sub(r'@keyframes\s+([\w-]+)\s*(\{(?:[^{}]|\{[^{}]*\})*\})', kf, css)
    css = re.sub(r'(animation(?:-name)?\s*:\s*)([^;}]+)', lambda m: m.group(1) + rename_anim(m.group(2), Ctx(name, keyframes)), css)

    def scope_rules(block):
        res = []
        for sel, body in re.findall(r'([^{}]+)\{([^{}]*)\}', block):
            sel = sel.strip()
            if sel == 'body':
                continue
            sels = ', '.join(':where(.sg-%s) %s' % (name, s.strip()) for s in sel.split(','))
            res.append('%s { %s }' % (sels, body.strip()))
        return '\n'.join(res)

    pos = 0
    for m in re.finditer(r'(@keyframes[^{]*\{(?:[^{}]|\{[^{}]*\})*\})|(@media[^{]*)\{((?:[^{}]|\{[^{}]*\})*)\}', css):
        out.append(scope_rules(css[pos:m.start()]))
        if m.group(1):
            out.append(m.group(1))
        else:
            out.append(m.group(2).strip() + ' {\n' + scope_rules(m.group(3)) + '\n}')
        pos = m.end()
    out.append(scope_rules(css[pos:]))
    return '\n'.join(o for o in out if o.strip()) + '\n'


def convert(path):
    name = os.path.basename(path)[:-len('.dc.html')]
    src = open(path, encoding='utf-8').read()
    helmet = re.search(r'<helmet>(.*?)</helmet>', src, re.S).group(1)
    css = ''.join(re.findall(r'<style>(.*?)</style>', helmet, re.S))
    keyframes = re.findall(r'@keyframes\s+([\w-]+)', css)
    body = src[src.index('</helmet>') + len('</helmet>'):src.index('</x-dc>')]
    body = fix_urls(body)
    script = re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>', src, re.S).group(1)
    props_decl = re.search(r"data-props='([^']*)'", src)
    script = fix_urls(script)
    script = re.sub(r"'([A-Za-z]+\.dc\.html(?:#[\w-]+)?)'", lambda m: "'" + route_of(m.group(1)) + "'", script)
    cls = re.search(r'class Component extends DCLogic \{(.*)\}\s*$', script.strip(), re.S).group(1)

    p = P()
    p.feed(body)
    roots = [c for c in p.root.children if isinstance(c, Node)]
    assert len(roots) == 1, (name, [r.tag for r in roots])
    root = roots[0]
    ctx = Ctx(name, keyframes)
    ctx.uses = set()
    phone = 'width: 390px' in (dict(root.attrs).get('style') or '') and name not in ('TabBar',)
    jsx = element_jsx(root, ctx, '    ', root_class='sg-' + name)
    if phone:
        jsx = jsx.replace("width: \"390px\"", 'width: "100%"', 1)
        jsx = re.sub(r'height: "(\d+)px"', 'minHeight: "100dvh"', jsx, count=1)
        jsx = jsx.replace('overflow: "hidden"', 'overflowX: "clip"', 1)
    # Bars pinned to the bottom of the phone frame stay on screen in the app.
    jsx = jsx.replace('position: "absolute", left: "0", right: "0", bottom: "0"',
                      'position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "20"')

    if name in ('TabBar',):
        jsx = jsx.replace('width: "390px"', 'width: "100%"', 1)
    FIXED = 'position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "20"'
    if phone and name not in ('Ask',):  # Ask's mockup already leaves room for the tab bar
        pad = None
        if '<TabBar' in jsx:
            pad = '100px'
        elif any(FIXED in line and 'role="dialog"' not in line for line in jsx.split('\n')):
            pad = '130px'
        if pad:
            jsx = re.sub(r'style=\{\{ (.*?) \}\}', lambda m: 'style={{ %s, paddingBottom: "%s" }}' % (m.group(1), pad), jsx, count=1)
    has_props = 'this.props' in cls
    imports = ["import '../segurinho.css';", "import './%s.css';" % name]
    react = ['DCLogic', 'useDC']
    lines = []
    lines.append('// Ported from design/segurinho-mockups/%s.dc.html.' % name)
    r_imp = []
    if 'Fragment' in ctx.uses:
        r_imp.append('Fragment')
    if r_imp:
        lines.append("import { %s } from 'react';" % ', '.join(r_imp))
    if 'Link' in ctx.uses:
        lines.append("import { Link } from 'react-router';")
    lines.append("import { useDC } from '../dc';")
    lines.append("import { Logic } from './%s.logic';" % name)
    brand = sorted(u for u in ctx.uses if u in ('Logo', 'AppIcon'))
    if brand:
        lines.append("import { %s } from '../brand';" % ', '.join(brand))
    for comp in sorted(u for u in ctx.uses if u in ('TabBar', 'Sidebar')):
        lines.append("import { %s } from './%s';" % (comp, comp))
    lines.append("import './%s.css';" % name)
    lines.append('')
    logic = ['/* oxlint-disable */', '// @ts-nocheck: the mockup\'s own screen logic, kept as written in plain JavaScript',
             '// so it can be copied over again when the mockup changes.',
             '// From design/segurinho-mockups/%s.dc.html.' % name,
             "import { DCLogic } from '../dc';", '',
             'export class Logic extends DCLogic {' + cls.rstrip() + '\n}', '']
    open(os.path.join(OUT, name + '.logic.ts'), 'w', encoding='utf-8').write('\n'.join(logic))
    sig = '{ current }: { current?: string }' if has_props else ''
    lines.append('export function %s(%s) {' % (name, sig))
    lines.append('  %suseDC(Logic%s);' % ('const vals = ' if 'vals.' in jsx else '', ', { current }' if has_props else ''))
    lines.append('  return (')
    lines.append(jsx)
    lines.append('  );')
    lines.append('}')
    lines.append('')
    open(os.path.join(OUT, name + '.tsx'), 'w', encoding='utf-8').write('\n'.join(lines))
    open(os.path.join(OUT, name + '.css'), 'w', encoding='utf-8').write(
        '/* Ported from design/segurinho-mockups/%s.dc.html; scoped to this screen. */\n' % name + scope_css(css, name, keyframes))
    return name, phone


done = []
for f in sorted(os.listdir(MK)):
    if f.endswith('.dc.html'):
        done.append(convert(os.path.join(MK, f)))
print(json.dumps(done))
print(len(img_cache), 'images')
