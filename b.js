(function(){var r=W.$('#palet'),p=W.$('#plocha'),i;for(i=0;i<33;i++)p.append(document.createElement('i'));
function slovo(n){return n===1?'paleta':n<5?'palety':'palet'}
function akus(n){return n===1?'paletu':n<5?'palety':'palet'}
function kresli(){var n=+r.value,m=(n*.4).toFixed(1).replace('.',','),z=33-n;W.$('#palet-n').textContent=n;
[].forEach.call(p.children,function(e,j){e.className=j<n?'je':''});
W.$('#palet-text').textContent=W.typo('Zaberou zhruba '+m+' m z 13,6 m délky návěsu. '+(n>27?'Tady už se vyplatí celý kamion.':'Zbývá místo na '+z+' '+akus(z)+', takže se hodí dokládka.')).replace('Zaberou',n===1?'Zabere':'Zaberou');
W.$('#palet-poptat').textContent='Poptat '+n+'\u00a0'+akus(n)}
r.oninput=kresli;W.$('#palet-poptat').onclick=function(){var n=+r.value;W.poptat({co:n+' '+slovo(n)})};kresli()})();
