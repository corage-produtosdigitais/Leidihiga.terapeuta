/* Banco de fotos da Leidi. Para incluir uma foto nova: coloque o arquivo em area/fotos/ e acrescente uma linha aqui.
   f = nome do arquivo (sem .jpg) · n = descrição · t = temas · e = estilo (bastidores, convite) · fx/fy = onde está o rosto (0 a 1) */
window.FOTOS=[
{f:"jaqueta-rosa",n:"Jaqueta rosa, ao ar livre",t:["acolhimento","escuta","recomeço"],e:["bastidores"],fx:.5,fy:.3},
{f:"camisa-pink",d:1,n:"Camisa pink, sorrindo",t:["leveza","gratidão","força"],e:["bastidores"],fx:.43,fy:.5},
{f:"blazer-branco",d:1,n:"Blazer branco, corpo inteiro",t:["propósito","cuidar"],e:[],fx:.5,fy:.38},
{f:"porta-serio",n:"Blusa azul, olhar sereno",t:["reflexão","escuta"],e:[],fx:.55,fy:.3},
{f:"bracos-cruzados",d:1,n:"Blusa azul, braços cruzados",t:["força","propósito","recomeço"],e:["convite"],fx:.5,fy:.3},
{f:"sentada",n:"Blusa azul, sentada",t:["acolhimento","descanso","escuta"],e:["convite"],fx:.5,fy:.3},
{f:"porta-sorrindo",d:1,n:"Blusa azul, sorrindo",t:["leveza","gratidão","descanso"],e:["convite"],fx:.5,fy:.3},
{f:"blazer-branco-2",n:"Blazer branco, mãos juntas",t:["cuidar","propósito","reflexão"],e:[],fx:.5,fy:.4},
{f:"jaqueta-lilas-trabalhando",n:"Jaqueta lilás, trabalhando",t:["leveza","propósito","cuidar"],e:["bastidores"],fx:.55,fy:.3},
{f:"perfil-casaco-azul",n:"Perfil, casaco azul-marinho",t:["reflexão","descanso"],e:[],fx:.42,fy:.3},
{f:"blazer-pink-maos",n:"Blazer pink, mãos no queixo",t:["leveza","força"],e:["convite"],fx:.5,fy:.42},
{f:"blazer-pink-rosto",n:"Blazer pink, de perto",t:["acolhimento","propósito"],e:["convite"],fx:.5,fy:.43},
{f:"blazer-pink-sorrindo",d:1,n:"Blazer pink, sorrindo",t:["força","leveza","recomeço"],e:["convite"],fx:.45,fy:.4},
{f:"xicara-verde-cortina",n:"Xícara verde, olhar sereno",t:["reflexão","descanso"],e:["bastidores"],fx:.45,fy:.4},
{f:"camisa-pink-planta",d:1,n:"Camisa pink, de lado, com folhagem",t:["força","propósito","recomeço"],e:["convite"],fx:.52,fy:.3},
{f:"camisa-pink-olhando",n:"Camisa pink, olhando para cima",t:["gratidão","leveza","recomeço"],e:[],fx:.35,fy:.4},
{f:"orquidea-olhar",n:"Blazer preto, orquídea, olhar de lado",t:["reflexão","escuta"],e:[],fx:.6,fy:.4},
{f:"orquidea-perfil",n:"Blazer preto, orquídea, perfil",t:["reflexão","descanso"],e:[],fx:.55,fy:.45},
{f:"orquidea-frente",n:"Blazer preto, orquídea, de frente",t:["propósito","escuta","cuidar"],e:["convite"],fx:.55,fy:.45},
{f:"jeans-xicara",n:"Jaqueta jeans, xícara",t:["acolhimento","leveza","gratidão"],e:["bastidores"],fx:.45,fy:.42},
{f:"xicara-azul-lado",n:"Blusa azul, xícara verde",t:["reflexão","escuta"],e:[],fx:.5,fy:.45},
{f:"azul-xicara-frente",n:"Blusa azul, xícara verde, de frente",t:["reflexão","propósito","escuta"],e:[],fx:.5,fy:.4},
{f:"sentada-maos-baixas",n:"Blusa azul, sentada, sorriso suave",t:["acolhimento","escuta","descanso"],e:["convite"],fx:.48,fy:.28},
{f:"listrada-jardim",n:"Blusa listrada, jardim",t:["leveza","recomeço","gratidão"],e:[],fx:.45,fy:.35}];
/* assunto do calendário -> temas das fotos */
window.TEMA_FOTO={"cansaço emocional":["descanso","reflexão"],"quem cuida de quem cuida":["cuidar","propósito"],"dores que não sabemos nomear":["reflexão","escuta"],"autocompaixão":["acolhimento","leveza"],"perdão e gratidão":["gratidão","leveza"],"culpa e limites":["força","reflexão"],"os sinais do corpo":["escuta","descanso"],"maternidade e sobrecarga":["descanso","acolhimento"],"recomeçar":["recomeço","força"],"rotina corrida":["leveza","descanso"],"escuta e acolhimento":["escuta","acolhimento"],"como é a primeira conversa":["acolhimento","propósito"]};
/* escolhe a foto: temas, estilo do post (bast, convite), fotos já usadas, e "volta" para trocar */
window.fotoPara=function(temas,estilo,usadas,volta){
 var F=window.FOTOS,n=F.length,r=[],ev={bast:"bastidores",convite:"convite"}[estilo];
 F.forEach(function(p,i){var s=0;(temas||[]).forEach(function(t){if(p.t.indexOf(t)>-1)s+=2});if(ev&&p.e.indexOf(ev)>-1)s+=3;if(p.d)s+=2;if((usadas||[]).indexOf(i)>-1)s-=4;r.push([s,i])});
 r.sort(function(a,b){return b[0]-a[0]||a[1]-b[1]});return r[(volta||0)%n][1]};

