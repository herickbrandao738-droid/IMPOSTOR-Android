const test=require('node:test'),a=require('node:assert');
if(!globalThis.crypto)globalThis.crypto=require('crypto').webcrypto;
const L=require('../src/logic.js'),db=require('../data/banco.json');
const nomes=n=>Array.from({length:n},(_,i)=>'J'+i);
test('banco',()=>{const q=[70,70,30,111,50,30,48,40,30,50,30,150],all=Object.values(db.temas).flat();
 a.deepStrictEqual(Object.values(db.temas).map(l=>l.length),q);a.equal(all.length,709);
 a.equal(new Set(all.map(e=>e.id)).size,709);a.ok(all.every(e=>e.id&&e.palavra.trim()&&e.dica.trim()))});
test('jogadores',()=>{a.ok(!L.validarJogadores(nomes(2)));a.ok(L.validarJogadores(nomes(3)));a.ok(L.validarJogadores(nomes(20)));
 a.ok(L.validarJogadores(nomes(200)));a.equal(L.validarNome(nomes(200),'x'),'');a.ok(L.validarNome([],'  '));a.ok(L.validarNome(['Ana Lú'],'  ana   LÚ '));a.throws(()=>L.novaRodada(db,nomes(2),'Animais',true))});
test('rodadas',()=>{for(const t of L.temas(db)){let ant={};for(let k=0;k<300;k++){const n=3+k%18,dica=k%2===0,r=L.novaRodada(db,nomes(n),t,dica,ant);
 a.notEqual(r.entrada.palavra,ant[t]);ant[t]=r.entrada.palavra;
 a.ok(r.comeca>=0&&r.comeca<n);const f=r.jogadores.map((_,i)=>L.funcao(r,i));a.equal(f.filter(x=>x.impostor).length,1);
 for(const x of f)if(x.impostor){a.ok(!('palavra'in x));a.equal(x.dica,dica?r.entrada.dica:undefined)}else a.deepStrictEqual(x,{impostor:false,palavra:r.entrada.palavra})}}});
test('fluxo',()=>{const r=L.novaRodada(db,nomes(3),'Animais',true);
 for(let i=0;i<3;i++){a.equal(r.fase,'oculto');L.avancar(r);a.equal(r.atual,i);L.revelar(r);L.avancar(r)}
 a.equal(r.fase,'prontos');r.voto=r.impostor;a.ok(L.acertou(r))});
test('dicas trocadas',()=>{const d=Object.fromEntries(Object.values(db.temas).flat().map(e=>[e.id,e.dica]));
 a.deepStrictEqual(['objetos-041','transportes-024','brawl-stars-089'].map(i=>d[i]),['Gota','Tecnologia','Bolinhas'])});

test('vários temas',()=>{const sel=['Animais','Países','Esportes','Minecraft'],vistos=new Set();
 for(let k=0;k<400;k++){const r=L.novaRodada(db,nomes(50),sel,true);a.ok(sel.includes(r.tema));a.ok(db.temas[r.tema].includes(r.entrada));vistos.add(r.tema)}
 a.equal(vistos.size,4);a.throws(()=>L.novaRodada(db,nomes(3),[],true))});
test('ordem',()=>{const l=['a','b','c'];a.ok(L.mover(l,2,-1));a.deepStrictEqual(l,['a','c','b']);a.ok(!L.mover(l,0,-1));a.ok(!L.mover(l,2,1));
 a.deepStrictEqual(L.novaRodada(db,l,'Animais',true).jogadores,['a','c','b'])});
