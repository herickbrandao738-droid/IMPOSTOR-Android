// Somente enfeites visuais: nada aqui altera regras ou estado do jogo.
const IC={'Objetos do cotidiano':'<circle cx="8" cy="12" r="4"/><path d="M12 12h10M18 12v4M21 12v3"/>',
'Comidas e bebidas':'<path d="M6 3v6a2 2 0 004 0V3M8 3v18M18 21V3c-3 2-4 7-3 11h3"/>',
'Países':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18"/>',
'Brawl Stars':'<circle cx="12" cy="12" r="7"/><path d="M12 1v7M12 16v7M1 12h7M16 12h7"/>',
'Minecraft':'<path d="M4 7c5-5 11-5 16 0M13 4L5 21"/>',
'Esportes':'<circle cx="12" cy="12" r="9"/><path d="M5 6c5 3 5 9 0 12M19 6c-5 3-5 9 0 12"/>',
'Pessoas famosas':'<path d="M12 3l3 6 6 1-4.5 4 1 7-5.5-3-5.5 3 1-7L3 10l6-1z"/>',
'Animais':'<circle cx="5" cy="11" r="2"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="6" r="2"/><circle cx="19" cy="11" r="2"/><path d="M7 18c0-3 3-6 5-6s5 3 5 6-3 1-5 1-5 2-5-1z"/>',
'Profissões':'<path d="M3 8h18v12H3zM9 8V4h6v4M3 13h18"/>',
'Super-heróis e vilões':'<path d="M2 8c4-2 7 1 10 1s6-3 10-1c0 6-3 9-5 9s-3-3-5-3-3 3-5 3-5-3-5-9zM6 11h3M15 11h3"/>',
'Meios de transporte':'<path d="M3 16v-4l3-5h12l3 5v4zM3 12h18M7 16v3M17 16v3"/>',
'Nomes aleatórios':'<path d="M4 4h16v16H4zM8 8h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1"/>'};
const icone=t=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[t]||''}</svg>`;
const varios=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const digital=()=>`<svg class="digital" viewBox="0 0 100 120" aria-hidden="true">${varios(9,i=>`<ellipse cx="50" cy="${64-i*1.5}" rx="${4+i*4.7}" ry="${7+i*5.8}" stroke-dasharray="${34+i*19} ${6+i%3*5}" stroke-dashoffset="${i*29}"/>`)}</svg>`;
const mini='<svg class="mini" viewBox="0 0 40 40" aria-hidden="true"><path d="M13 14l2-10q5 3 10 0l2 10zM4 16q16-6 32 0-16 5-32 0zM13 19q1 11 7 12 6-1 7-12-7 2-14 0zM3 40q2-9 11-11l6 7 6-7q9 2 11 11z"/></svg>';
function enfeitar(v){
 const q=s=>tela.querySelector(s),todos=s=>tela.querySelectorAll(s),por=(el,pos,h)=>el&&el.insertAdjacentHTML(pos,h);
 const etapa={players:0,theme:1,config:2}[v];
 if(etapa!==undefined)por(tela,'afterbegin',`<div class="passos" aria-hidden="true">${['Equipe','Tema','Missão'].map((t,i)=>`<span class="${i<=etapa?'feito':''}">${t}</span>`).join('')}</div>`);
 if(v==='home'){por(tela,'afterbegin',`<div class="fita" aria-hidden="true"><span>${'ÁREA RESTRITA ✕ HÁ UM INFILTRADO ✕ '.repeat(4)}</span></div>`);
  const f=q('.espiao'),d=document.createElement('div');d.className='aro';f.replaceWith(d);d.append(f)}
 if(v==='players'){todos('li span').forEach(s=>{const i=document.createElement('i');i.className='avatar';i.setAttribute('aria-hidden','true');i.textContent=[...s.textContent][0].toLocaleUpperCase('pt-BR');s.prepend(i)});
  if(!jogadores.length)por(q('ul'),'beforebegin',`<div class="vazio" aria-hidden="true">${mini.repeat(3)}</div>`)}
 if(v==='theme')todos('[data-a=tema]').forEach(x=>por(x,'afterbegin',icone(x.dataset.v)));
 if(v==='config')por(todos('h2')[1],'beforebegin',`<div class="emblema${escolhidos.length>1?' varios':''}">${escolhidos.map(icone).join('')}</div>`);
 if(v==='turno'){const c=q('.carta');c.classList.add('dossie');c.dataset.aba='Arquivo '+(r.atual+1);
  if(r.fase==='oculto')por(q('.carta h1'),'beforebegin',`<div class="leitor">${digital()}</div>`);
  else por(c,'beforeend','<div class="codigo" aria-hidden="true"></div>')}
 if(v==='prontos')por(q('.centro'),'afterbegin',`<div class="pilha" aria-hidden="true"><i></i><i></i><i>${mini}</i></div>`);
 if(v==='discussao')por(q('.radar'),'beforeend',varios(Math.min(r.jogadores.length,24),i=>{const a=i/Math.min(r.jogadores.length,24)*6.283;return `<b style="left:${50+36*Math.cos(a)}%;top:${50+36*Math.sin(a)}%;animation-delay:${i*.23}s"></b>`}));
 if(v==='votacao')todos('[data-a=voto]').forEach(x=>{x.classList.add('ficha');por(x,'afterbegin',mini)});
 if(v==='resultado'){const ok=L.acertou(r);por(q('.veredito'),'beforebegin',`<div class="cena ${ok?'preso':'fuga'}" aria-hidden="true">${espiao}${ok?'<div class="grades"></div>':'<em>?</em><em>?</em>'}</div>`)}
}
// cenário fixo: cidade à noite e chuva
document.body.insertAdjacentHTML('beforeend',(()=>{let p='',x=0;for(let i=0;x<400;i++){const w=22+i*37%30,h=30+i*53%90;p+=`<rect x="${x}" y="${130-h}" width="${w}" height="${h}"/>`;for(let y=138-h;y<122;y+=11)if((i*7+y)%5===0)p+=`<rect class="luz" x="${x+5+y%3*5}" y="${y}" width="3" height="5"/>`;x+=w+2}
 return `<svg class="cidade" viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${p}</svg><div class="chuva" aria-hidden="true">${varios(34,i=>`<i style="left:${i*3}%;animation-delay:-${i*7%19/12}s"></i>`)}</div>`})());
// tela de carregamento
{const s=document.getElementById('splash'),app=document.querySelector('.app'),t=matchMedia('(prefers-reduced-motion:reduce)').matches?500:2400;
 app.inert=true;s.querySelector('.leitor').innerHTML=digital();
 ['Verificando identidades…','Acesso liberado'].forEach((m,i)=>setTimeout(()=>s.querySelector('p').textContent=m,t*(i?.75:.38)));
 setTimeout(()=>{s.classList.add('sai');app.inert=false;render();setTimeout(()=>s.remove(),400)},t)}
