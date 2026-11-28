"""Makine Ehliyeti'ni Node.js olmadan tek bir HTML dosyasına paketler.

Kaynak dosyalar (TS/TSX) olduğu gibi gömülür ve tarayıcıda Babel ile derlenir.
React, framer-motion ve lucide-react CDN'den UMD olarak yüklenir.

Kullanım:  python tools/build_artifact.py   ->  dist-artifact/makine-ehliyeti.html
"""
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'src'
OUT = ROOT / 'dist-artifact' / 'makine-ehliyeti.html'

modules = {}
for p in sorted(SRC.rglob('*')):
    if p.suffix in ('.ts', '.tsx'):
        key = p.relative_to(ROOT).as_posix()
        modules[key] = p.read_text(encoding='utf-8')

css = (SRC / 'styles.css').read_text(encoding='utf-8')
mods_json = json.dumps(modules, ensure_ascii=False).replace('</', '<\\/')

RUNTIME = r"""
(function () {
  var MODS = JSON.parse(document.getElementById('me-src').textContent);
  var cache = {};
  var exts = ['', '.tsx', '.ts'];

  function resolve(from, spec) {
    var parts = from.split('/'); parts.pop();
    spec.split('/').forEach(function (seg) {
      if (seg === '.' || seg === '') return;
      if (seg === '..') parts.pop(); else parts.push(seg);
    });
    var base = parts.join('/');
    for (var i = 0; i < exts.length; i++) if (MODS[base + exts[i]] !== undefined) return base + exts[i];
    throw new Error('Modül bulunamadı: ' + spec + ' (' + from + ')');
  }

  var noIcon = function () { return null; };
  var icons = new Proxy(window.LucideReact || {}, {
    get: function (t, k) { return k in t ? t[k] : noIcon; },
  });

  function bare(spec) {
    if (spec === 'react') return window.React;
    if (spec === 'react-dom/client' || spec === 'react-dom') return window.ReactDOM;
    if (spec === 'motion/react' || spec === 'framer-motion') return window.Motion;
    if (spec === 'lucide-react') return icons;
    if (/\.css$/.test(spec) || spec.indexOf('@fontsource') === 0) return {};
    throw new Error('Paket yok: ' + spec);
  }

  function load(id) {
    if (cache[id]) return cache[id].exports;
    var module = { exports: {} };
    cache[id] = module;
    var code = Babel.transform(MODS[id], {
      filename: id,
      presets: [
        ['typescript', { allExtensions: true, isTSX: true, onlyRemoveTypeImports: false }],
        ['react', { runtime: 'classic' }],
      ],
      plugins: ['transform-modules-commonjs'],
    }).code;
    var req = function (spec) {
      if (/\.css$/.test(spec)) return {};
      return spec[0] === '.' ? load(resolve(id, spec)) : bare(spec);
    };
    new Function('require', 'module', 'exports', 'React', code)(req, module, module.exports, window.React);
    return module.exports;
  }

  try {
    load('src/main.tsx');
  } catch (e) {
    document.getElementById('root').innerHTML =
      '<pre style="color:#ffb0b2;padding:24px;white-space:pre-wrap">Uygulama yüklenemedi:\n' + String(e && e.stack || e) + '</pre>';
    throw e;
  }
})();
"""

html = f"""<meta charset="utf-8">
<title>Makine Ehliyeti</title>
<meta name="theme-color" content="#16181D">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@200..700&family=Rubik:wght@300..900&display=swap">
<style>
:root {{ color-scheme: dark; }}
html, body {{ height: 100%; background: #16181d; }}
{css}
</style>
<div id="root"></div>
<script type="application/json" id="me-src">{mods_json}</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script>window.react = window.React;</script>
<script src="https://cdn.jsdelivr.net/npm/framer-motion@11.11.17/dist/framer-motion.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lucide-react@0.460.0/dist/umd/lucide-react.min.js"></script>
<script src="https://unpkg.com/@babel/standalone@7.24.7/babel.min.js"></script>
<script>{RUNTIME}</script>
"""

OUT.parent.mkdir(exist_ok=True)
import shutil
for d in ('img', 'video'):
    shutil.copytree(ROOT / 'public' / d, OUT.parent / d, dirs_exist_ok=True)
OUT.write_text(html, encoding='utf-8')
print(OUT, f'{OUT.stat().st_size / 1024:.0f} KB', f'{len(modules)} modül')
