#!/usr/bin/env python3
"""Junta src/ + data/banco.json em www/index.html (o arquivo que vai para o APK)."""
import json
from pathlib import Path

raiz = Path(__file__).parent
ler = lambda p: (raiz / p).read_text(encoding='utf-8')

banco = json.dumps(json.loads(ler('data/banco.json')), ensure_ascii=False, separators=(',', ':'))
css = ler('src/styles.css') + ler('src/arte.css')
js = 'const BANCO=' + banco + ';\n' + ler('src/logic.js') + ler('src/arte.js') + ler('src/app.js')

html = ler('src/index.html')
html = html.replace('<!--PWA-->', '<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-192.png">')
html = html.replace('/*CSS*/', css).replace('/*JS*/', js)
html = html.replace('</script></body>', "</script><script>if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js')</script></body>")

(raiz / 'www' / 'index.html').write_text(html, encoding='utf-8')
print('www/index.html gerado:', len(html), 'caracteres')