window.FOTOS.forEach(function(p){p.s="fotos/"+p.f+".jpg"});
/* Fotos que a Leidi sobe pelo próprio aparelho (ficam só neste aparelho, no navegador) */
(function(){
var DB="leidi-fotos",S="f";
function abre(){return new Promise(function(res,rej){var r=indexedDB.open(DB,1);r.onupgradeneeded=function(){r.result.createObjectStore(S,{keyPath:"id"})};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}})}
function tx(m,fn){return abre().then(function(db){return new Promise(function(res,rej){var t=db.transaction(S,m),rq=fn(t.objectStore(S));t.oncomplete=function(){res(rq&&rq.result)};t.onerror=function(){rej(t.error)}})})}
window.MinhasFotos={all:function(){return tx("readonly",function(s){return s.getAll()})},put:function(o){return tx("readwrite",function(s){return s.put(o)})},del:function(id){return tx("readwrite",function(s){return s["delete"](id)})}};
/* melhora automática: clareia o que estiver escuro, dá um toque de contraste e cor. boost>0 clareia mais */
window.melhoraFoto=function(file,boost){
 var ld=window.createImageBitmap?createImageBitmap(file,{imageOrientation:"from-image"}):new Promise(function(res,rej){var im=new Image();im.onload=function(){res(im)};im.onerror=rej;im.src=URL.createObjectURL(file)});
 return ld.then(function(b){var w=b.width,h=b.height,k=Math.min(1,1080/w),W=Math.round(w*k),H=Math.round(h*k),c=document.createElement("canvas");c.width=W;c.height=H;var x=c.getContext("2d");x.drawImage(b,0,0,W,H);
  if(boost<=-50)return new Promise(function(res){c.toBlob(res,"image/jpeg",.9)});
  var d=x.getImageData(0,0,W,H),p=d.data,i,sum=0,n=0;for(i=0;i<p.length;i+=16){sum+=.299*p[i]+.587*p[i+1]+.114*p[i+2];n++}
  var mean=Math.max(sum/n,20),target=134+(boost||0)*14,g=mean<target?Math.max(.6,Math.log(target/255)/Math.log(mean/255)):1,lut=[];
  for(i=0;i<256;i++){var v=255*Math.pow(i/255,g);v=128+(v-128)*1.05;lut[i]=v<0?0:v>255?255:v}
  for(i=0;i<p.length;i+=4){var r=lut[p[i]],gg=lut[p[i+1]],bb=lut[p[i+2]],l=.299*r+.587*gg+.114*bb;r=l+(r-l)*1.08;gg=l+(gg-l)*1.08;bb=l+(bb-l)*1.08;p[i]=r<0?0:r>255?255:r;p[i+1]=gg<0?0:gg>255?255:gg;p[i+2]=bb<0?0:bb>255?255:bb}
  x.putImageData(d,0,0);return new Promise(function(res){c.toBlob(res,"image/jpeg",.88)})})};
window.fotosPronto=(window.indexedDB?MinhasFotos.all():Promise.resolve([])).then(function(l){(l||[]).sort(function(a,b){return a.id-b.id}).forEach(function(o){window.FOTOS.push({f:"minha-"+o.id,n:o.n,t:o.t||[],e:[],fx:.5,fy:.33,s:URL.createObjectURL(o.blob),u:o.id})})})["catch"](function(){});
})();
