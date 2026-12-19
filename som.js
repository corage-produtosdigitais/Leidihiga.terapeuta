/* Sons sintetizados no aparelho (sem arquivos). Ambiente: ondas + passarinhos. Só toca quando a pessoa toca no botão. */
(function(){
var AC=window.AudioContext||window.webkitAudioContext,ctx,amb=null,timer=null;
function C(){if(!AC)return null;if(!ctx)ctx=new AC();if(ctx.state==="suspended")ctx.resume();return ctx}
function chirp(vol,when){var c=C();if(!c)return;var t=c.currentTime+(when||0),n=2+Math.floor(Math.random()*3),f=2600+Math.random()*1400;
for(var i=0;i<n;i++){var o=c.createOscillator(),g=c.createGain(),s=t+i*.13;o.type="sine";
o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(f*(1.25+Math.random()*.3),s+.09);
g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(vol,s+.015);g.gain.exponentialRampToValueAtTime(.0001,s+.11);
o.connect(g);g.connect(c.destination);o.start(s);o.stop(s+.12)}}
function ondas(){var c=C(),len=c.sampleRate*4,b=c.createBuffer(1,len,c.sampleRate),d=b.getChannelData(0),l=0;
for(var i=0;i<len;i++){var w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=l*3.5}
var s=c.createBufferSource();s.buffer=b;s.loop=true;var f=c.createBiquadFilter();f.type="lowpass";f.frequency.value=700;
var g=c.createGain();g.gain.value=.5;var lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=.11;lg.gain.value=.32;
lfo.connect(lg);lg.connect(g.gain);s.connect(f);f.connect(g);g.connect(c.destination);s.start();lfo.start();
return{stop:function(){try{s.stop();lfo.stop()}catch(e){}}}}
function liga(){if(amb)return;if(!C())return;amb=ondas();(function p(){chirp(.05);timer=setTimeout(p,2500+Math.random()*5000)})()}
function desliga(){if(amb){amb.stop();amb=null}clearTimeout(timer)}
function marca(){var b=document.getElementById("somBtn");if(b){b.setAttribute("aria-pressed",amb?"true":"false");b.title=amb?"Desligar som ambiente":"Ligar som de praia e passarinhos"}}
window.Som={chirp:function(){chirp(.07)},suave:function(){var c=C();if(!c)return;var o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type="sine";o.frequency.value=660;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.25);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.3)},
toggle:function(){amb?desliga():liga();try{localStorage.setItem("leidiSom",amb?"1":"0")}catch(e){}marca()}};
document.addEventListener("DOMContentLoaded",function(){
var b=document.createElement("button");b.id="somBtn";b.type="button";b.setAttribute("aria-label","Som de praia e passarinhos");
b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h4l5 4V6L8 10z"/><path class="on" d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/></svg>';
b.addEventListener("click",function(){Som.toggle()});document.body.appendChild(b);marca();
document.addEventListener("click",function(e){if(e.target.closest("a.btn,button.btn,.opc,.ex"))Som.chirp()},true)});
})();
