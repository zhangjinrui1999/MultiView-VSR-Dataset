/* The surface is a mathematical illustration. No scans, recordings or measurements
   of speakers are used. X is lateral, Y points down and Z is anterior. */
const views = [
  ['H0',0,0], ['H30',30,0], ['H45',45,0], ['H60',60,0], ['H75',75,0],
  ['E0',0,15], ['E45',45,15]
];
const rad = Math.PI / 180;
const sq = x => x*x;
const gauss = (a,b) => Math.exp(-a*a - b*b);
const clamp = (n,min=0,max=1) => Math.min(max,Math.max(min,n));
const profile = [
  // height, half-width, front and back
  [-1,0,-.08,-.08],[-.98,.16,.118,-.29],[-.91,.345,.35,-.54],
  [-.78,.504,.545,-.735],[-.62,.597,.663,-.845],[-.475,.636,.705,-.91],
  [-.27,.653,.72,-.948],[-.145,.654,.736,-.94],[-.02,.639,.70,-.90],
  [.108,.654,.71,-.828],[.225,.65,.695,-.73],[.365,.612,.665,-.606],
  [.505,.576,.65,-.457],[.61,.545,.644,-.245],[.705,.492,.627,-.062],
  [.815,.372,.647,.155],[.91,.216,.595,.316],[.947,.093,.523,.405],[.956,0,.466,.466]
];
function section(h){
  let i=0;
  while (i < profile.length-2 && profile[i+1][0]<h) i++;
  const a=profile[Math.max(0,i-1)],b=profile[i],c=profile[i+1],d=profile[Math.min(profile.length-1,i+2)];
  const span=c[0]-b[0],t=clamp((h-b[0])/span);
  return [1,2,3].map(k=>(1-t*t*(3-2*t))*b[k]+t*t*(3-2*t)*c[k]
    + span * (t*sq(1-t)*(c[k]-a[k])/(c[0]-a[0]) + t*t*(t-1)*(d[k]-b[k])/(d[0]-b[0])));
}
function surface(h,t,s){
  const [r,f,b]=s, u=Math.cos(t), x=r*Math.sin(t), a=Math.abs(x);
  let z=(f+b)*.5+(f-b)*.5*u, lip=0, shade=1;
  if (u>0) {
    const g=(cx,cy,w,l)=>gauss((a-cx)/w,(h-cy)/l);
    // Cranial planes and cheeks
    z+= u*(.106*g(.43,.01,.235,.63) +.065*g(.37,.20,.203,.153)
      -.041*g(.46,.407,.145,.181)+.059*g(.16,.49,.19,.187));
    // Orbits, closed lids and brows
    const eye=h+.004+(a-.285)*.115;
    const lid=eye-.019+.028*sq((a-.271)/.15);
    const eyeWidth=Math.exp(-Math.pow((a-.275)/.157,6));
    z+=u*(-.13*g(.282,.004,.189,.125) +.066*g(.273,-.132-.041*Math.cos((a-.29)*10),.217,.066)
        +.088*g(.28,-.004,.14,.069) -.016*gauss((a-.28)/.153,(lid+.069)/.014)
        -.029*eyeWidth*Math.exp(-sq(lid/.014)));
    shade+=.95*eyeWidth*Math.exp(-sq(lid/.017))+.35*g(.274,-.135,.20,.038);
    // Bridge, tip, nostrils, philtrum
    z+=.102*g(0,.056,.082,.24)+.142*g(0,.195,.098,.157)
      +.142*g(0,.255,.11,.082)+.104*g(.107,.289,.065,.049)
      -.05*g(.088,.316,.043,.02) -.03*g(.159,.314,.028,.065)
      +.019*g(.044,.394,.027,.065)-.014*g(0,.389,.028,.058);
    shade+=.86*g(.088,.316,.05,.019);
    // Paired lip contours bending towards the corners
    const curve=h-.509 + .018*sq(a/.244) -.007*Math.cos(a*33);
    const edge=clamp(1-Math.pow(a/.241,2));
    const top=edge*(.052+.021*Math.exp(-sq((a-.064)/.042)));
    const bottom=.073*edge;
    lip=Number(edge>0 && Math.abs(curve)>.010 && curve>-top && curve<bottom);
    z+=.039*g(0,.525,.229,.125)+edge*(.054*Math.exp(-sq((curve+.032)/.034))
        +.062*Math.exp(-sq((curve-.033)/.035))-.038*Math.exp(-sq(curve/.014)))
        -.023*g(.228,.493,.027,.025)-.035*g(0,.64,.157,.042)+.052*g(0,.753,.201,.106);
    shade+=edge*.9*Math.exp(-sq(curve/.014));
  }
  return [x,h,z,lip,shade];
}
function makeModel(){
  const points=[];
  function add(x,y,z,nx,ny,nz,lip,shade){
    const norm=Math.hypot(nx,ny,nz)||1;
    points.push([x,y,z,nx/norm,ny/norm,nz/norm,lip,shade]);
  }
  // Surface normals let the dots describe relief without a texture.
  for(let j=0;j<152;j++){
    const phi=Math.PI*(j+.5)/152, h=-.022-.978*Math.cos(phi);
    const sec=section(h), sec2=section(h+.001);
    let count=Math.round(268*Math.pow(Math.sin(phi),.75));
    for(let i=0;i<count;i++){
      const t=(i+(j%2)/2)*Math.PI*2/count;
      const [x,y,z,lip,shade]=surface(h,t,sec);
      const [xt,,zt]=surface(h,t+.001,sec);
      const [xy,,zy]=surface(h+.001,t,sec2);
      add(x,y,z,-(zt-z)*.001,(zt-z)*(xy-x)-(xt-x)*(zy-z),(xt-x)*.001,lip,shade);
    }
  }
  for (let sign of [-1,1]){
    for(let j=1;j<=15;j++){
      const radius=j/15;
      for(let i=0;i<Math.ceil(64*radius);i++){
        const t=i*2*Math.PI/Math.ceil(64*radius);
        const y=.136+.209*radius*Math.sin(t),z=-.012+.121*radius*Math.cos(t)+y*.168;
        const x=sign*(.672-.121*y+.061*Math.exp(-sq((radius-.82)/.154))+.023*Math.cos(t*2)*radius);
        add(x,y,z,sign,.36*Math.sin(t),.54*Math.cos(t),0,1.06);
      }
    }
  }
  return points;
}
const model=makeModel();
function project(idx){
  const [,yaw,up]=views[idx];
  const c=Math.cos(yaw*rad),s=Math.sin(yaw*rad),v=Math.sin(up*rad),w=Math.cos(up*rad);
  const dots=[];
  for (const [x,y,z,nx,ny,nz,lip,shade] of model){
    const facing=(nx*s+nz*c)*w+ny*v;
    if(facing<-.018) continue;
    const X=x*c-z*s,Y=y*w-(x*s+z*c)*v,Z=(x*s+z*c)*w+y*v;
    const light=clamp(.28*(nx*c-nz*s)+.39*ny+.38*(1-facing)+.34);
    const strength=clamp(light*shade + (shade-1)*.27);
    dots.push([X,Y,Z,lip,strength]);
  }
  dots.sort((a,b)=>a[2]-b[2]);
  return dots;
}
const projections=[];
function renderFace(canvas,idx,mini=false){
  const size=mini?380:1024;
  canvas.width=canvas.height=size;
  const ctx=canvas.getContext('2d');
  const p=projections[idx]??(projections[idx]=project(idx));
  const scale=size*.458;
  ctx.setTransform(scale,0,0,scale,size*.502,size*(views[idx][2]?.536:.504));
  const palette=Array.from({length:20},(_,i)=>'rgba(20,53,139,'+(.20+i*.042)+')');
  const coral=Array.from({length:20},(_,i)=>'rgba(237,73,40,'+(.7+i*.015)+')');
  for (const [x,y,,lip,light] of p){
    ctx.fillStyle=(lip?coral:palette)[Math.floor(light*19)];
    ctx.beginPath();
    ctx.arc(x,y,lip?.009:(mini?.0052:.0034)+.0053*light,0,Math.PI*2);
    ctx.fill();
  }
}

