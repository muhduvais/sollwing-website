const select=s=>document.querySelector(s)
const menu=select('.menu'), nav=select('nav'), dialog=select('#brief'), form=select('form')
function expand(open){
 nav.classList.toggle('show',open)
 menu.setAttribute('aria-expanded',String(open))
 menu.textContent=open?'×':'☰'
}
menu.onclick=()=>expand(!nav.classList.contains('show'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))expand(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)})
const strip=['Packaging','Branding','Social Media','Web Development','AI Video Production','Graphic Design'].map(s=>'<svg><use href="#spark"/></svg>'+s).join('')
if(select('#track'))select('#track').innerHTML=('<div>'+strip+'</div>').repeat(2)
document.querySelectorAll('.talk').forEach(btn=>btn.onclick=()=>dialog.showModal())
select('.close').onclick=()=>dialog.close()
select('#send').textContent='Continue to WhatsApp ↗'
select('form p').textContent='Review your brief in WhatsApp before sending it to Sollwing.'
form.onsubmit=e=>{
 e.preventDefault()
 const {client,service,brief}=Object.fromEntries(new FormData(form))
 const text='Hi Sollwing, I’m '+client.trim()+'. I’m interested in '+service+'.\n\n'+brief.trim()
 const link=new URL(select('#whatsapp').href)
 link.searchParams.set('text',text)
 window.location.assign(link.href)
}
if(select('#pieces')){
 const params=new URLSearchParams(location.search),type=select('#type'),grid=select('#pieces'),viewer=select('#viewer')
 const wanted=params.get('type')
 if([...type.options].some(o=>o.value===wanted))type.value=wanted
 type.onchange=()=>{
  history.replaceState(null,'',location.pathname+(type.value?'?'+new URLSearchParams({type:type.value}):''))
  draw()
 }
 let list=[],pos=0
 function draw(){
  list=projects.filter(([id,b,title,t])=>t.includes(type.value))
  select('#result').textContent=type.value||'All work'
  grid.innerHTML=list.map(([id,b,title,t],i)=>'<button class="piece" data-index="'+i+'"><img loading="lazy" src="/media/'+id+'.webp" alt="'+title+'"><strong>'+title+' ↗</strong><small>'+t+'</small></button>').join('')
  if(!list.length)grid.innerHTML='<div><h3>No matching work</h3><a class="more" href="/work.html">Browse all work ↗</a></div>'
 reel(grid)
 }
 function show(n){
  pos=(n+list.length)%list.length
  const [id,b,title,t]=list[pos]
  select('#viewer img').src='/media/'+id+'.webp'
  select('#viewer img').alt=title
  select('#viewer span').textContent=title+' · '+t+' ('+(pos+1)+'/'+list.length+')'
  if(!viewer.open)viewer.showModal()
 }
 grid.onclick=e=>{const btn=e.target.closest('button');if(btn)show(+btn.dataset.index)}
 select('.dismiss').onclick=()=>viewer.close()
 select('#viewer div button').onclick=()=>show(pos-1)
 select('#viewer div button:last-child').onclick=()=>show(pos+1)
 viewer.onkeydown=e=>{if(e.key==='ArrowLeft')show(pos-1);if(e.key==='ArrowRight')show(pos+1)}
 draw()
}

// Header: hide on scroll down, compact version on scroll up
const bar=select('header')
let lastY=scrollY
addEventListener('scroll',()=>{
 const y=Math.max(scrollY,0)
 if(Math.abs(y-lastY)<6&&y>80)return
 bar.classList.toggle('mini',y>80)
 bar.classList.toggle('hide',y>lastY&&y>80&&!nav.classList.contains('show'))
 lastY=y
},{passive:true})
bar.addEventListener('focusin',()=>bar.classList.remove('hide'))

// Staggered gallery: equal columns inside a fixed-height, faded window
function reel(grid){
 const found=[...grid.querySelectorAll('.piece,.featured')]
 if(!grid.order||!grid.order.includes(found[0]))grid.order=found
 const items=grid.order.filter(x=>found.includes(x))
 let wrap=grid.parentElement.classList.contains('reel')?grid.parentElement:null
 if(!items.length){if(wrap){wrap.replaceWith(grid);}return}
 const count=innerWidth>=1100?4:innerWidth>=700?3:2
 const cols=Array.from({length:count},()=>Object.assign(document.createElement('div'),{className:'col'}))
 const heights=cols.map(()=>0)
 for(const item of items){
  const img=item.querySelector('img'),name=img.getAttribute('src').split('/').pop().split('.')[0]
  const ratio=['15','16','17','20'].includes(name)?1.5:['court','hero'].includes(name)?1:1.25
  img.width=1080;img.height=1080*ratio;img.style.aspectRatio='1 / '+ratio
  const i=heights.indexOf(Math.min(...heights))
  heights[i]+=ratio;cols[i].append(item)
 }
 grid.replaceChildren(...cols)
 grid.dataset.cols=count
 // A short filtered list is shown whole, without cropping or fades
 if(items.length<count*2){if(wrap)wrap.replaceWith(grid);return}
 if(!wrap){
  wrap=Object.assign(document.createElement('div'),{className:'reel'})
  const next=Object.assign(document.createElement('button'),{className:'reelNext',type:'button',textContent:'↓'})
  next.setAttribute('aria-label','Show more work')
  grid.before(wrap);wrap.append(grid,next)
  const atEnd=()=>grid.scrollTop+grid.clientHeight>=grid.scrollHeight-4
  next.onclick=()=>atEnd()?grid.scrollTo({top:0,behavior:'smooth'}):grid.scrollBy({top:grid.clientHeight*.6,behavior:'smooth'})
  grid.addEventListener('scroll',()=>{const end=atEnd();next.classList.toggle('up',end);next.setAttribute('aria-label',end?'Back to first work':'Show more work')},{passive:true})
 }
 grid.scrollTop=0
}
const home=select('.masonry')
if(home){
 reel(home)
}
addEventListener('resize',()=>{
 const grid=select('.masonry')||select('#pieces')
 const count=innerWidth>=1100?4:innerWidth>=700?3:2
 if(grid?.dataset.cols&&+grid.dataset.cols!==count){
  // restore original order before redistributing
  if(grid.order)grid.replaceChildren(...grid.order)
  reel(grid)
 }
})
