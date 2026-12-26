# IMPOSTOR
- **Jogar:** abra `dist/impostor.html` no navegador (funciona sem servidor).
- **Gerar de novo:** `python3 build.py` (requer Pillow para os ícones).
- **Testes:** `node --test tests/test.js`
- **Local com PWA:** `python3 -m http.server 8000 -d dist` e abra http://localhost:8000
- **Instalar no celular:** publique a pasta `dist` em um host HTTPS; no Chrome use “Instalar app”, no Safari “Adicionar à Tela de Início”. Offline, as fontes podem cair para as do sistema.

Código: `src/logic.js` (sorteio e regras), `src/app.js` (telas e estado), `src/styles.css`, `src/arte.js` e `src/arte.css` (arte e tela de carregamento), `data/banco.json` (banco oficial; só 3 dicas trocadas a pedido: Guarda-chuva, Monotrilho e Rico).
- **Fluxo no navegador (opcional, requer Playwright):** `python3 tests/fluxo_navegador.py`