// Page interactions
const byId=id=>document.getElementById(id);
const textNodes=[...document.querySelectorAll('[data-en]')];
const labels=[...document.querySelectorAll('[data-label]')];
textNodes.forEach(el=>el.dataset.cn=el.textContent);
labels.forEach(el=>el.dataset.cnLabel=el.getAttribute('aria-label'));
let english=(new URLSearchParams(location.search).get('lang') || navigator.language).toLowerCase().startsWith('en');
let current=2;
const local=(zh,en)=>english?en:zh;
const description=i=>{
  const [,angle,tilt]=views[i];
  return local('水平 '+angle+'° · 仰角 '+tilt+'°',angle+'° horizontal · '+tilt+'° up');
};
function showMainView(index,redraw=true){
  current=(index+views.length)%views.length;
  const [id,yaw,tilt]=views[current];
  byId('activeID').textContent=id;
  byId('activeYaw').textContent=yaw+'°';
  byId('activeTilt').textContent=tilt+'°';
  byId('activeView').textContent=local('机位示意','Illustration')+'  ·  '+id+'  /  '+(tilt?local('仰拍','Upward'):local('平视','Level'));
  byId('heroFace').setAttribute('aria-label',local('合成人脸示意，','Synthetic face, ')+description(current));
  if(redraw) renderFace(byId('heroFace'),current);
}
byId('prev').addEventListener('click',()=>showMainView(current-1));
byId('nextView').addEventListener('click',()=>showMainView(current+1));
const gallery=byId('gallery');
const pop=byId('comparison');
const cards=views.map(([id,yaw,tilt],i)=>{
  const el=document.createElement('button');
  el.className='frame';
  el.dataset.type=tilt?'up':'level';
  el.innerHTML='<span class="code">'+id+'</span><svg class="icon"><use href="#out"/></svg><canvas aria-hidden="true"></canvas><strong>'+yaw+'°</strong><span class="viewType"></span>';
  el.addEventListener('click',()=>compare(i===0?2:(i===6?2:0),i));
  gallery.appendChild(el);
  return el;
});
const filters=document.querySelectorAll('[data-filter]');
filters.forEach(filter=>filter.addEventListener('click',()=>{
  filters.forEach(f=>f.setAttribute('aria-pressed',String(filter===f)));
  const type=filter.dataset.filter;
  cards.forEach(el=>el.hidden=type!=='all'&&type!==el.dataset.type);
}));
const selects=['left','right'].map(side=>byId(side+'View'));
function updatePair(){
  ['left','right'].forEach((side,k)=>{
    const i=Number(selects[k].value);
    const display=byId(side+'Face');
    renderFace(display,i);
    byId(side+'Info').textContent=description(i);
    display.setAttribute('aria-label',views[i][0]+' · '+description(i));
    Array.from(selects[k].options).forEach((opt,j)=>opt.disabled=j===Number(selects[1-k].value));
  });
}
function compare(a,b){
  selects[0].value=String(a);
  selects[1].value=String(b);
  updatePair();
  pop.showModal();
}
selects.forEach(select=>select.addEventListener('change',updatePair));
byId('dismiss').addEventListener('click',()=>pop.close());
pop.addEventListener('click',e=>{
  const rect=pop.getBoundingClientRect();
  if(e.target===pop && (e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))pop.close();
});
document.querySelectorAll('[data-pair]').forEach(btn=>btn.addEventListener('click',()=>compare(...btn.dataset.pair.split(',').map(Number))));
function translate(){
  document.documentElement.lang=local('zh-CN','en');
  document.title='MultiView VSR · '+local('中文多视角唇语数据集','Chinese Multi-View Lipreading Dataset');
  textNodes.forEach(el=>el.textContent=local(el.dataset.cn,el.dataset.en));
  labels.forEach(el=>el.setAttribute('aria-label',local(el.dataset.cnLabel,el.dataset.label)));
  byId('readme').href='https://github.com/zhangjinrui1999/MultiView-VSR-Dataset/blob/main/'+local('README.zh-CN.md','README.md');
  selects.forEach(select=>{
    select.replaceChildren();
    views.forEach(([id],i)=>select.add(new Option(id+' · '+(views[i][2]?local('仰拍','Upward'):local('平视','Level')),String(i))));
  });
  cards.forEach((el,i)=>{
    el.setAttribute('aria-label',local('对比机位 ','Compare view ')+views[i][0]+', '+description(i));
    el.querySelector('.viewType').textContent=views[i][2]?local('仰拍 15°','15° up'):local('平视','Level');
  });
  showMainView(current,false);
}
byId('langBtn').addEventListener('click',()=>{
  english=!english;
  translate();
  if(location.protocol==='https:'||location.protocol==='http:'){
    const url=new URL(location.href);
    url.searchParams.set('lang',english?'en':'zh');
    history.replaceState(null,'',url);
  }
});
translate();
showMainView(current);
cards.forEach((el,i)=>renderFace(el.querySelector('canvas'),i,true));

