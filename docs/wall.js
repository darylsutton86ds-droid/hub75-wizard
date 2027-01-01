// Switching screenshots never needs a connection to a controller.
(() => {
  const labels = ['Windows demo with panel 1 at the top right.', 'Pi over SSH. Compare these numbers with the Pi output.',
    'Captured Pi output. Panel 5 is at the top left, just as in the SSH editor.', 'Neon Run in the Windows demo. Check the road across the joins.']
  const views = document.querySelectorAll('.views a')
  const choices = document.querySelectorAll('.choices button')
  choices.forEach((button, i) => button.addEventListener('click', () => {
    views.forEach((v, n) => { v.hidden = n !== i })
    choices.forEach((b, n) => b.setAttribute('aria-pressed', n === i))
    document.getElementById('caption').textContent = labels[i]
  }))
  document.querySelector('.choices').hidden = false

  // Draw an original landscape at the resolution of a 2 x 3 panel wall.
  const W = 256, H = 192, horizon = 119, cx = 134, cy = 79, radius = 44
  const display = document.getElementById('wall')
  const screen = display.getContext('2d', {alpha: false})
  if (!screen) return
  const layer = (w=W,h=H) => {
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    return canvas.getContext('2d')
  }
  let seed = 81223
  const random = () => (seed = (Math.imul(1664525,seed) + 1013904223) >>> 0) / 4294967296
  const sky = layer(), scene = layer(), trees = layer()
  const grad = (g, top, bottom, colours) => {
    const paint = g.createLinearGradient(0,top,0,bottom)
    colours.forEach(([at, colour]) => paint.addColorStop(at,colour))
    return paint
  }
  sky.fillStyle = grad(sky,0,horizon,[[0,'#0d0c3c'],[.27,'#39208a'],[.5,'#9c32c3'],[.7,'#fb4a99'],[1,'#ffac51']])
  sky.fillRect(0,0,W,H)
  const glow = sky.createRadialGradient(cx,cy,18,cx,cy,101)
  glow.addColorStop(0,'#ffec68')
  glow.addColorStop(.39,'#ff5e79ab')
  glow.addColorStop(.7,'#fd24883b')
  glow.addColorStop(1,'#ff205200')
  sky.fillStyle=glow
  sky.fillRect(0,0,W,horizon)
  const stars = []
  for (let n=0;n<154;n++){
    const x=Math.floor(random()*W), y=Math.floor(random()*76)
    if (Math.hypot(x-cx,y-cy)<radius+6) continue
    stars.push({x,y,f:random()*6,bright:n%19===0})
  }
  // Narrow bands of warm light trail out from the setting sun.
  for(let i=0;i<46;i++){
    const y=27+Math.floor(random()*67), length=4+Math.floor(random()*53)
    const x=Math.floor(random()*(W+length)-length)
    sky.fillStyle=i%3?'#ff69b23d':'#ff7ab063'
    sky.fillRect(x,y,length,1)
    if (i%4===0) sky.fillRect(x+6,y-1,Math.floor(length*.61),1)
  }
  sky.fillStyle=grad(sky,cy-radius,cy+radius,[[0,'#fff7a2'],[.26,'#ffda53'],[.56,'#ff8649'],[.81,'#ff366c'],[1,'#f71980']])
  for(let dy=-radius;dy<=radius;dy++){
    const k=dy+radius
    const half=Math.round(Math.sqrt(radius**2-dy**2))
    if(k>=28 && k%8<Math.floor((k-12)/13)) continue
    sky.fillRect(cx-half,cy+dy,2*half+1,1)
  }
  // Ridges with a different profile, light-facing facets and shaded slopes on each bank.
  function ridge(points, dark, light, edge, grain) {
    let j=0, prev=points[0][1], rough=0
    sky.fillStyle=dark
    for(let x=0;x<W;x++){
      if (x>points[j+1][0]) j++
      const [x1,y1]=points[j], [x2,y2]=points[j+1]
      rough=rough*.74+(random()-.5)*grain
      const y=Math.round(y1+(x-x1)/(x2-x1)*(y2-y1)+rough)
      const bright=(x<cx)===(y2>y1)
      sky.fillStyle=dark
      sky.fillRect(x,y,1,horizon-y)
      if(bright){
        const stripe=Math.sin(x*.43+j)*1.8+Math.cos(x*.24)*1.9
        const depth=Math.floor((x2-x1)*.44*(1-(x-x1)/(x2-x1))+stripe+random()*grain)
        sky.fillStyle=light
        sky.fillRect(x,y,1,Math.max(1,depth))
        sky.fillStyle=edge
        sky.fillRect(x,y,1,Math.max(0,Math.min(4,Math.round(depth*.36))))
      }
      if(prev-y>1 && random()<.4){sky.fillStyle=light;sky.fillRect(x,y,1,prev-y)}
      prev=y
    }
  }
  ridge([[0,93],[27,70],[44,86],[73,72],[100,99],[108,96],[130,110],[156,101],[175,82],[191,94],[221,72],[256,92]],'#b6379e','#f45a9e','#ff937a',2)
  ridge([[0,53],[25,75],[39,67],[57,85],[71,80],[82,90],[88,88],[121,113],[134,116],[163,105],[195,77],[202,81],[227,56],[233,65],[243,58],[256,69]],'#501c8a','#9431ad','#fb56b3',2.4)
  ridge([[0,72],[18,82],[29,79],[65,101],[78,99],[96,111],[119,117],[143,118],[168,112],[183,101],[198,96],[216,83],[226,91],[256,65]],'#27145c','#6023a8','#bd41cc',1.5)
  ridge([[0,85],[15,89],[42,104],[69,108],[84,113],[115,119],[142,119],[191,111],[205,107],[218,104],[239,89],[256,90]],'#100d3a','#291660','#562ab1',1)
  function pine(x,y,h,colour) {
    x=Math.floor(x); y=Math.floor(y); h=Math.floor(h)
    trees.fillStyle=colour
    trees.fillRect(x,y-h,Math.max(1,Math.floor(h/24)),h)
    for(let i=1;i<h*.94;i++){
      const tier=(i%(Math.floor(h/10)+2))/(Math.floor(h/10)+2)
      const radius=(.085+.095*tier)*i
      const l=Math.floor(radius*(random()*.62+.75)),r=Math.floor(radius*(random()*.62+.75))
      trees.fillRect(x-l,y-h+i,l+r+1,1)
      if(h>23 && i%2===0)trees.fillRect(x-l-1,y-h+i+1,l+r+3,1)
    }
  }
  for(let side of [0,1]){
    for(let i=0;i<95;i++){
      const x=side?W-1-i:i, y=Math.floor(horizon-10*(1-i/95)**2)
      pine(x,y,random()*(95-i)*.17,'#0c0b2a')
      trees.fillStyle='#0c0b2a'
      trees.fillRect(x,y,1,horizon-y+Math.floor((95-i)/21))
    }
    const bank=(x)=>H-10-Math.floor(38*(1-x/95)**1.5+4*Math.sin(x*.055))
    for(let i=0;i<95;i++){
      const x=side?W-1-i:i,y=bank(i)
      if(random()>.38)pine(x,y,4+random()*(95-i)*.31,'#100c32')
      trees.fillStyle='#07081d'
      trees.fillRect(x,y,1,H-y)
    }
    for(let i=0;i<14;i++){
      const x=Math.floor(i*6+random()*4)
      pine(side?W-x:x,bank(x)+3,Math.min(1,(93-x)/70)*(14+random()*39),'#07081d')
    }
  }
  pine(11,159,104,'#05061b');pine(34,169,81,'#07071c');pine(243,167,91,'#06061c')
  pine(220,175,59,'#06061c');pine(196,181,34,'#06061c');pine(62,175,46,'#07071c')
  const water=grad(scene,horizon,H,[[0,'#ff8d81'],[.09,'#eb439c'],[.31,'#7e26bb'],[.68,'#3e1d93'],[1,'#11113d']])
  const foam=Array.from({length:750},()=>({x:random()*W,z:random(),f:random()*6}))
  function sunset(t){
    scene.drawImage(sky.canvas,0,0)
    for(const s of stars){
      scene.globalAlpha=(.65+.35*Math.sin(s.f+t*1.4))*(1-s.y/108)
      scene.fillStyle='#fcf9ff'
      scene.fillRect(s.x,s.y,1,1)
      if(s.bright){scene.fillRect(s.x-1,s.y,3,1);scene.fillRect(s.x,s.y-1,1,3)}
    }
    scene.globalAlpha=1
    scene.fillStyle=water
    scene.fillRect(0,horizon,W,H-horizon)
    for(let i=0;i<foam.length;i++){
      const {x,z,f}=foam[i], y=horizon+Math.floor(z*(H-horizon))
      const xt=Math.floor(x+Math.sin(t*1.25+f+y)*3)
      const shine=Math.abs(xt-cx+5)/(32-18*z+Math.cos(y*1.8+t)*6)
      const width=1+Math.floor((3+z*11)*f/6)
      if(shine<1){
        scene.fillStyle=z<.17?'#fff184':z<.33?'#ffa856':z<.63?'#ff558d':'#ed37ab'
        scene.globalAlpha=.94-shine*.49
      }else{
        scene.fillStyle=i%3===0?'#fb50cd':'#361070'
        scene.globalAlpha=.23+.21*Math.cos(f+t)
      }
      scene.fillRect(xt,y,width,1)
    }
    scene.globalAlpha=1
    scene.drawImage(trees.canvas,0,0)
  }
  function numbers(){
    scene.fillStyle='#090f20'
    scene.fillRect(0,0,W,H)
    scene.font='bold 36px monospace'
    scene.textAlign='center'
    const ids=[5,6,1,2,3,4]
    ids.forEach((id,i)=>{
      const x=(i%2)*128,y=Math.floor(i/2)*64
      scene.fillStyle=['#ffbf62','#56dfff','#65f4c8','#ffa2ee','#8cb9ff','#c297ff'][i]
      scene.fillRect(x+3,y+3,122,1);scene.fillRect(x+3,y+60,122,1)
      scene.fillRect(x+3,y+3,1,58);scene.fillRect(x+124,y+3,1,58)
      scene.fillRect(x+7,y+7,5,5)
      scene.fillText(id,x+64,y+44)
      scene.fillRect(x+113,y+10,2,9)
      for(let k=0;k<5;k++)scene.fillRect(x+113-k,y+8+k,2*k+2,1)
    })
  }
  function sweep(t){
    const pos=Math.floor((.5-.47*Math.cos(t*1.3+1.2))*W)
    scene.fillStyle='#11162c'
    scene.fillRect(0,0,W,H)
    scene.fillStyle='#243153'
    for(let i=0;i<W;i+=16)scene.fillRect(i,0,1,H)
    for(let i=0;i<H;i+=16)scene.fillRect(0,i,W,1)
    const trail=scene.createLinearGradient(pos-23,0,pos+23,0)
    trail.addColorStop(0,'#00ffc800');trail.addColorStop(.5,'#34efccaa');trail.addColorStop(1,'#00ffc800')
    scene.fillStyle=trail
    scene.fillRect(pos-23,0,46,H)
    scene.fillStyle='#c2fff7';scene.fillRect(pos-1,0,3,H)
  }
  // A fine dark gutter between LED pixels keeps the simulated pitch visible.
  const mask=layer(3,3)
  mask.fillStyle='rgba(3,4,17,.34)'
  mask.fillRect(2,0,1,3);mask.fillRect(0,2,3,1)
  screen.fillStyle=screen.createPattern(mask.canvas,'repeat')
  screen.imageSmoothingEnabled=false
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const motion=document.getElementById('motion')
  const modes=document.querySelectorAll('.modes button')
  let mode='sunset', paused=reduced.matches, seconds=0, previous=0, frame=0, visible=true
  const render={sunset,numbers,sweep}
  function paint(){
    render[mode](seconds)
    screen.drawImage(scene.canvas,0,0,W*3,H*3)
    screen.fillRect(0,0,W*3,H*3)
  }
  function tick(now){
    if(now-previous>=(mode==='sweep'?30:64)){
      if(previous)seconds+=Math.min(120,now-previous)/1000
      previous=now
      paint()
    }
    frame=requestAnimationFrame(tick)
  }
  function schedule(){
    cancelAnimationFrame(frame)
    previous=0
    if(!paused && visible && !document.hidden && mode!=='numbers')frame=requestAnimationFrame(tick)
  }
  function update(){
    motion.hidden=mode==='numbers'
    motion.setAttribute('aria-label',paused?'Play preview':'Pause preview')
    motion.querySelector('use').setAttribute('href',paused?'#play':'#pause')
    modes.forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode))
    display.setAttribute('aria-label',{sunset:'Pixel sunset across six simulated LED panels',numbers:'Numbered panels. Rows from top to bottom show 5 and 6, 1 and 2, then 3 and 4.',sweep:'A vertical test bar crossing all three rows of panels'}[mode])
    paint()
    schedule()
  }
  modes.forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;update()}))
  motion.addEventListener('click',()=>{paused=!paused;update()})
  document.addEventListener('visibilitychange',schedule)
  reduced.addEventListener('change',()=>{paused=reduced.matches;update()})
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(display)
  update()
  document.getElementById('poster').hidden=true
  display.hidden=false
  document.querySelector('.controls').hidden=false
})()
