(function(g){
const rnd=n=>{const a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n;do g.crypto.getRandomValues(a);while(a[0]>=lim);return a[0]%n};
const limpar=s=>s.normalize('NFC').trim().replace(/\s+/g,' ');
const chave=s=>limpar(s).toLocaleLowerCase('pt-BR');
function validarNome(lista,nome){
 if(!limpar(nome))return 'Digite um nome.';
 if(lista.length>=20)return 'O limite é de 20 jogadores.';
 if(lista.some(n=>chave(n)===chave(nome)))return 'Esse nome já está na lista.';
 return ''}
const validarJogadores=l=>l.length>=3&&l.length<=20;
const temas=db=>Object.keys(db.temas);
function sortearEntrada(db,tema,anterior){
 const todas=db.temas[tema],alt=todas.filter(e=>e.palavra!==anterior),l=alt.length?alt:todas;
 return l[rnd(l.length)]}
function novaRodada(db,jogadores,tema,comDica,anterior){
 if(!validarJogadores(jogadores))throw Error('São necessários de 3 a 20 jogadores.');
 return {jogadores:[...jogadores],tema,comDica,entrada:sortearEntrada(db,tema,anterior),
  impostor:rnd(jogadores.length),atual:0,fase:'oculto',voto:null}}
function funcao(r,i){
 if(i!==r.impostor)return {impostor:false,palavra:r.entrada.palavra};
 return r.comDica?{impostor:true,dica:r.entrada.dica}:{impostor:true}}
const revelar=r=>{if(r.fase==='oculto')r.fase='revelado'};
const ocultar=r=>{if(r.fase==='revelado')r.fase='oculto'};
function avancar(r){
 if(r.fase!=='revelado')return;
 if(r.atual<r.jogadores.length-1){r.atual++;r.fase='oculto'}else r.fase='prontos'}
const acertou=r=>r.voto===r.impostor;
const api={validarNome,validarJogadores,limpar,temas,sortearEntrada,novaRodada,funcao,revelar,ocultar,avancar,acertou};
if(typeof module!=='undefined')module.exports=api;else g.L=api;
})(globalThis);
