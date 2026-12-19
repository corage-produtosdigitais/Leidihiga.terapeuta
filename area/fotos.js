/* Banco de fotos da Leidi. Para incluir uma foto nova: coloque o arquivo em area/fotos/ e acrescente uma linha aqui.
   f = nome do arquivo (sem .jpg) · n = descrição · t = temas · e = estilo (bastidores, convite) · fx/fy = onde está o rosto (0 a 1) */
window.FOTOS=[
{f:"jaqueta-rosa",n:"Jaqueta rosa, ao ar livre",t:["acolhimento","escuta","recomeço"],e:["bastidores"],fx:.5,fy:.3},
{f:"camisa-pink",n:"Camisa pink, sorrindo",t:["leveza","gratidão","força"],e:["bastidores"],fx:.43,fy:.5},
{f:"blazer-branco",n:"Blazer branco, corpo inteiro",t:["propósito","cuidar"],e:[],fx:.5,fy:.38},
{f:"porta-serio",n:"Blusa azul, olhar sereno",t:["reflexão","escuta"],e:[],fx:.55,fy:.3},
{f:"bracos-cruzados",n:"Blusa azul, braços cruzados",t:["força","propósito","recomeço"],e:["convite"],fx:.5,fy:.3},
{f:"sentada",n:"Blusa azul, sentada",t:["acolhimento","descanso","escuta"],e:["convite"],fx:.5,fy:.3},
{f:"porta-sorrindo",n:"Blusa azul, sorrindo",t:["leveza","gratidão","descanso"],e:["convite"],fx:.5,fy:.3},
{f:"blazer-branco-2",n:"Blazer branco, mãos juntas",t:["cuidar","propósito","reflexão"],e:[],fx:.5,fy:.4},
{f:"jaqueta-lilas-trabalhando",n:"Jaqueta lilás, trabalhando",t:["leveza","propósito","cuidar"],e:["bastidores"],fx:.55,fy:.3},
{f:"perfil-casaco-azul",n:"Perfil, casaco azul-marinho",t:["reflexão","descanso"],e:[],fx:.42,fy:.3},
{f:"blazer-pink-maos",n:"Blazer pink, mãos no queixo",t:["leveza","força"],e:["convite"],fx:.5,fy:.42},
{f:"blazer-pink-rosto",n:"Blazer pink, de perto",t:["acolhimento","propósito"],e:["convite"],fx:.5,fy:.43},
{f:"blazer-pink-sorrindo",n:"Blazer pink, sorrindo",t:["força","leveza","recomeço"],e:["convite"],fx:.45,fy:.4},
{f:"xicara-verde-cortina",n:"Xícara verde, olhar sereno",t:["reflexão","descanso"],e:["bastidores"],fx:.45,fy:.4},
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
 F.forEach(function(p,i){var s=0;(temas||[]).forEach(function(t){if(p.t.indexOf(t)>-1)s+=2});if(ev&&p.e.indexOf(ev)>-1)s+=3;if((usadas||[]).indexOf(i)>-1)s-=4;r.push([s,i])});
 r.sort(function(a,b){return b[0]-a[0]||a[1]-b[1]});return r[(volta||0)%n][1]};
