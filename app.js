const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const input=one('input[type=search]'),list=one('#list'),papers=all('article'),buttons=all('.filters button'),sort=one('select'),more=one('.more')
const withCode=one('#with-code'),withData=one('#with-data')
let category='all',limit=9
const clean=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
const index=papers.map(p=>clean(p.innerText+' '+p.textContent+' '+p.dataset.search+' '+p.dataset.topic))
function render(){
 const query=clean(input.value).split(' ')
 const matches=papers.filter((p,i)=>(category==='all'||p.dataset.topic.includes(category))&&(!withCode.checked||p.hasAttribute("data-code"))&&(!withData.checked||p.hasAttribute("data-dataset"))&&query.every(t=>index[i].includes(t)))
 if(sort.value==='asc')matches.sort((a,b)=>Number(a.querySelector('time').innerText)-Number(b.querySelector('time').innerText))
 list.replaceChildren(...matches.slice(0,limit))
 buttons.forEach(b=>b.setAttribute('aria-pressed',b.value===category))
 one('output').textContent=matches.length+' '+(matches.length===1?'result':'results')
 one('.empty').hidden=matches.length!==0
 more.hidden=matches.length<=limit
 more.textContent='Show '+Math.min(9,Math.max(0,matches.length-limit))+' more'
}
function reset(t){category=t;limit=9;render()}
buttons.forEach(b=>b.onclick=()=>reset(b.value))
function clearResources(){withCode.checked=withData.checked=false}
all('[data-filter]').forEach(a=>a.onclick=()=>{input.value='';clearResources();reset(a.dataset.filter)})
one('.empty button').onclick=()=>{input.value='';clearResources();reset('all')}
withCode.onchange=withData.onchange=input.oninput=sort.onchange=()=>reset(category)
more.onclick=()=>{limit+=9;render()}
render()
const canvas=one('canvas'),ctx=canvas.getContext('2d')
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,devicePixelRatio)
 canvas.width=w*d;canvas.height=h*d
 const scale=Math.min(w/670,h/390)
 ctx.setTransform(d*scale,0,0,d*scale,d*w*.54,d*h*.49)
 const pt=(x,y,z=0)=>[(x-y)*55,(x+y)*27-z*61]
 function line(a,b,color,width=1){
  ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
 }
 function dot(p,r,color){ctx.beginPath();ctx.arc(...p,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()}
 for(let x=-10;x<=10;x++)for(let y=-10;y<=10;y++){
  let p=pt(x,y);line(p,pt(x+1,y),'#9d15271c');line(p,pt(x,y+1),'#9d15271c')
  dot(p,2,'#cb969a')
 }
 function block(x,y,z,size,accent){
  const p=(i,j,k)=>pt(x+i*size,y+j*size,z+k*size)
  function face(a,b,c,e,fill){
   ctx.beginPath();ctx.moveTo(...a);[b,c,e].forEach(v=>ctx.lineTo(...v));ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle='#9e2638';ctx.lineWidth=1.2;ctx.stroke()
  }
  face(p(0,1,1),p(1,1,1),p(1,1,0),p(0,1,0),accent?'#bc3144':'#f3d4d4')
  face(p(1,0,1),p(1,1,1),p(1,1,0),p(1,0,0),accent?'#891527':'#e29da2')
  face(p(0,0,1),p(1,0,1),p(1,1,1),p(0,1,1),accent?'#de636b':'#fffafa')
  for(let i=1;i<8;i++){
   line(p(0,1,i/8),p(1,1,i/8),'#9d152761',.7)
   line(p(1,1,i/8),p(1,0,i/8),'#9d152761',.7)
   for(let j=1;j<8;j++)dot(p(i/8,j/8,1),size*(i*j%5===0?1.65:.83),accent?'#fff4dc':'#ad2b3b')
  }
 }
 const cells=[[-3,0],[-2,-2],[0,-3],[-4,2],[1,-2],[-2,2],[0,0],[1,2],[3,-2],[2,0],[0,4],[3,1]]
 for(const [x,y] of cells){
  const a=pt(x,y)
  for(const [u,v] of cells)if((u-x)**2+(v-y)**2<=6)line(a,pt(u,v),'#ac263a',1.5)
  dot(a,5,'#a21026');dot(a,2.3,'white')
 }
 cells.forEach(([x,y],i)=>{let s=[.62,1.12,.5,.45,.7,.86,1.52,.42,.55,.88,.44,.55][i];block(x-s/2,y-s/2,-s*.42,s,i===6)})
}
new ResizeObserver(draw).observe(canvas)
