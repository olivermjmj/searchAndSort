const $=id=>document.getElementById(id);
const info={
 Bubble:['Price bars','O(n)','O(n²)','O(n²)','O(1)','Stable','Adjacent bars show each exchange and the shrinking unsorted prefix. Ten sorted products have nine adjacent pairs. A swap-free pass ends the run. The Java > condition keeps equal prices in order. Using >= could exchange Hoodie and Jeans. Bar height represents price, not runtime.'],
 Merge:['Recursion tree','O(n log n)','O(n log n)','O(n log n)','O(n)','Stable','Read each split left to right. A pending right branch waits for its left sibling to return. Each call merges its own copies. On a tie, <= takes the left product first. The tree shows call order rather than physical memory layout.'],
 Quick:['Partition boundaries','O(n log n)','O(n log n)','O(n²)','O(log n) avg','Unstable','Balanced splits leave roughly half the work on each side. On sorted input the last pivot is the maximum, leaving n − 1 products on one side and zero on the other. Partition boundaries show work distribution, not elapsed time. Try the stability test with the last pivot.'],
 Heap:['Heap and array','O(n)*','O(n log n)','O(n log n)','O(1) core','Unstable','Both views use the same indices. Children are 2i + 1 and 2i + 2. The parent of a nonroot node is floor((i − 1)/2). Build the max heap, then extract each maximum. Siblings need no relative ordering. The Java list-to-array copy uses O(n) space.']
};
let algorithm='Bubble',frames=[],index=0,timer;
const colors={'Unexamined':'idle','Comparing':'active','Swapping':'moving','Final position':'done','Pivot':'pivot','≤ pivot':'less','> pivot':'greater'};
const escapeHtml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function role(f,k) {
 if(f.move && f.active.includes(k)) return 'moving';
 if(f.fixed.includes(k)) return 'done';
 const q=f.q;
 if(q && k===q.pivot) return 'pivot';
 if(f.active.includes(k)) return 'active';
 if(q && k>=q.low && k<=q.high) {
   if(k<=q.i)return 'less';
   if(k<q.j)return 'greater';
 }
 return 'idle';
}
function bars(f) {
 const q=f.q,h=f.heap;
 return '<div class="axis">PRICE / DKK</div><div class="plot"><div class="ticks">'+[600,450,300,150,0].map(v=>'<span>'+v+'</span>').join('')+'</div><div class="bars">'+f.a.map(([name,price],k)=>{
 const tags=[];
 if(q) for(const key of ['low','high','i','j','pivot']) if(q[key]===k)tags.push(key);
 if(h && h.parent!==null && k<h.size) {
 if(k===h.parent)tags.push('P');
 if(k===2*h.parent+1)tags.push('L');
 if(k===2*h.parent+2)tags.push('R');
 }
 return '<div class="column '+(q && (k===q.low || k===q.high)?'boundary':'')+'"><div class="bar '+role(f,k)+'" data-product="'+name+'" style="height:'+price/6+'%"><b>'+price+'</b></div><div class="caption">'+name+'<em>'+tags.join(' · ')+'</em></div></div>';
 }).join('')+'</div></div>';
}
function heapTree(f){
 const positions=f.a.map((_,k)=>{
 const d=Math.floor(Math.log2(k+1)),width=2**d;
 return [(k-width+1.5)*720/width,22+d*51];
 });
 return '<svg viewBox="0 0 720 200" aria-label="Heap tree">'+positions.slice(1).map(([x,y],i)=>{
 const [px,py]=positions[Math.floor(i/2)];
 return '<line x1="'+px+'" y1="'+py+'" x2="'+x+'" y2="'+y+'"/>';
 }).join('')+positions.map(([x,y],k)=>'<g class="'+role(f,k)+'" transform="translate('+x+' '+y+')"><rect x="-40" y="-17" width="80" height="34" rx="5"/><text y="-2">'+k+' · '+f.a[k][0]+'</text><text y="12">'+f.a[k][1]+' DKK</text></g>').join('')+'</svg>';
}
function mergeTree(f){
 function branch(path){
 const node=f.nodes[path];if(!node)return '';
 const current=f.stack.at(-1)===path;
 const products=items=>items.map(([name,v])=>'<span class="'+(f.pair?.includes(name)?'match':'')+'">'+name+' '+v+'</span>').join(' ');
 return '<li><div class="node '+(current?'current':node.status==='Complete'?'finished':'')+'"><b>'+path+' · '+node.status+'</b><div>'+products(node.items)+'</div>'+(node.out.length && node.status!=='Complete'?'<div>Output · '+products(node.out)+'</div>':'')+'</div>'+(f.nodes[path+'L']?'<ul>'+branch(path+'L')+branch(path+'R')+'</ul>':'')+'</li>';
 }
 return '<div class="stack">Call stack · '+(f.stack.join(' → ')||'Empty')+'</div><div class="tree"><ul>'+(branch('A')||'<li>'+f.a.map(p=>p.join(' ')).join(' · ')+'</li>')+'</ul></div>';
}
function render(){
 const f=frames[index],meta=info[algorithm],q=f.q;
 $('chartTitle').textContent=meta[0];$('phase').textContent=f.phase+(q?'   ·   i = '+q.i+'   j = '+q.j:'');
 const before=new Map([...document.querySelectorAll('.bar')].map(e=>[e.dataset.product,e.getBoundingClientRect().left]));
 $('chart').innerHTML=algorithm==='Merge'?mergeTree(f):(algorithm==='Heap'?heapTree(f):'')+bars(f);
 if(f.move && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('.bar').forEach(e=>{
 const dx=before.get(e.dataset.product)-e.getBoundingClientRect().left;
 if(dx)e.animate([{transform:'translateX('+dx+'px)'},{transform:'none'}],{duration:260});});
 $('cmp').textContent=f.comparisons;$('swaps').textContent=algorithm==='Merge'?'—':f.swaps;
 $('opTitle').textContent=f.phase;$('message').textContent=f.message;
 $('counter').textContent='Step '+index+' / '+(frames.length-1);$('seek').value=index;
 $('prev').disabled=index===0;$('next').disabled=index===frames.length-1;
 const lines=source[algorithm+'Sort'],line=lines.findIndex(s=>s.includes(f.line));
 const start=Math.max(0,line-4),end=Math.min(lines.length,line+6);
 $('code').innerHTML=lines.slice(start,end).map((s,k)=>'<div class="'+(start+k===line?'highlight':'')+'"><i>'+String(start+k+1).padStart(2,'0')+'</i>'+escapeHtml(s)+'</div>').join('');
}
function pause(){clearInterval(timer);timer=null;$('play').textContent='▶ Play';}
function start(){if(index===frames.length-1)index=0;render();$('play').textContent='Ⅱ Pause';timer=setInterval(()=>{index++;render();if(index===frames.length-1)pause();},+$('speed').value);}
function init(){
 pause();index=0;frames=trace(algorithm,$('dataset').value,$('pivot').selectedIndex===1);
 $('seek').max=frames.length-1;$('pivotLabel').hidden=algorithm!=='Quick';
 const m=info[algorithm];
 $('facts').innerHTML=['Avg. time','Aux. space','Stability'].map((v,k)=>'<div>'+v+'<b>'+[m[2],m[4],m[5]][k]+'</b></div>').join('');
 $('filename').textContent=algorithm+'Sort.java';$('guideTitle').textContent=algorithm+' Sort';$('guide').textContent=m[6];
 $('legend').innerHTML=Object.entries(algorithm==='Merge'?{'Current call':'active','Compared products':'active','Completed branch':'done','Pending branch':'idle'}:colors).slice(0,algorithm==='Quick'?7:4).map(([key,v])=>'<span><i class="'+v+'"></i>'+key+'</span>').join('');
 [...$('algos').children].forEach(b=>b.setAttribute('aria-pressed',String(b.value===algorithm)));render();
}
for(const name of Object.keys(info)){
 const b=document.createElement('button');b.value=name;b.textContent=name+' Sort';b.onclick=()=>{algorithm=name;init();};$('algos').append(b);
}
$('dataset').onchange=$('pivot').onchange=$('reset').onclick=init;
$('prev').onclick=()=>{pause();index--;render();};$('next').onclick=()=>{pause();index++;render();};
$('seek').oninput=e=>{pause();index=+e.target.value;render();};$('play').onclick=()=>timer?pause():start();
$('speed').onchange=()=>{if(timer){pause();start();}};
function page(compare){
 pause();$('lab').hidden=compare;$('comparison').hidden=!compare;
 $('visualTab').classList.toggle('selected',!compare);$('compareTab').classList.toggle('selected',compare);
}
$('compareTab').onclick=()=>page(true);$('visualTab').onclick=()=>page(false);
function table(title,heads,rows,note){
 return '<article><h2>'+title+'</h2><table><thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table><p>'+note+'</p></article>';
}
$('tables').innerHTML=table('Measured comparisons',['Algorithm','Random','Sorted','Reversed'],[['Bubble Sort',30,9,45],['Merge Sort',21,15,19],['Quick Sort · last pivot',25,45,45],['Quick Sort · random pivot',27,30,28],['Heap Sort',38,41,35]],'Main.java · 10 webshop products. Each count records one price comparison.')+
table('Pivot selection on sorted input',['Products','Last pivot','Random pivot'],[[100,'4,950',659],[500,'124,750','4,623'],['1,000','499,500','10,836']],'Main.testLargeQuickSort · Last-pivot comparisons grow as n(n − 1)/2. Random pivot uses seed 42.')+
table('Theoretical complexity',['Algorithm','Best','Average','Worst','Auxiliary space','Stability'],Object.entries(info).map(([name,m])=>[name+' Sort',...m.slice(1,6)]),'* Heap Sort reaches linear time for all-equal prices. Its Java array copy costs O(n) space. Quick Sort recursion uses O(n) space in the worst case.');
init();
