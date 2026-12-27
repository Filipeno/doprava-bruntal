(function(){
var $=W.$,el=W.el,D=W.obsah(),panel=$('#panel'),N=$('#nahled'),siroke=matchMedia('(min-width:1001px)'),nv='a';
var Z={texty:'Texty a kontakt',sluzby:'Služby',zbozi:'E-shop',fotky:'Fotky',prijate:'Přijaté'};
function uloz(){var ok=W.pis('obsah',D),u=$('#ulozeno');u.className=ok?'':'zle';u.textContent=ok?'Uloženo, na webu už je to vidět.':'Nevešlo se do paměti prohlížeče. Zkuste menší fotku.';return ok}
var c=0;
function pole(o,k,popis,tr,typ){var id='f'+(++c),i=el(typ==='text'?'textarea':'input',{id:id,'data-k':k,rows:typ==='text'?3:null,type:typ==='cislo'?'number':null,min:typ==='cislo'?0:null,inputmode:typ==='cislo'?'numeric':null});i.value=o[k];
 i.oninput=function(){o[k]=typ==='cislo'?Math.max(0,Math.round(+i.value||0)):i.value;uloz()};return el('div',{class:tr||''},[el('label',{for:id,text:popis}),i])}
function nahraj(popis,hotovo){var i=el('input',{type:'file',accept:'image/*'});i.onchange=function(){var f=i.files[0];if(!f)return;var a=new Image(),u=URL.createObjectURL(f);
 a.onload=function(){var m=Math.min(1,1200/Math.max(a.width,a.height)),k=document.createElement('canvas');k.width=Math.round(a.width*m);k.height=Math.round(a.height*m);k.getContext('2d').drawImage(a,0,0,k.width,k.height);URL.revokeObjectURL(u);hotovo(k.toDataURL('image/jpeg',.8))};
 a.onerror=function(){var s=$('#ulozeno');s.className='zle';s.textContent='Tenhle soubor nejde otevřít jako obrázek. Zkuste JPG nebo PNG.'};a.src=u};return el('label',{class:'nahraj'},[popis,i])}
// Když se fotka nevejde, vrátí se předchozí.
function vymen(o,k){return function(d){var s=o[k];o[k]=d;if(uloz())kresli();else o[k]=s}}
function polozka(p,l,telo,cls){var ch=el('input',{type:'checkbox'});ch.checked=!p.skryty;var b=el('section',{class:'blok '+(cls||'')+(p.skryty?' skryte':''),'data-id':p.id},telo),t=el('div',{class:'tl'});
 if(cls){ch.onchange=function(){p.skryty=!ch.checked;b.classList.toggle('skryte',p.skryty);uloz()};t.append(el('label',{},[ch,'Zobrazit v e-shopu']),nahraj('Nahrát fotku',vymen(p,'foto')))}
 t.append(el('button',{type:'button',class:'smaz','aria-label':'Odebrat: '+p.nazev,text:'Odebrat',onclick:function(){l.splice(l.indexOf(p),1);uloz();kresli();panel.focus()}}));b.append(t);return b}
function pridej(l,text,novy){return el('button',{type:'button',class:'pridat',text:text,onclick:function(){var n=novy();n.id='n'+Date.now();l.push(n);uloz();kresli();var i=panel.querySelector('[data-id="'+n.id+'"] input[data-k]');i.focus();i.select()}})}
var P={
 texty:function(){var f=D.firma;return[el('section',{class:'blok'},[pole(f,'nazev','Název firmy','p3'),pole(f,'nadpis','Hlavní nadpis','p3'),pole(f,'uvod','Úvodní text','','text'),pole(f,'onas','O firmě','','text')]),
  el('section',{class:'blok'},[pole(f,'telefon','Telefon','p3'),pole(f,'email','E-mail','p3'),pole(f,'adresa','Adresa','p3'),pole(f,'hodiny','Provozní doba','p3'),pole(f,'ico','IČO','p3'),pole(f,'sazba','Sazba za km ve variantě C (Kč)','p3','cislo')])]},
 sluzby:function(){return D.sluzby.map(function(s){return polozka(s,D.sluzby,[pole(s,'nazev','Název','p3'),pole(s,'cena','Cena','p3'),pole(s,'popis','Popis','','text')])}).concat(pridej(D.sluzby,'Přidat službu',function(){return{nazev:'Nová služba',popis:'Krátký popis',cena:'dohodou'}}))},
 zbozi:function(){return D.produkty.map(function(p){var o=W.obrazek(p);o.classList.add('mini');return polozka(p,D.produkty,[o,pole(p,'nazev','Název','p4'),pole(p,'cena','Cena (Kč)','p2','cislo'),pole(p,'popis','Popis','p6')],'zb')}).concat(pridej(D.produkty,'Přidat zboží',function(){return{nazev:'Nové zboží',popis:'Krátký popis',cena:100,obr:'paleta'}}))},
 fotky:function(){return[el('p',{text:'Vyberte fotku z počítače nebo z mobilu. Zmenší se sama a zůstane jen ve vašem prohlížeči.'})].concat(Object.keys(FOTKY).map(function(k){var f=FOTKY[k],v=D.foto[k];return el('section',{class:'blok foto','data-id':k},[el('img',{class:'mini',src:v||f.src+'-m.webp',alt:f.nazev}),el('div',{},[el('h2',{text:f.nazev}),el('div',{class:'tl'},[nahraj('Vybrat jinou fotku',vymen(D.foto,k)),v?el('button',{type:'button',text:'Vrátit původní',onclick:function(){D.foto[k]='';uloz();kresli()}}):null])])])}))},
 prijate:function(){var p=W.cti('prijate',[]);return p.length?p.map(function(z){return el('section',{class:'blok prijata'},[el('h2',{text:z.druh+', '+new Date(z.kdy).toLocaleString('cs-CZ',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'})}),el('ul',{},z.radky.map(function(r){return el('li',{text:r})}))])}):[el('p',{text:'Zatím nic. Pošlete na webu zkušební poptávku nebo objednávku a objeví se tady.'})]}
};
var akt='texty',tl=$('.zalozky');
Object.keys(Z).forEach(function(k){tl.append(el('button',{type:'button',role:'tab',id:'z-'+k,'data-z':k,text:Z[k],onclick:function(){akt=k;kresli()}}))});
tl.onkeydown=function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;var b=[].slice.call(tl.children),i=(b.indexOf(document.activeElement)+d+b.length)%b.length;b[i].click();b[i].focus()};
function kresli(){W.$$('button',tl).forEach(function(b){var j=b.dataset.z===akt;b.setAttribute('aria-selected',j);b.tabIndex=j?0:-1});panel.setAttribute('aria-labelledby','z-'+akt);panel.replaceChildren.apply(panel,P[akt]())}
$('#reset').onclick=function(){W.smaz();D=W.obsah();kresli();$('#ulozeno').className='';$('#ulozeno').textContent='Ukázka je zpátky v původní podobě.'};
'abc'.split('').forEach(function(v){$('#n-volba').append(el('button',{type:'button','data-n':v,'aria-label':'Náhled varianty '+v.toUpperCase(),text:v.toUpperCase(),onclick:function(){nv=v;nahled()}}))});
function nahled(){W.$$('#n-volba button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.n===nv)});if(siroke.matches)N.src=nv+'.html'}
siroke.onchange=nahled;nahled();kresli();
})();