// Each sample is a separate, constant-frame-rate excerpt.
(() => {
  const fps=25;
  const clips=[...document.querySelectorAll('.sampleClip video')];
  const speeds=[...document.querySelectorAll('.sampleSpeeds button')];
  speeds.forEach(button=>button.addEventListener('click',()=>{
    speeds.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    clips.forEach(video=>{
      video.defaultPlaybackRate=video.playbackRate=Number(button.dataset.rate);
    });
  }));
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden) clips.forEach(video=>video.pause());
  });
  clips.forEach(video=>{
    const card=video.closest('.sampleClip');
    const counter=card.querySelector('.sampleHead span');
    const name=card.querySelector('h3');
    function prepare(){
      const count=Math.round(video.duration*fps);
      if(!Number.isFinite(count)||count<2) return;
      card.append(byId('sampleControls').content.cloneNode(true));
      video.controls=false;
      const range=card.querySelector('input');
      const [back,toggle,next]=card.querySelectorAll('button');
      range.max=count;
      let frame=1,animation;
      function show(index){
        frame=Math.max(1,Math.min(count,index));
        range.value=frame;
        range.setAttribute('aria-valuetext',local('第 '+frame+' 帧，共 '+count+' 帧','Frame '+frame+' of '+count));
        counter.textContent=String(frame).padStart(2,'0')+' / '+count;
      }
      function label(element,action){
        element.title=action;
        element.setAttribute('aria-label',name.textContent+' · '+action);
      }
      function update(){
        card.classList.toggle('isPlaying',!video.paused);
        label(toggle,video.paused?local('播放','Play'):local('暂停','Pause'));
        label(back,local('上一帧','Previous frame'));
        label(next,local('下一帧','Next frame'));
        label(range,local('选择帧','Select frame'));
        show(frame);
      }
      function seek(index){
        video.pause();
        show(index);
        // Target the middle of the chosen frame to avoid a boundary rounding error.
        video.removeAttribute('poster');
        video.currentTime=(frame-0.5)/fps;
      }
      function tick(){
        const index=1+Math.floor(video.currentTime*fps);
        if(frame!==index) show(index);
        if(!video.paused) animation=requestAnimationFrame(tick);
      }
      function playPause(){
        if(!video.paused) video.pause();
        else video.play().catch(error=>{
          if(error.name!=='AbortError') video.controls=true;
        });
      }
      video.addEventListener('play',()=>{
        clips.forEach(other=>{if(other!==video) other.pause()});
        update();
        cancelAnimationFrame(animation);
        tick();
      });
      video.addEventListener('pause',()=>{
        cancelAnimationFrame(animation);
        if(!video.seeking) show(1+Math.floor(video.currentTime*fps));
        update();
      });
      video.addEventListener('click',playPause);
      toggle.addEventListener('click',playPause);
      back.addEventListener('click',()=>seek(frame===1?count:frame-1));
      next.addEventListener('click',()=>seek(frame===count?1:frame+1));
      range.addEventListener('input',()=>seek(Number(range.value)));
      byId('langBtn').addEventListener('click',update);
      update();
      if(!video.paused) tick();
    }
    if(video.readyState>=1) prepare();
    else video.addEventListener('loadedmetadata',prepare,{once:true});
  });
})();
