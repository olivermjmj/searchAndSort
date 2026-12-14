const catalog = [['Hoodie',299],['T-shirt',149],['Jacket',499],['Jeans',299],['Cap',99],['Shoes',599],['Socks',49],['Shirt',249],['Belt',179],['Gloves',129]];
function javaRandom() {
  const multiplier = 25214903917n;
  let seed = 42n ^ multiplier;
  return bound => {
    let bits, value;
    do {
      seed = BigInt.asUintN(48, seed * multiplier + 11n);
      bits = Number(seed >> 17n);
      if ((bound & (bound-1)) === 0) return Math.floor(bits * bound / 2**31);
      value = bits % bound;
    } while (bits - value + bound - 1 >= 2**31);
    return value;
  };
}
function dataset(kind) {
  const a = catalog.slice(), random = javaRandom();
  if (kind === 'Stability test') return [a[0],a[3],a[4]];
  if (kind === 'Random') for (let n=a.length;n>1;n--) {
    const j=random(n);
    [a[n-1],a[j]]=[a[j],a[n-1]];
  }
  if (kind==='Sorted' || kind==='Reversed') a.sort((x,y)=>(x[1]-y[1])*(kind==='Sorted'?1:-1));
  return a;
}
function trace(algorithm,kind,randomPivot) {
  const a=dataset(kind), n=a.length, frames=[], random=javaRandom();
  const state={a, comparisons:0, swaps:0, fixed:[], phase:'Ready', nodes:{}, stack:[]};
  function step(line,message,active=[],move=false) {
    frames.push(JSON.parse(JSON.stringify({...state,line,message,active,move})));
  }
  function swap(i,j,line) {
    if(i===j) return;
    [a[i],a[j]]=[a[j],a[i]];
    state.swaps++;
    step(line,'Exchange '+a[j][0]+' and '+a[i][0]+'.',[i,j],true);
  }
  function bubble() {
    for(let i=0;i<n-1;i++) {
      let swapped=false;
      state.phase='Pass '+(i+1)+' · '+(n-i)+' unsorted';
      for(let j=0;j<n-i-1;j++) {
        const [x,y]=a.slice(j,j+2);
        state.comparisons++;
        step('if (products.get(j)',x.join(' · ')+' vs '+y.join(' · ')+'. '+(x[1]>y[1]?'The left price is higher. Swap this pair.':x[1]===y[1]?'Equal prices keep their order.':'These prices are in order.'),[j,j+1]);
        if(x[1]>y[1]) {swap(j,j+1,'products.set(j,');swapped=true;}
      }
      state.fixed.push(n-i-1);
      step('if (!swapped)',swapped?'The largest remaining price has reached its final position.':'All '+(n-i-1)+' adjacent comparisons passed without a swap. Exit early.');
      if(!swapped) break;
    }
  }
  function merge(items,path='A') {
    const node=state.nodes[path]={items,status:'Active',out:[]};
    state.stack.push(path);
    state.phase='Recursive call '+path+' · Depth '+(path.length-1);
    step('if (products.size()', 'Enter the call for '+items.length+' product'+(items.length===1?'':'s')+'.');
    if(items.length>1) {
      const mid=Math.floor(items.length/2), halves=[items.slice(0,mid),items.slice(mid)];
      halves.forEach((items,i)=>state.nodes[path+(i?'R':'L')]={items,status:'Pending',out:[]});
      step('int middle','Split the list. Process the left call first.');
      const left=merge(halves[0],path+'L'),right=merge(halves[1],path+'R');
      state.phase='Merge '+path+' · Depth '+(path.length-1);
      let i=0,j=0;
      while(i<left.length || j<right.length) {
        const both=i<left.length && j<right.length;
        const takeLeft=j===right.length || (i<left.length && left[i][1]<=right[j][1]);
        if(both) {
          state.comparisons++;
          state.pair=[left[i][0],right[j][0]];
          step('if (left.get',left[i].join(' · ')+' vs '+right[j].join(' · ')+'. '+(left[i][1]===right[j][1]?'Equal prices select the left product first.':'Take the lower price.'));
        }
        const next=takeLeft?left[i++]:right[j++];
        node.out.push(next);
        delete state.pair;
        step(both ? (takeLeft?'products.set(k++, left':'products.set(k++, right') : (takeLeft?'while (i < left.size())':'while (j < right.size())'),'Append '+next.join(' · ')+' from the '+(takeLeft?'left':'right')+' half.');
      }
      node.items=node.out;
    }
    node.status='Complete';
    step(items.length===1?'return 0':'return comparisons','Return the sorted list from '+path+'.');
    state.stack.pop();
    return node.items;
  }
  function quick(low,high) {
    state.phase='Partition ['+low+', '+high+']';
    if(low>=high) {if(low===high) state.fixed.push(low);return;}
    let i=low-1;
    const q=state.q={low,high,i,j:low,pivot:randomPivot?low+random(high-low+1):high};
    step(randomPivot?'int pivotIndex = low':'int pivot =','Select '+a[q.pivot].join(' · ')+' as pivot.');
    const chosen=q.pivot;
    q.pivot=high;
    swap(chosen,high,'swap(products, pivotIndex');
    for(let j=low;j<high;j++) {
      q.j=j;
      state.comparisons++;
      const small=a[j][1]<=a[high][1];
      step('if (products.get(j)',a[j].join(' · ')+(small?' belongs in the ≤ pivot region.':' belongs in the > pivot region.'),[j]);
      if(small) {q.i=++i;swap(i,j,'swap(products, i, j');}
    }
    q.j=high;q.pivot=i+1;
    swap(i+1,high,'swap(products, i + 1');
    state.fixed.push(i+1);
    step('return i + 1','Pivot fixed. Left partition: '+(i+1-low)+' products. Right partition: '+(high-i-1)+'.');
    quick(low,i);quick(i+2,high);
  }
  function heapify(size,i) {
    while(true) {
      let largest=i;
      state.heap={size,parent:i};
      for(const child of [2*i+1,2*i+2]) if(child<size) {
        state.comparisons++;
        step(child===2*i+1?'if (heap[left]':'if (heap[right]', 'Compare '+a[child].join(' · ')+' with '+a[largest].join(' · ')+'.',[largest,child]);
        if(a[child][1]>a[largest][1]) largest=child;
      }
      if(largest===i) break;
      swap(i,largest,'swap(heap, i, largest');i=largest;
    }
  }
  step('public static void sort','The '+kind.toLowerCase()+' dataset is ready. Prices are in Danish kroner.');
  if(algorithm==='Bubble') bubble();
  if(algorithm==='Merge') a.splice(0,n,...merge(a.slice()));
  if(algorithm==='Quick') quick(0,n-1);
  if(algorithm==='Heap') {
    state.phase='Build max heap';
    for(let i=Math.floor((n-2)/2);i>=0;i--) heapify(n,i);
    state.phase='Extract maximum';
    for(let i=n-1;i>0;i--) {
      state.fixed.push(i);state.heap={size:i,parent:null};
      swap(0,i,'swap(heap, 0, i');heapify(i,0);
    }
  }
  delete state.q;delete state.heap;
  state.phase='Complete';state.fixed=a.map((_,i)=>i);
  step('System.out.println("Comparisons', 'Sorted by price. Equal-price order: '+a.filter(p=>p[1]===299).map(p=>p[0]).join(' → ')+'.');
  return frames;
}
