(function(){
'use strict';
var K='doprava-bruntal:',$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
function cti(k,v){try{var x=JSON.parse(localStorage.getItem(K+k));return x==null?v:x}catch(e){return v}}
function pis(k,v){try{localStorage.setItem(K+k,JSON.stringify(v));return true}catch(e){return false}}
function smaz(){['obsah','kosik','prijate'].forEach(function(k){try{localStorage.removeItem(K+k)}catch(e){}})}
function kopie(o){return JSON.parse(JSON.stringify(o))}
function obsah(){return cti('obsah',null)||kopie(VYCHOZI)}
// Pevné mezery za jednopísmennými předložkami a mezi číslem a jednotkou.
function typo(s){return String(s).replace(/(^|[\s(„])([kvszouai]) (?=\S)/gi,'$1$2\u00a0').replace(/(^|[\s\u00a0])([kvszouai]) (?=\S)/gi,'$1$2\u00a0').replace(/(\d) (?=(\d{3}\b|Kč|km|tun|t\b|m\b|mm|cm|h\b|palet|europalet|×))/g,'$1\u00a0').replace(/× (?=\d)/g,'×\u00a0')}
function el(t,a,d){var e=document.createElement(t);for(var k in a||{}){if(k==='text')e.textContent=typo(a[k]);else if(k.slice(0,2)==='on')e[k]=a[k];else if(a[k]!=null&&a[k]!==false)e.setAttribute(k,a[k]===true?'':a[k])}(d||[]).forEach(function(x){if(x)e.append(x)});return e}
function kc(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0Kč'}

/* Loga: tři původní znaky, barvy bere z proměnných --z1 a --z2 */
var LOGO={
 a:'<svg viewBox="0 0 66 36" aria-hidden="true"><path fill="var(--z1)" d="M9 3h33l-7 26H2z"/><path fill="var(--z2)" d="M47 3h9l8 13-3.5 13H40z"/></svg>',
 b:'<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="var(--z1)" d="M3 3h29a10 10 0 0 1 0 20H3zM3 26h32a9.500 9.500 0 0 1 0 19H3z"/><path fill="none" stroke="var(--z2)" stroke-width="2.600" d="M12 7.500v11M20 7.500v11M28 7.500v11M12 30.500v10M20 30.500v10M28 30.500v10"/></svg>',
 c:'<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="7" fill="var(--z1)"/><path fill="var(--z2)" d="M22.800 5h2.400v9L44 42H4l18.800-28z"/><path fill="var(--z1)" d="M23.300 21h1.400L31 42H17z"/><path stroke="var(--z2)" stroke-width="2" d="M24 25v3M24 31v4M24 38v4"/></svg>'};
/* Kresby zboží, jeden styl: plocha + tmavší hrana */
var OBR={
 pas:'<path class="k2" d="M18 86c0-26 20-44 44-44s42 18 42 42-18 40-42 40-44-14-44-38zm20 0c0 14 11 22 24 22s24-9 24-24-11-25-24-25-24 12-24 27z" fill-rule="evenodd"/><path class="k3" d="M28 86c0-20 15-34 34-34s32 14 32 32-14 31-32 31-34-10-34-29z"/><path class="k2" d="M100 76l66-32 7 15-66 32z"/><path class="k1" d="M120 50l36-18 21 42-36 18z"/><path class="k4" d="M129 56l23-11 13 26-23 11z"/><circle class="k1" cx="147" cy="63" r="8"/><path class="k1" d="M152 32l30-16 7 13-30 16z"/>',
 paleta:'<path class="k2" d="M14 74L92 34l94 26-78 42z"/><path class="k3" d="M29.600 66l94 28M45.200 58l94 27.500M60.800 50l94 27M76.400 42l94 26.500"/><path class="k5" d="M14 74v7l94 28v-7zM108 102v7l78-42v-7z"/><path class="k1" d="M14 81l14 4v14l-14-4zM54 93l14 4v14l-14-4zM94 105l14 4v14l-14-4zM108 109l14-7.500v14L108 123zM140 91.700l14-7.500v14l-14 7.500zM172 74.500l14-7.500v14l-14 7.500z"/><path class="k5" d="M14 95v6l94 28v-6zM108 123v6l78-42v-6z"/>',
 role:'<path class="k1" d="M50 44h84v74H50z"/><ellipse class="k1" cx="134" cy="81" rx="19" ry="37"/><path class="k1" d="M60 118h118l-16-16H60z"/><path class="k3" d="M70 118l-6-6M90 118l-8-8M110 118l-8-8M130 118l-8-8M150 118l-10-10"/><ellipse class="k4" cx="50" cy="81" rx="19" ry="37"/><ellipse class="k6" cx="50" cy="81" rx="13" ry="26"/><ellipse class="k6" cx="50" cy="81" rx="7" ry="14"/><ellipse class="k1" cx="50" cy="81" rx="3.500" ry="7"/>',
 roh:'<path class="k2" d="M44 64l48-24 74 34-48 24z"/><path class="k5" d="M44 64l74 34v42l-74-34z"/><path class="k1" d="M118 98l48-24v9l-39 19.500v33L118 140z"/><path class="k3" d="M62 72.300l48-24M81 81l48-24M100 89.700l48-24M62 72.300v42M81 81v42M100 89.700v42"/>'};
function obrazek(p){if(p.foto)return el('img',{src:p.foto,alt:p.nazev});var d=el('div',{class:'kresba'});d.innerHTML='<svg viewBox="0 0 200 144" aria-hidden="true">'+(OBR[p.obr]||OBR.paleta)+'</svg>';return d}

var D=obsah(),V=document.body.dataset.varianta;
function kosik(){var k=cti('kosik',{}),o={};D.produkty.forEach(function(p){if(k[p.id]>0&&!p.skryty)o[p.id]=k[p.id]});return o}
function pocet(){var k=kosik(),n=0;for(var i in k)n+=k[i];return n}
function soucet(){var k=kosik(),n=0;D.produkty.forEach(function(p){if(k[p.id])n+=k[p.id]*p.cena});return n}
function zmen(id,o){var k=kosik();k[id]=Math.min(99,(k[id]||0)+o);if(k[id]<1)delete k[id];pis('kosik',k);kresliKosik()}

function vykresli(){
 D=obsah();
 $$('[data-t]').forEach(function(e){e.textContent=typo(D.firma[e.dataset.t])});
 $$('[data-tel]').forEach(function(e){e.href='tel:'+D.firma.telefon.replace(/[^+\d]/g,'');e.textContent=D.firma.telefon.replace(/ /g,'\u00a0')});
 $$('[data-mail]').forEach(function(e){e.href='mailto:'+D.firma.email;e.textContent=D.firma.email});
 $$('[data-foto]').forEach(function(e){var n=e.dataset.foto,f=FOTKY[n],v=D.foto[n];if(v){e.removeAttribute('srcset');if(e.getAttribute('src')!==v)e.src=v;e.alt=f.nazev}else if(e.getAttribute('src')!==f.src+'.webp'){e.width=f.w;e.height=f.h;e.srcset=f.src+'-m.webp 800w, '+f.src+'.webp 1800w';e.sizes=e.dataset.sizes||'100vw';e.src=f.src+'.webp';e.alt=f.alt}});
 var s=$('#sluzby-seznam');if(s)s.replaceChildren.apply(s,D.sluzby.map(function(x){return el('li',{},[el('h3',{text:x.nazev}),el('p',{text:x.popis}),el('b',{class:'cena',text:x.cena})])}));
 var z=$('#zbozi');if(z){var ps=D.produkty.filter(function(p){return!p.skryty});z.replaceChildren.apply(z,ps.length?ps.map(function(p){return el('li',{'data-id':p.id},[el('div',{class:'obr'},[obrazek(p)]),el('h3',{text:p.nazev}),el('p',{text:p.popis}),el('b',{class:'cena',text:kc(p.cena)}),el('button',{type:'button','aria-label':'Přidat do košíku: '+p.nazev,text:'Do košíku',onclick:function(){zmen(p.id,1);var h=$('#hlaska');h.textContent=typo(p.nazev+': přidáno do košíku');h.classList.add('je');clearTimeout(h.t);h.t=setTimeout(function(){h.classList.remove('je')},2200)}})])}):[el('li',{text:'V e-shopu teď nic není. Zboží přidáte ve Správě webu.'})])}
 kresliKosik();document.dispatchEvent(new CustomEvent('obsah',{detail:D}));
}
function kresliKosik(){
 var n=pocet();$$('.do-kosiku span').forEach(function(e){e.textContent=n});
 var s=$('#kosik-seznam');if(!s)return;var k=kosik();
 s.replaceChildren.apply(s,D.produkty.filter(function(p){return k[p.id]}).map(function(p){
  function b(t,l,o){return el('button',{type:'button','data-o':o,'aria-label':l+': '+p.nazev,text:t,onclick:function(){zmen(p.id,o==='x'?-99:o);var d=$('[data-id="'+p.id+'"] [data-o="'+o+'"]',s)||$('#kosik-zavrit');d.focus()}})}
  return el('li',{'data-id':p.id},[el('span',{class:'n',text:p.nazev}),el('span',{class:'q'},[b('−','Ubrat',-1),el('b',{text:k[p.id]}),b('+','Přidat',1)]),el('span',{class:'c',text:kc(p.cena*k[p.id])}),b('Odebrat','Odebrat','x')])}));
 var d=n?+$('#o-doprava').value:0;$('#kosik-prazdny').hidden=n>0;$('#objednavka').hidden=n<1;$('#kosik-celkem').textContent=kc(soucet()+d);
}
function chyba(p,t){p.setAttribute('aria-invalid','true');p.setAttribute('aria-describedby',p.id+'-ch');p.parentNode.append(el('small',{class:'chyba',id:p.id+'-ch',text:t}))}
function over(f){$$('.chyba',f).forEach(function(e){e.remove()});var prvni=null;$$('[data-povinne]',f).forEach(function(p){p.removeAttribute('aria-invalid');p.removeAttribute('aria-describedby');var v=p.value.trim(),t='';
 if(!v)t=p.dataset.povinne;else if('kontakt'in p.dataset&&!/^\S+@\S+\.\S+$/.test(v)&&v.replace(/\D/g,'').length<9)t='Zkontrolujte telefon nebo e-mail.';
 if(t){chyba(p,t);prvni=prvni||p}});if(prvni)prvni.focus();return!prvni}
function prijmi(druh,radky){var p=cti('prijate',[]);p.unshift({druh:druh,kdy:new Date().toISOString(),radky:radky});return pis('prijate',p.slice(0,20))}
var HOTOVO='Vyplněno správně. Je to ukázka, takže se nic neodeslalo. Uvidíte to ve Správě webu v části Přijaté.';

function start(){
 $$('[data-logo]').forEach(function(e){e.insertAdjacentHTML('afterbegin',LOGO[e.dataset.logo])});
 if(!V)return;
 document.body.append(el('div',{id:'hlaska',role:'status'}));
 var d=el('dialog',{id:'kosik','aria-labelledby':'kosik-h'});
 d.innerHTML='<div class="hl"><h2 id="kosik-h">Košík</h2><button type="button" id="kosik-zavrit">Zavřít</button></div><p id="kosik-prazdny">Košík je prázdný. Přidejte si něco z e-shopu.</p><ul id="kosik-seznam"></ul><form id="objednavka" novalidate><p><label for="o-doprava">Doručení</label><select id="o-doprava"><option value="0">Osobní odběr v Bruntále, zdarma</option><option value="149">Doručení na adresu, 149 Kč</option></select></p><p class="celkem">Celkem <b id="kosik-celkem"></b></p><p><label for="o-jmeno">Jméno nebo firma</label><input id="o-jmeno" autocomplete="name" data-povinne="Doplňte jméno nebo firmu."></p><p><label for="o-kontakt">Telefon nebo e-mail</label><input id="o-kontakt" data-kontakt data-povinne="Doplňte telefon nebo e-mail."></p><button class="hlavni">Odeslat zkušební objednávku</button><p class="pozn">Ukázka bez platby. Nic se neodesílá.</p></form><p id="kosik-stav" role="status"></p>';
 document.body.append(d);
 $$('.do-kosiku').forEach(function(b){b.onclick=function(){$('#kosik-stav').textContent='';kresliKosik();d.showModal()}});
 $('#kosik-zavrit').onclick=function(){d.close()};d.onclick=function(e){if(e.target===d)d.close()};
 $('#o-doprava').onchange=kresliKosik;
 $('#objednavka').onsubmit=function(e){e.preventDefault();if(!over(this))return;var k=kosik(),r=D.produkty.filter(function(p){return k[p.id]}).map(function(p){return k[p.id]+'× '+p.nazev});
  r.push('Doručení: '+$('#o-doprava').selectedOptions[0].text,'Celkem: '+$('#kosik-celkem').textContent,'Kontakt: '+$('#o-jmeno').value+', '+$('#o-kontakt').value);
  prijmi('Objednávka',r);pis('kosik',{});this.reset();kresliKosik();$('#kosik-prazdny').hidden=true;$('#kosik-stav').textContent=typo(HOTOVO);$('#kosik-zavrit').focus()};
 var f=$('#poptavka');
 f.innerHTML='<div class="pole"><p><label for="p-odkud">Odkud</label><input id="p-odkud" value="Bruntál" data-povinne="Doplňte místo nakládky."></p><p><label for="p-kam">Kam</label><input id="p-kam" data-povinne="Doplňte místo vykládky."></p><p class="s"><label for="p-co">Co vezeme</label><input id="p-co" placeholder="např. 6 palet, 2 400 kg" data-povinne="Napište, co chcete převézt."></p><p><label for="p-kdy">Kdy <i>(nepovinné)</i></label><input id="p-kdy" type="date"></p><p><label for="p-kontakt">Telefon nebo e-mail</label><input id="p-kontakt" data-kontakt data-povinne="Doplňte telefon nebo e-mail."></p></div><button class="hlavni">Poslat poptávku</button><p class="pozn">Údaje použijeme jen k odpovědi na poptávku. V této ukázce se nikam neposílají.</p><p id="stav" role="status"></p>';
 f.noValidate=true;
 f.onsubmit=function(e){e.preventDefault();$('#stav').textContent='';if(!over(f))return;prijmi('Poptávka',['Trasa: '+$('#p-odkud').value+' – '+$('#p-kam').value,'Náklad: '+$('#p-co').value,'Termín: '+($('#p-kdy').value?new Date($('#p-kdy').value).toLocaleDateString('cs-CZ'):'neuveden'),'Kontakt: '+$('#p-kontakt').value]);f.reset();$('#stav').textContent=typo(HOTOVO)};
 vykresli();
 var w=document.createTreeWalker(document.body,4),n;while(n=w.nextNode())if(!/SCRIPT|STYLE/.test(n.parentNode.nodeName)&&/\S/.test(n.nodeValue))n.nodeValue=typo(n.nodeValue);
 document.addEventListener('input',function(e){var c=e.target.id&&document.getElementById(e.target.id+'-ch');if(c){c.remove();e.target.removeAttribute('aria-invalid');e.target.removeAttribute('aria-describedby')}});
 addEventListener('storage',function(e){if(e.key&&e.key.indexOf(K)===0)vykresli()});
}
// Předvyplní poptávku a odskočí na ni.
function poptat(o){for(var k in o)if(o[k])$('#p-'+k).value=o[k];$('#kontakt').scrollIntoView();var p=['odkud','kam','co','kontakt'].map(function(x){return $('#p-'+x)}).filter(function(x){return!x.value})[0]||$('#p-kontakt');p.focus({preventScroll:true})}
window.W={$:$,$$:$$,cti:cti,pis:pis,smaz:smaz,obsah:obsah,kopie:kopie,typo:typo,el:el,kc:kc,obrazek:obrazek,poptat:poptat};
start();
})();
