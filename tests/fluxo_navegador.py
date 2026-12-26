import pathlib
from playwright.sync_api import sync_playwright
u=(pathlib.Path(__file__).parent.parent/'dist/impostor.html').resolve().as_uri()
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':360,'height':740});erros=[]
    g.on('pageerror',lambda e:erros.append(str(e)))
    g.goto(u);g.click('text=JOGAR')
    for n in ['Ana','Bia','Caio']: g.fill('#nome',n);g.press('#nome','Enter')
    g.click('text=CONTINUAR');g.click('[data-v="Animais"]');g.click('text=CONTINUAR');g.click('text=SORTEAR')
    imp=0
    for i in range(3):
        assert not g.locator('strong').count()
        g.click('[data-a=revelar]');imp+=g.locator('h1',has_text='VOCÊ É O IMPOSTOR').count();g.click('[data-a=passar]')
    assert imp==1
    g.click('[data-a=discutir]');g.click('[data-a=votar]');assert g.is_disabled('[data-a=confirmar]')
    g.click('[data-a=voto]>>nth=0');g.click('[data-a=confirmar]');assert 'Palavra secreta' in g.inner_text('main')
    g.select_option('#modo','dark');g.screenshot(path='/home/claude/shot.png')
    g.click('text=NOVA PARTIDA')
    print('largura',g.evaluate('document.documentElement.scrollWidth'),'erros',erros);b.close()
