const $=s=>document.querySelector(s),tela=$('#tela');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ler=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const gravar=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let jogadores=ler('imp.nomes',[]),escolhidos=ler('imp.temas',[ler('imp.tema',null)]),comDica=ler('imp.dica',true),modo=ler('imp.modo','dark');
let pagina='home',r=null,erro='',sair=false;const anteriores={};
// descarta temas salvos que não existem mais (e aproveita o tema único da versão anterior)
escolhidos=L.temas(BANCO).filter(t=>[].concat(escolhidos).includes(t));
const salvarTemas=()=>gravar('imp.temas',escolhidos);
const escuro=matchMedia('(prefers-color-scheme: dark)');
function aparencia(){const h=document.documentElement,v=h.dataset.theme;
 h.dataset.modo=modo!=='sistema'?modo:v||(escuro.matches?'dark':'light')}
escuro.addEventListener('change',aparencia);
new MutationObserver(aparencia).observe(document.documentElement,{attributeFilter:['data-theme']});
$('#modo').value=modo;$('#modo').onchange=e=>{modo=e.target.value;gravar('imp.modo',modo);aparencia()};aparencia();
const b=(a,t,c='',x='')=>`<button class="${c}" data-a="${a}" ${x}>${t}</button>`;
const voltar=p=>b('ir','‹ Voltar','link',`data-v="${p}"`);
const cancelar=()=>b('cancelar',sair?'Toque de novo para cancelar':'Cancelar rodada','link');
const marca='<span class="marca" role="img" aria-label="IMPOSTOR">'+[...'IMP'].map((c,i)=>`<b style="--i:${i}">${c}</b>`).join('')+'<i></i>'+[...'STOR'].map((c,i)=>`<b style="--i:${i+4}">${c}</b>`).join('')+'</span>';
const espiao='<svg class="espiao" viewBox="0 0 120 110" aria-hidden="true"><path d="M36 34L44 6Q60 15 76 6L84 34ZM10 39Q60 22 110 39Q60 50 10 39ZM7 110Q13 80 41 68L60 93L79 68Q107 80 113 110Z"/><path class="rosto" d="M37 44Q39 72 60 77Q81 72 83 44Q60 51 37 44Z"/><path class="olhos" d="M45 55h11l-2 4h-7ZM64 55h11l-2 4h-7Z"/></svg>';
const selo=t=>`<span class="selo" aria-hidden="true">${t}</span>`;
const vistas={
home:()=>`<div class="centro">${espiao}<h1>${marca}</h1><p class="lema">Todo mundo sabe. Menos um.</p></div>${b('ir','JOGAR','p','data-v="players"')}${b('ir','Como jogar','','data-v="how"')}`,
how:()=>`${voltar('home')}<h1>Como jogar</h1><ol><li>Cadastrem pelo menos 3 jogadores e escolham um ou mais temas.</li><li>Arrumem a ordem da lista: é nela que o aparelho vai passar.</li><li>Passem o aparelho: cada um vê sua função em segredo.</li><li>Todos recebem a mesma palavra, menos o impostor, que pode receber uma dica.</li><li>O jogo sorteia quem começa. Conversem e deem pistas em voz alta, sem entregar a palavra.</li><li>Votem em um suspeito e descubram a verdade.</li></ol>${b('ir','JOGAR','p','data-v="players"')}`,
players:()=>`${voltar('home')}<h1>Quem vai jogar?</h1><label for="nome">Nome do jogador</label><div class="linha"><input id="nome" maxlength="24" autocomplete="off">${b('add','Adicionar jogador')}</div><p class="erro" role="alert">${erro}</p><p>${jogadores.length} ${jogadores.length===1?'jogador':'jogadores'}${jogadores.length<3?' · faltam '+(3-jogadores.length)+' para começar (mínimo 3)':''}</p>${jogadores.length>1?'<p class="nota">A ordem da lista é a ordem de ver a palavra. Use ▲ ▼ para mudar.</p>':''}<ul>${jogadores.map((n,i)=>`<li><span>${esc(n)}</span><div class="acoes">${b('sobe','▲','mv',`data-v="${i}" aria-label="Subir ${esc(n)}" ${i?'':'disabled'}`)}${b('desce','▼','mv',`data-v="${i}" aria-label="Descer ${esc(n)}" ${i<jogadores.length-1?'':'disabled'}`)}${b('del','×','x',`data-v="${i}" aria-label="Remover ${esc(n)}"`)}</div></li>`).join('')}</ul>${b('ir','CONTINUAR','p',`data-v="theme" ${L.validarJogadores(jogadores)?'':'disabled'}`)}`,
theme:()=>{const todos=L.temas(BANCO),n=escolhidos.length,tudo=n===todos.length;
 return `${voltar('players')}<h1>Escolha os temas</h1><p>Toque em quantos quiser. ${n?`<b>${n} de ${todos.length}</b> ${n===1?'escolhido':'escolhidos'}.`:'Nenhum escolhido ainda.'}</p>${b('todos',tudo?'LIMPAR SELEÇÃO':'SELECIONAR TODOS')}<div class="grade">${todos.map(t=>{const on=escolhidos.includes(t);return b('tema',(on?'✓ ':'')+t,'op',`data-v="${t}" aria-pressed="${on}"`)}).join('')}</div>${b('ir','CONTINUAR','p',`data-v="config" ${n?'':'disabled'}`)}`},
config:()=>`${voltar('theme')}<h1>Antes do sorteio</h1><h2>${jogadores.length} jogadores</h2><p>${jogadores.map((n,i)=>`${i+1}. ${esc(n)}`).join(' · ')}</p>${voltar('players').replace('‹ Voltar','Mudar jogadores ou ordem')}<h2>${escolhidos.length===1?'Tema':'Temas'}</h2><p>${escolhidos.length===L.temas(BANCO).length?'Todos os temas':escolhidos.join(' · ')}</p>${voltar('theme').replace('‹ Voltar','Trocar temas')}<label class="chave"><span>Dica para o impostor: <b>${comDica?'ON':'OFF'}</b></span><input type="checkbox" role="switch" id="dica" ${comDica?'checked':''}></label><p>Quando ativada, o impostor recebe uma pista ampla relacionada à palavra secreta. A palavra continua escondida.</p>${b('sortear','SORTEAR E COMEÇAR','p')}`,
turno:()=>{const nome=esc(r.jogadores[r.atual]),n=`<small>${r.atual+1} de ${r.jogadores.length}</small>`;
 if(r.fase==='oculto')return `${n}<div class="centro carta lacrada">${selo('CONFIDENCIAL')}<h1>Vez de: ${nome}</h1><p>Passe o aparelho para esta pessoa antes de revelar.</p></div>${b('revelar','REVELAR MINHA FUNÇÃO','p','disabled')}${cancelar()}`;
 const f=L.funcao(r,r.atual);
 return `${n}<div class="centro carta abre"><p>${nome}</p><h1>${f.impostor?'VOCÊ É O IMPOSTOR':'VOCÊ NÃO É O IMPOSTOR'}</h1>${f.impostor?(f.dica?`<p>SUA DICA</p><strong class="censura">${esc(f.dica)}</strong>`:''):`<p>PALAVRA DA RODADA</p><strong class="censura">${esc(f.palavra)}</strong>`}</div>${b('passar','ESCONDER E PASSAR','p baixo')}`},
prontos:()=>`<div class="centro">${selo('ARQUIVOS ENTREGUES')}<h1>TODOS JÁ RECEBERAM SUAS FUNÇÕES</h1><p>Quem começa é</p><strong class="comeca">${esc(r.jogadores[r.comeca])}</strong></div>${b('discutir','COMEÇAR A RODADA','p')}`,
discussao:()=>`<div class="centro"><div class="radar" aria-hidden="true"></div><small>Tema</small><h1>${r.tema}</h1><p><b>${esc(r.jogadores[r.comeca])}</b> começa.</p><p>Conversem, deem pistas e observem quem está improvisando.</p></div>${b('votar','ENCERRAR DISCUSSÃO / IR PARA VOTAÇÃO','p')}${cancelar()}`,
votacao:()=>`<h1>Quem é o suspeito?</h1><div class="grade">${r.jogadores.map((n,i)=>b('voto',(r.voto===i?'✓ ':'')+esc(n),'op',`data-v="${i}" aria-pressed="${r.voto===i}"`)).join('')}</div>${b('confirmar','CONFIRMAR VOTO','p',r.voto===null?'disabled':'')}`,
resultado:()=>`<div class="carta"><div class="barra" aria-hidden="true"></div><h1 class="alerta veredito">${L.acertou(r)?'O IMPOSTOR FOI DESCOBERTO!':'O IMPOSTOR ESCAPOU!'}</h1><p>${L.acertou(r)?'O grupo acertou.':'O grupo errou.'}</p><dl><dt>Impostor</dt><dd>${esc(r.jogadores[r.impostor])}</dd><dt>Tema</dt><dd>${r.tema}</dd><dt>Palavra secreta</dt><dd>${esc(r.entrada.palavra)}</dd>${r.comDica?`<dt>Dica do impostor</dt><dd>${esc(r.entrada.dica)}</dd>`:''}<dt>Voto do grupo</dt><dd>${esc(r.jogadores[r.voto])}</dd></dl></div>${b('ir','JOGAR NOVAMENTE','p','data-v="theme"')}${b('ir','NOVA PARTIDA','','data-v="players"')}${b('ir','INÍCIO','link','data-v="home"')}`};
function render(focar=true){
 const v=r?(r.fase==='oculto'||r.fase==='revelado'?'turno':r.fase):pagina;
 tela.classList.remove('entra');tela.innerHTML=vistas[v]();enfeitar(v);
 if(focar){void tela.offsetWidth;tela.classList.add('entra')}
 if(focar){const h=tela.querySelector('h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}scrollTo(0,0)}
 // trava curta: um toque duplo em "passar" não revela a função seguinte
 const rv=tela.querySelector('[data-a=revelar]');if(rv)setTimeout(()=>rv.disabled=false,700)}
function add(){const i=$('#nome'),nome=i.value;erro=L.validarNome(jogadores,nome);
 if(!erro){jogadores.push(L.limpar(nome));gravar('imp.nomes',jogadores)}
 render(false);if(!erro)tela.querySelector('li:last-child').classList.add('novo');const c=$('#nome');if(erro)c.value=nome;c.focus()}
const reordenar=(i,d)=>{if(L.mover(jogadores,i,d))gravar('imp.nomes',jogadores);erro=''};
const acoes={add,
 sobe:v=>reordenar(+v,-1),desce:v=>reordenar(+v,1),
 ir:v=>{r=null;pagina=v;erro=''},
 del:v=>{jogadores.splice(+v,1);gravar('imp.nomes',jogadores);erro=''},
 tema:v=>{escolhidos=L.temas(BANCO).filter(t=>(t===v)!==escolhidos.includes(t));salvarTemas()},
 todos:()=>{escolhidos=escolhidos.length===L.temas(BANCO).length?[]:L.temas(BANCO);salvarTemas()},
 sortear:()=>{r=L.novaRodada(BANCO,jogadores,escolhidos,comDica,anteriores);anteriores[r.tema]=r.entrada.palavra},
 revelar:()=>L.revelar(r),passar:()=>L.avancar(r),
 discutir:()=>r.fase='discussao',votar:()=>r.fase='votacao',voto:v=>r.voto=+v,
 confirmar:()=>{if(r.voto!==null)r.fase='resultado'},
 cancelar:()=>{if(sair){r=null;pagina='config'}sair=!sair}};
tela.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x||x.disabled)return;
 const a=x.dataset.a;if(a!=='cancelar')sair=false;acoes[a](x.dataset.v);
 if(a!=='add')render(!['tema','todos','sobe','desce','voto','del','cancelar'].includes(a));
 // depois de mover, o foco acompanha o jogador na nova posição
 if(a==='sobe'||a==='desce'){const i=+x.dataset.v+(a==='sobe'?-1:1);
  (tela.querySelector(`[data-a=${a}][data-v="${i}"]:not(:disabled)`)||tela.querySelector(`[data-v="${i}"]:not(:disabled)`))?.focus({preventScroll:true})}});
tela.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='nome'&&!e.repeat){e.preventDefault();add()}});
tela.addEventListener('change',e=>{if(e.target.id==='dica'){comDica=e.target.checked;gravar('imp.dica',comDica);render(false)}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&r&&r.fase==='revelado'){L.ocultar(r);render()}});
render();
