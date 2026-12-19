/* Sons sintetizados no aparelho (sem arquivos). Ambiente: ondas + passarinhos. Só toca quando a pessoa toca no botão. */
(function(){
var AC=window.AudioContext||window.webkitAudioContext,ctx,amb=null,timer=null,master=null,ogRef=null;
function ls(k,d){try{var v=localStorage.getItem(k);return v===null?d:+v}catch(e){return d}}
var VOL=ls("leidiVol",55),MAR=ls("leidiMar",25);
function marK(){return MAR/50}
function C(){if(!AC)return null;if(!ctx){ctx=new AC();master=ctx.createGain();master.gain.value=VOL/100;master.connect(ctx.destination)}if(ctx.state==="suspended")ctx.resume();return ctx}
function chirp(vol,when){var c=C();if(!c)return;var t=c.currentTime+(when||0),n=2+Math.floor(Math.random()*3),f=2600+Math.random()*1400;
for(var i=0;i<n;i++){var o=c.createOscillator(),g=c.createGain(),s=t+i*.13;o.type="sine";
o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(f*(1.25+Math.random()*.3),s+.09);
g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(vol,s+.015);g.gain.exponentialRampToValueAtTime(.0001,s+.11);
o.connect(g);g.connect((master||c.destination));o.start(s);o.stop(s+.12)}}
function ondas(dest){var c=C(),len=c.sampleRate*4,b=c.createBuffer(1,len,c.sampleRate),d=b.getChannelData(0),l=0;
for(var i=0;i<len;i++){var w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=l*3.5}
var s=c.createBufferSource();s.buffer=b;s.loop=true;var f=c.createBiquadFilter();f.type="lowpass";f.frequency.value=700;
var g=c.createGain();g.gain.value=.5;var lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=.11;lg.gain.value=.32;
lfo.connect(lg);lg.connect(g.gain);s.connect(f);f.connect(g);g.connect(dest);s.start();lfo.start();
return{stop:function(){try{s.stop();lfo.stop()}catch(e){}}}}
function rev(c){var L=c.sampleRate*3.2,b=c.createBuffer(2,L,c.sampleRate);for(var k=0;k<2;k++){var d=b.getChannelData(k);for(var i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.6)}var r=c.createConvolver();r.buffer=b;return r}
function mf(m){return 440*Math.pow(2,(m-69)/12)}
var ACORDES=[[50,57,61,66],[47,54,59,62],[43,50,54,59],[45,52,57,61]],NOTAS=[0,2,4,7,9,12,14];
function musica(c,out){var vivo=true,tm=null,i=0,R=rev(c),rg=c.createGain();rg.gain.value=.55;R.connect(rg);rg.connect(out);
function nota(m,t,dur,vol,tipo){var o=c.createOscillator(),h=c.createOscillator(),g=c.createGain(),hg=c.createGain();o.type="sine";h.type="sine";o.frequency.value=mf(m);h.frequency.value=mf(m)*2;hg.gain.value=tipo==="pad"?.25:.12;
var at=tipo==="pad"?2.2:.02;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
o.connect(g);h.connect(hg);hg.connect(g);g.connect(out);g.connect(R);o.start(t);h.start(t);o.stop(t+dur+.1);h.stop(t+dur+.1)}
function compasso(){if(!vivo)return;var t=c.currentTime+.05,ac=ACORDES[i%4],base=ac[0]+12;i++;
for(var k=0;k<ac.length;k++)nota(ac[k],t,9,.035,"pad");
var n=3+Math.floor(Math.random()*3);for(var j=0;j<n;j++){var m=base+NOTAS[Math.floor(Math.random()*NOTAS.length)]+(Math.random()<.4?12:0);nota(m,t+1+j*(6/n)+Math.random()*.6,3.2,.045,"sino")}
tm=setTimeout(compasso,8000)}
compasso();return{stop:function(){vivo=false;clearTimeout(tm)}}}
function liga(){if(amb)return;var c=C();if(!c)return;var mg=c.createGain();mg.gain.setValueAtTime(0,c.currentTime);mg.gain.linearRampToValueAtTime(.9,c.currentTime+3);mg.connect((master||c.destination));
var og=c.createGain();og.gain.value=.22*marK();ogRef=og;og.connect(mg);var o=ondas(og),m=musica(c,mg);
amb={stop:function(){m.stop();try{mg.gain.cancelScheduledValues(c.currentTime);mg.gain.setValueAtTime(mg.gain.value,c.currentTime);mg.gain.linearRampToValueAtTime(0,c.currentTime+1.2)}catch(e){}setTimeout(function(){o.stop();try{mg.disconnect()}catch(e){}},1400)}};
(function p(){chirp(.02);timer=setTimeout(p,9000+Math.random()*9000)})()}
function desliga(){if(amb){amb.stop();amb=null}clearTimeout(timer)}
function marca(){var b=document.getElementById("somBtn");if(b){b.setAttribute("aria-pressed",amb?"true":"false");b.title=amb?"Desligar a música":"Ligar música suave"}}
window.Som={chirp:function(){chirp(.07)},suave:function(){var c=C();if(!c)return;var o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type="sine";o.frequency.value=660;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.25);o.connect(g);g.connect((master||c.destination));o.start(t);o.stop(t+.3)},
toggle:function(){amb?desliga():liga();try{localStorage.setItem("leidiSom",amb?"1":"0")}catch(e){}marca()}};
document.addEventListener("DOMContentLoaded",function(){
var b=document.createElement("button");b.id="somBtn";b.type="button";b.setAttribute("aria-label","Música suave");
b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h4l5 4V6L8 10z"/><path class="on" d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/></svg>';
b.addEventListener("click",function(){Som.toggle();painel()});document.body.appendChild(b);marca();
var P=document.createElement("div");P.id="somPainel";P.hidden=true;
P.innerHTML='<label>Volume<input id="rVol" type="range" min="0" max="100" step="1"></label><label>Som do mar<input id="rMar" type="range" min="0" max="100" step="1"></label>';
document.body.appendChild(P);var rv=P.querySelector("#rVol"),rm=P.querySelector("#rMar");rv.value=VOL;rm.value=MAR;
rv.addEventListener("input",function(){VOL=+rv.value;if(master)master.gain.value=VOL/100;try{localStorage.setItem("leidiVol",VOL)}catch(e){}});
rm.addEventListener("input",function(){MAR=+rm.value;if(ogRef)ogRef.gain.value=.22*marK();try{localStorage.setItem("leidiMar",MAR)}catch(e){}});
function painel(){P.hidden=!amb}
document.addEventListener("click",function(e){if(e.target.closest("a.btn,button.btn,.opc,.ex"))Som.chirp()},true)});
})();
