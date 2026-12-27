(function(){var M=[['Krnov',23,'I/45'],['Opava',38,'I/11'],['Olomouc',55,'I/45'],['Ostrava',76,'I/11'],['Brno',133,'D46'],['Bratislava',257,'D2'],['Praha',273,'D35']],v=3,s=W.$('#smery');
M.forEach(function(m,i){var b=W.el('button',{type:'button',class:m[2][0]==='D'?'d':'',onclick:function(){v=i;kresli()}},[W.el('span',{class:'mesto',text:m[0]}),W.el('span',{class:'cislo',text:m[2]}),W.el('span',{class:'km',text:String(m[1])})]);b.setAttribute('aria-label',m[0]+', '+m[1]+' km');s.append(b)});
function kresli(){[].forEach.call(s.children,function(b,i){b.setAttribute('aria-pressed',i===v)});var m=M[v],c=Math.max(2500,Math.round(m[1]*W.obsah().firma.sazba/10)*10);
W.$('#trasa').replaceChildren(W.el('b',{text:'Bruntál – '+m[0]}),W.el('span',{text:m[1]+' km, celý kamion asi '+W.kc(c)+' bez DPH'}));W.$('#trasa-poptat').textContent='Poptat trasu '+m[0]}
W.$('#trasa-poptat').onclick=function(){W.poptat({odkud:'Bruntál',kam:M[v][0]})};document.addEventListener('obsah',kresli);kresli()})();
