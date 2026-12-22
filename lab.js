(() => {
  const canvas = document.querySelector('#world');
  const buttons = [...document.querySelectorAll('[data-project]')];
  const text = (id, value) => document.getElementById(id).textContent = value;
  function translate() {
    const zh = currentLang === 'zh';
    text('lab-name', zh ? '李奥科' : 'Aoke Li');
    text('lab-field',zh ? '浙江大学 · AI 系统与多智能体强化学习' : 'Zhejiang University · AI Systems & MARL');
    text('gesture',zh ? '拖动旋转 · 点击探索项目' : 'Drag to rotate · Tap to explore');
    text('enter',zh ? '查看简历 ↓' : 'Résumé ↓');
    buttons.forEach((b,i)=>b.textContent=(zh ? ['推理优化','多智能体','海洋工程'] : ['AI Infra','MARL','Ocean'])[i]);
  }
  translate();
  document.querySelector('#lang-toggle').addEventListener('click',translate);
  function openProject(i){
    currentFilter='all';
    renderProjects(PROFILE_DATA[currentLang]);
    const item=document.getElementById(buttons[i].dataset.project);
    item.querySelector('details').open=true;
    location.hash=item.id;
    item.scrollIntoView();
    item.querySelector('summary').focus({preventScroll:true});
  }
  buttons.forEach((b,i)=>b.onclick=()=>openProject(i));
  document.querySelector('.prize-link').onclick = event => {
    event.preventDefault();
    openProject(0);
  };
  const T=window.THREE;
  let renderer;
  try {
    renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
  } catch {
    document.querySelector('.lab').classList.add('fallback');
    text('gesture',currentLang==='zh'?'点击探索项目':'Explore projects');
    return;
  }
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-9,9,7,-7,.1,100);
  const ambient=new T.HemisphereLight(0xfffaff,0x859bff,1.85);
  const sun=new T.DirectionalLight(0xffe4c5,2.4);
  sun.position.set(6,12,4);
  sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:.1,far:35});
  sun.shadow.mapSize.set(1024,1024);
  sun.shadow.normalBias=.024;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;
  scene.add(sun,ambient);
  const dark=0x172944, steel=0x40577b, white=0xe9f6ff, mint=0x32ffdf, orange=0xff6728, gold=0xffbc26;
  const cube=new T.BoxGeometry();
  const solid=new T.MeshStandardMaterial({roughness:.78});
  const lit=new T.MeshBasicMaterial();
  const batches=new Map();
  function group(x,y,z){
    const g=new T.Group();
    g.position.set(x,y,z);
    scene.add(g);
    return g;
  }
  function block(x,y,z,w,h,d,color,parent=scene,glow=false){
    if(!batches.has(parent)) batches.set(parent,[[],[]]);
    batches.get(parent)[+glow].push([new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z),new T.Color(color)]);
  }
  let seed=77;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  // Layered cutaway sea and a tiled concrete pier.
  block(0,-1.08,0,10,.3,9,dark);
  block(0,-.89,0,9.95,.11,8.95,0x138baf);
  block(0,-.65,0,10,.4,9,0x155398);
  block(0,-.36,0,10,.22,9,0x059fce);
  for(let i=0;i<40;i++)for(let j=0;j<12;j++){
    const x=i*.25-4.875,z=j*.25+1.625;
    const y=-.22+rand()*.07;
    block(x,y,z,.251,.18,.251,[0x15bed4,0x1dcddd,0x12b0d1,0x35d5e2][Math.floor(rand()*4)]);
    if(rand()<.09)block(x,y+.096,z,.2,.012,.04,0xbdffff);
  }
  block(0,-.04,-1.5,10,.52,6,steel);
  for(let i=0;i<10;i++)for(let j=0;j<6;j++)
    block(i-4.5,.25,j-4,.982,.12,.982,(i+j)%3?0x859bb6:0x93acc4);
  for(let i=0;i<10;i++){
    block(i-4.5,.08,1.51,.78,.14,.06,i%2?gold:dark);
    block(i-4.5,-.68,4.51,.74,.09,.04,0x248eca);
  }
  for(let j=0;j<9;j++)block(5.01,-.66,j-4,.04,.11,.63,0x118aba);
  for(let i=0;i<8;i++) block(-2.65,.33,1.74+i*.31,2,.16,.285, i%2?0xb36a40:0xcb8852);
  for(const x of [-3.6,-1.7])for(const z of [1.9,3.9]){
    block(x,.04,z,.21,1.1,.21,dark);
    block(x,.6,z,.23,.06,.23,white);
  }
  // Compute racks with independent activity lights.
  const racks=group(-3.15,.31,-.85);
  for(let i=0;i<2;i++){
    const x=(i-.5)*1.22,h=3.1-i*.52;
    block(x,h/2,0,1.17,h,1.35,dark,racks);
    block(x,h,0,1.22,.12,1.4,white,racks);
    for(let j=0;j<6-i;j++){
      block(x,.32+j*.46,.695,1.02,.38,.08,steel,racks);
      block(x-.13,.32+j*.46,.745,.62,.22,.04,0x06142a,racks);
      for(let k=0;k<4;k++)block(x-.34+k*.13,.32+j*.46,.77,.055,.12,.02,k===j%4?gold:mint,racks,true);
      block(x+.34,.32+j*.46,.75,.11,.11,.05,mint,racks,true);
    }
    for(let k=0;k<8;k++)block(x+.59,h-.45-k*.12,0,.02,.055,.83,0x344e68,racks);
  }
  // A workstation and illuminated telemetry display.
  for(const x of [-1.57,1.02])block(x,.88,-2.55,.15,1.15,1.2,dark);
  block(-.28,1.47,-2.6,3.25,.18,1.35,0xf3a354);
  block(-.28,1.75,-2.9,.21,.6,.2,steel);
  block(-.28,2.64,-2.9,3.12,1.86,.22,dark);
  block(-.28,2.64,-2.78,2.91,1.64,.04,0x053457);
  for(let i=0;i<23;i++){
    const x=-1.57+i*.115;
    block(x,2.19,-2.75,.016,.64,.01,0x195573);
    block(x,2.21+Math.sin(i*.68)*.18+rand()*.16,-2.73,.11,.081,.02,mint,scene,true);
  }
  for(let i=0;i<5;i++)block(-1.15,3.24-i*.112,-2.73,.59+rand()*.46,.045,.02,i%2?white:mint,scene,true);
  for(let i=0;i<8;i++)block(.07+i*.12,2.8,-2.73,.072,rand()*.59,.02,i%2?orange:gold,scene,true);
  block(-.28,1.59,-2.21,1.35,.08,.44,dark);
  for(let i=0;i<9;i++)for(let j=0;j<3;j++)block(i*.14-.84,1.64,-2.34+j*.13,.11,.03,.09,white);
  // Autumn canopy made of clustered voxels.
  function tree(x,z,h){
    block(x,.54,z,1.45,.48,1.44,white);
    block(x,.81,z,1.37,.1,1.38,0x398675);
    block(x,h/2+.56,z,.35,h,.35,0x743944);
    for(let i=0;i<63;i++){
      const dx=Math.floor(rand()*5)-2,dz=Math.floor(rand()*5)-2;
      const dy=Math.floor(rand()*4);
      if(dx*dx+dz*dz+(dy-1.3)**2>7)continue;
      block(x+dx*.42,h+dy*.38,z+dz*.42,.54+rand()*.25,.57+rand()*.32,.57+rand()*.23,
      [0xde3925,0xff5420,0xff7815,0xffad13][dy]);
    }
  }
  tree(-4,-3.56,2.64);tree(3.52,-3.28,3.1);
  for(let j=0;j<14;j++){
    const x=rand()*8-4;
    block(x,.345,rand()*1.1+.23,.14,.05,.1,j%2?orange:gold);
  }
  // Two autonomous rovers on a marked testing pad.
  block(2.65,.34,-.3,3.55,.07,2.93,0x324c6a);
  for(let i=0;i<8;i++)for(const z of [-1.65,1.04])block(1.22+i*.41,.39,z,.24,.03,.055,gold);
  function robot(x,z,color){
    const g=group(x,.42,z);
    for(const side of [-1,1]){
      block(side*.46,.21,0,.25,.44,.75,dark,g);
      block(side*.46,.21,.38,.19,.12,.04,steel,g);
      block(side*.54,.79,0,.22,.55,.41,color,g);
    }
    block(0,.55,0,.84,.73,.72,white,g);
    block(0,.62,.38,.36,.19,.06,color,g);
    block(0,1.25,0,1.15,.74,.91,white,g);
    block(0,1.26,.455,1,.52,.065,0x0c2138,g);
    for(const side of [-1,1])block(side*.22,1.28,.5,.115,.22,.04,mint,g,true);
    block(.36,1.77,0,.06,.33,.06,dark,g);
    block(.36,1.94,0,.15,.15,.15,color,g);
    return g;
  }
  const bots=[robot(1.86,-.59,orange),robot(3.52,.05,0x2387ff)];
  // Twin-hull survey vessel.
  const boat=group(1.58,0,3.1);
  for(const z of [-.58,.58]){
    block(0,.09,z,3.48,.42,.42,dark,boat);
    block(.08,.34,z,3.57,.19,.46,orange,boat);
    block(1.89,.28,z,.28,.26,.35,white,boat);
    block(2.08,.31,z,.14,.18,.24,orange,boat);
    block(-1.74,.19,z,.27,.67,.34,steel,boat);
  }
  block(.08,.48,0,3.14,.19,1.52,white,boat);
  block(-.13,.72,0,1.63,.44,1.24,orange,boat);
  block(-.21,1.08,0,1.29,.44,1.04,0x103c62,boat);
  for(const x of [-.8,-.23,.39])block(x,1.08,0,.08,.5,1.09,white,boat);
  block(-.21,1.35,0,1.55,.14,1.23,white,boat);
  block(-.47,1.71,0,.11,.71,.11,steel,boat);
  block(-.47,2.04,0,.78,.13,.16,white,boat);
  block(-.47,2.19,0,.12,.15,.12,orange,boat,true);
  for(let i=0;i<5;i++)block(1+i*.1,.61,0,.06,.08,.97,dark,boat);
  for(const [parent,sets] of batches)sets.forEach((set,index)=>{
    if(!set.length)return;
    const mesh=new T.InstancedMesh(cube,index?lit:solid,set.length);
    set.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)});
    mesh.castShadow=mesh.receiveShadow=!index;
    parent.add(mesh);
  });

  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const targets=[racks,...bots,boat];
  const anchors=[new T.Vector3(-3.35,4.42,.25),new T.Vector3(3.84,3.45,-.32),new T.Vector3(1.03,2.35,3.65)];
  const start=.62;
  let angle=start, drag, width,height,visible=true,last=0;
  const ray=new T.Raycaster();
  function hit(e){
    const r=canvas.getBoundingClientRect();
    ray.setFromCamera({x:2*(e.clientX-r.left)/width-1,y:1-2*(e.clientY-r.top)/height},camera);
    const obj=ray.intersectObjects(scene.children,true)[0]?.object.parent;
    return [0,1,1,2][targets.indexOf(obj)];
  }
  function draw(t=0){
    const a=angle+(motion.matches||drag?0:Math.sin(t*.34)*.055);
    camera.position.set(19*Math.sin(a),14,19*Math.cos(a));
    camera.lookAt(0,1.22,0);
    camera.updateMatrixWorld();
    boat.position.y=.025+.062*Math.sin(t*1.8);
    boat.rotation.x=.038*Math.sin(t*1.6);
    boat.rotation.z=.025*Math.cos(t*2);
    bots[0].rotation.y=.65+.32*Math.sin(t);
    bots[1].rotation.y=-.24+.22*Math.cos(t*.88);
    renderer.render(scene,camera);
    const used=[];
    anchors.forEach((v,i)=>{
      const p=v.clone().project(camera);
      const b=buttons[i];
      const x=Math.max(48,Math.min(width-48,(1+p.x)*width/2));
      let y=Math.max(35,(1-p.y)*height/2);
      for(const prev of used)if(Math.abs(x-prev.x)<100&&Math.abs(y-prev.y)<43)y=prev.y+44;
      used.push({x,y});
      b.style.left=x+'px';b.style.top=y+'px';
    });
  }
  function resize(){
    width=canvas.clientWidth;height=canvas.clientHeight;
    const half=Math.max(7.45,6.25*width/height);
    Object.assign(camera,{left:-half,right:half,top:half*height/width,bottom:-half*height/width});
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
    renderer.setSize(width,height,false);
    renderer.shadowMap.needsUpdate=true;
    draw();
  }
  new ResizeObserver(resize).observe(canvas);
  resize();
  canvas.onpointerdown=e=>{
    drag={x:e.clientX,a:angle,moved:false};
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(!drag){
      if(e.pointerType==='mouse')canvas.style.cursor=hit(e)!=null?'pointer':'grab';
      return;
    }
    const dx=e.clientX-drag.x;
    if(Math.abs(dx)>4)drag.moved=true;
    angle=drag.a-dx*5/Math.min(width,800);
    draw(motion.matches ? 0 : last/1000);
  };
  canvas.onpointerup=e=>{
    if(drag&&!drag.moved){
      const i=hit(e);
      if(i!=null)openProject(i);
    }
    drag=null;
  };
  canvas.onpointercancel=()=>drag=null;
  document.getElementById('reset-view').onclick=()=>{angle=start;draw()};
  let frame;
  function tick(now){
    if(now-last>=33&&!drag){last=now;draw(now/1000)}
    frame=requestAnimationFrame(tick);
  }
  function play(){
    cancelAnimationFrame(frame);
    if(!visible||document.hidden)return;
    if(motion.matches)draw();
    else frame=requestAnimationFrame(tick);
  }
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;play()}).observe(canvas);
  motion.addEventListener('change',play);
  document.addEventListener('visibilitychange',play);
})();
