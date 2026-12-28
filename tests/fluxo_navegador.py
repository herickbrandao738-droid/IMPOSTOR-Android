import pathlib
from playwright.sync_api import sync_playwright
u=(pathlib.Path(__file__).parent.parent/'www/index.html').resolve().as_uri()
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':360,'height':740});erros=[]
    g.on('pageerror',lambda e:erros.append(str(e)))
    g.goto(u);g.click('text=JOGAR')
    nomes=['Jogador %02d'%i for i in range(1,23)]+['Maximiliano Albuquerque']
    for n in nomes: g.fill('#nome',n);g.press('#nome','Enter')
    lista=lambda:g.evaluate('jogadores')
    assert len(lista())==23
    g.click('[data-a=sobe][data-v="1"]');assert lista()[:2]==['Jogador 02','Jogador 01']
    g.click('[data-a=desce][data-v="0"]');assert lista()[:2]==['Jogador 01','Jogador 02']
    g.click('[data-a=sobe][data-v="22"]');assert lista()[21]=='Maximiliano Albuquerque'
    assert g.is_disabled('[data-a=sobe][data-v="0"]') and g.is_disabled('[data-a=desce][data-v="22"]')
    g.click('text=CONTINUAR')
    g.click('[data-a=todos]');assert g.evaluate('escolhidos.length')==12
    g.click('[data-a=todos]');assert g.is_disabled('[data-v=config]')
    for t in ['Animais','Países','Esportes','Minecraft']: g.click(f'[data-a=tema][data-v="{t}"]')
    g.screenshot(path='/home/claude/temas.png')
    g.click('text=CONTINUAR');g.screenshot(path='/home/claude/config.png');g.click('text=SORTEAR')
    ordem=lista();imp=0
    for i in range(23):
        assert ordem[i] in g.inner_text('main')
        g.click('[data-a=revelar]');imp+=g.locator('h1',has_text='VOCÊ É O IMPOSTOR').count();g.click('[data-a=passar]')
    assert imp==1
    quem=g.evaluate('r.jogadores[r.comeca]');assert quem in g.inner_text('main')
    g.wait_for_timeout(1500);g.screenshot(path='/home/claude/comeca.png')
    g.click('[data-a=discutir]');assert quem in g.inner_text('main')
    g.click('[data-a=votar]');g.click('[data-a=voto]>>nth=0');g.click('[data-a=confirmar]');assert 'Palavra secreta' in g.inner_text('main')
    print('largura',g.evaluate('document.documentElement.scrollWidth'),'erros',erros)
    # a seleção de temas e a ordem continuam salvas depois de reabrir
    g.reload();assert g.evaluate('escolhidos.length')==4 and lista()==ordem
    g.wait_for_timeout(3000);g.click('text=JOGAR');g.wait_for_timeout(600);g.screenshot(path='/home/claude/jogadores.png')
    # quem vinha da versão anterior (um tema só) não perde a escolha
    g.evaluate("localStorage.removeItem('imp.temas');localStorage.setItem('imp.tema','\"Animais\"')");g.reload()
    assert g.evaluate('escolhidos')==['Animais'] and not erros
    print('OK');b.close()
    
