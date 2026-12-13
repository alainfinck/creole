import * as T from './three.module.min.js'
const $=id=>document.getElementById(id),stage=$('scene'),panel=$('info'),pop=$('pop'),modes=[...document.querySelectorAll('.modes button')]
const D=[
['Le toit en pente','L’eau coule sur les quatre pans de la toiture. Les bords dépassent des murs pour éloigner la pluie des fenêtres. Lors d’un cyclone, la solidité des fixations reste essentielle.',[0,4.52,1.3],.38,.49,0,13,'Hell-Bourg, La Réunion'],
['La varangue','Cette terrasse couverte crée de l’ombre devant les fenêtres. La famille peut y rester même pendant une averse. Aux Antilles, on parle aussi de galerie.',[-2.8,1.88,2.95],-.4,.17,0,1,'Maison Folio, La Réunion'],
['Les persiennes','Les lames inclinées filtrent le soleil et laissent passer la brise. Avec une ouverture sur le mur opposé, l’air peut traverser toute la pièce.',[4.13,2.16,-.58],1.22,.25,0,12,'Jalousies en Jamaïque'],
['Le plancher surélevé','Les appuis en pierre séparent le plancher du sol humide. L’air circule dessous et facilite le séchage. La photo montre une autre solution sur de hauts pilotis.',[2.62,.39,3.04],.32,.08,0,11,'Maison sur pilotis aux Caraïbes'],
['Les lambrequins','Ces motifs découpés décorent le bord du toit. Regarde leur silhouette sur la photo. C’est le débord de la toiture qui protège la façade du soleil et de la pluie.',[2.25,3.26,3.48],.12,.13,0,8,'Maison Folio, La Réunion'],
['L’ossature en bois','Les poteaux et les poutres portent la toiture. À Mayotte, certaines cases traditionnelles ont une ossature en bois ou en bambou. Un treillis sert de support au torchis, un mélange de terre et de fibres végétales.',[-2,3.38,-1.7],-.67,.82,1,10,'Construction d’un banga à Mayotte']]
const descriptions=[['Explore la maison','Fais pivoter la maquette avec le doigt ou la souris. Choisis un numéro pour voir le détail de près et le comparer à une photo.'],['Sous le toit','Observe les poutres, les cloisons et les portes. Où placer les fenêtres pour créer un courant d’air ?'],['La brise traverse la maison','Les trajectoires bleues indiquent le sens du vent. La brise entre par les fenêtres et ressort de l’autre côté. Elle aide la sueur à s’évaporer.'],['À l’abri de la pluie','Suis les gouttes sur le toit. Elles descendent la pente et tombent au-delà de la varangue. Les murs restent mieux protégés.']]
const sources=["https://www.undiscovered.nl/reunion/hell-bourg", "https://www.tripadvisor.fr/Attraction_Review-g1649999-d3349637-Reviews-Maison_Folio-Hell_Bourg_Salazie_Arrondissement_of_Saint_Benoit.html", "https://www.moonjamaica.com/listing/norse-hill", "https://www.hag473.com/projects/", "https://www.tripadvisor.de/Attraction_Review-g1649999-d3349637-Reviews-Maison_Folio-Hell_Bourg_Salazie_Arrondissement_of_Saint_Benoit.html", "https://blog-trotters.over-blog.com/article-17892516.html"]
let mode=0,selected=-1,dirty=true,renderer
const scene=new T.Scene(),camera=new T.OrthographicCamera(-8,8,6,-6,.1,100),roof=new T.Group(),house=new T.Group(),garden=new T.Group()
scene.add(roof,house,garden)
try{renderer=new T.WebGLRenderer({antialias:true,alpha:true});stage.prepend(renderer.domElement);renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false}catch{$('fallback').hidden=false;document.querySelector('.modes').hidden=true;document.querySelector('.tools').style.display='none'}
scene.add(new T.HemisphereLight(0xfff9ea,0xe6cfb0,1.9))
const sun=new T.DirectionalLight(0xfff0cc,2.3);sun.position.set(-6,13,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,bottom:-10,top:10});sun.shadow.normalBias=.018;scene.add(sun)
let seed=13;const rand=()=>((seed=seed*16807%2147483647)/2147483647),V=(...v)=>new T.Vector3(...v),white=0xfff5dc,wall=0xffcf77,green=0x147368,wood=0x965130,red=0xc7492e,deep=0x143a3b,pi=Math.PI
const mats=new Map(),cube=new T.BoxGeometry(),ball=new T.DodecahedronGeometry(1),cyl=new T.CylinderGeometry(1,1,1,9)
function mesh(g,c,x,y,z,w,h,d,parent=house){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.88,flatShading:true,side:T.DoubleSide}));let o=new T.Mesh(g,mats.get(c));o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
const B=(...a)=>mesh(cube,...a),O=(...a)=>mesh(ball,...a)
function rod(a,b,r,c,p=house){let u=V(...a),v=V(...b),m=u.clone().lerp(v,.5),o=mesh(cyl,c,...m.toArray(),r,u.distanceTo(v),r,p);o.quaternion.setFromUnitVectors(V(0,1,0),v.sub(u).normalize());return o}
function face(a,b,c,col,p=roof){let geo=new T.BufferGeometry().setFromPoints([a,b,c].map(q=>V(...q)));geo.computeVertexNormals();mesh(geo,col,0,0,0,1,1,1,p)}
// A chamfered garden plinth
for(let j=0;j<2;j++){let s=new T.Shape();s.moveTo(-5,-5);for(let pt of [[5,-5],[6,-4],[6,4],[5,5],[-5,5],[-6,4],[-6,-4]])s.lineTo(...pt);let g=new T.ExtrudeGeometry(s,{depth:j?.12:.49,bevelEnabled:false});mesh(g,j?0x96bf67:0xae8056,0,j?-.12:-.61,0,1,1,1,garden).rotation.x=-pi/2}
for(let x of [-3.88,-2.62,-1.31,0,1.31,2.62,3.88])for(let z of [-2.4,0,2.92]){B(0x756b56,x,.31,z,.41,.62,.43);B(0xe4c89e,x,.58,z,.5,.1,.51)}
B(wood,0,.68,.26,8.2,.18,5.83)
for(let z=0;z<25;z++)B(z%2?0xc58550:0xd2915e,0,.8,-2.54+z*.232,8.2,.08,.223)
for(let j=0;j<4;j++)B(0xe5ca9f,0,.1+j*.2,4.12-j*.29,1.95,.2,.34)
function facade(x,z,rot,side=false){
 let p=new T.Group();p.position.set(x,0,z);p.rotation.y=rot;house.add(p)
 let width=side?4:8, centers=side?[0]:[-2.52,0,2.52]
 for(let j=0;j<17;j++){let y=.91+j*.153,from=-width/2
 for(let mid of centers){let door=!side&&mid===0,half=door?.72:.69
 if(y>3.04||(!door&&y<1.46))continue
 B(wall,(from+mid-half)/2,y,0,mid-half-from,.15,.13,p);from=mid+half}
 B(wall,(from+width/2)/2,y,0,width/2-from,.15,.13,p)}
 for(let mid of centers){let door=!side&&mid===0
 for(let dir of [-1,1]){B(white,mid+dir*.74,door?1.95:2.26,.08,.11,door?2.24:1.6,.15,p)
 let u=mid+dir*1.07;B(green,u,door?1.93:2.26,.16,.56,door?2.13:1.43,.08,p)
 for(let j=0;j<(door?16:10);j++)B(0x36998a,u,(door?1:1.68)+j*.128,.22,.46,.085,.05,p).rotation.x=.34}
 B(white,mid,3.07,.08,1.69,.13,.2,p)
 if(!door){B(white,mid,1.48,.09,1.67,.13,.26,p);for(let j=0;j<6;j++)B(green,mid,1.62+j*.222,.01,1.39,.077,.15,p).rotation.x=.42}
 }}
facade(0,1.4,0);facade(0,-2.6,pi);facade(4,-.6,pi/2,true);facade(-4,-.6,-pi/2,true)
for(let x of [-4,-1.26,1.26,4]){for(let z of [-2.6,1.4,3]){B(white,x,2.15,z,.15,2.68,.15);B(green,x,1,z,.23,.34,.23)}
 B(wood,x,3.46,.2,.14,.15,5.74);for(let d of [-1,1])if(Math.abs(x+d*.48)<4.2)rod([x,2.8,3],[x+d*.49,3.39,3],.062,white)}
for(let z of [-2.6,1.4,3])B(white,0,3.4,z,8.26,.18,.19)
for(let d of [-1,1]){
 B(0xfde5aa,1.27*d,1.37,-.6,.1,1.04,4)
 for(let y of [1.01,1.65])B(white,2.62*d,y,3,2.74,.095,.12)
 for(let j=0;j<12;j++)B(white,(1.42+j*.22)*d,1.33,3,.064,.63,.064)
 B(wood,2.55*d,1.08,-1.42,1.58,.42,1.94);B(0xe8ecdb,2.55*d,1.37,-1.42,1.61,.21,1.98);B(0x49b8b2,2.55*d,1.5,-1,1.62,.08,1.12)
 B(white,2.55*d,1.55,-2.05,1.1,.15,.43)
}
// Hipped corrugated roof with ridge and scalloped trim
for(let d of [-1,1]){
 let a=[-4.56,3.55,d*3.48],b=[4.56,3.55,d*3.48],c=[1.08,5.25,0],e=[-1.08,5.25,0]
 face(a,b,c,red);face(a,c,e,red);face([d*4.56,3.55,-3.48],[d*4.56,3.55,3.48],[d*1.08,5.25,0],0xaf3924)
 for(let j=-27;j<=27;j++){let x=j*.165,t=Math.min(3.48,4.56-Math.abs(x));rod([x,3.55,d*3.48],[x,3.55+t*1.7/3.48,d*(3.48-t)],.019,0xe56545,roof)}
 for(let j=-20;j<=20;j++){let z=j*.165,t=3.48-Math.abs(z);rod([d*4.56,3.55,z],[d*(4.56-t),3.55+t*1.7/3.48,z],.019,0xdb563a,roof)}
 for(let k of [-1,1])rod([d*4.56,3.57,k*3.48],[d*1.08,5.29,0],.065,0xe97a50,roof)
 B(white,0,3.48,d*3.48,9.15,.17,.1,roof);B(white,d*4.56,3.48,0,.1,.17,7,roof)
 for(let j=-18;j<=18;j++)B(white,j*.243,3.36,d*3.48,.17,.17,.07,roof).rotation.z=pi/4
 for(let j=-14;j<=14;j++)B(white,d*4.56,3.36,j*.239,.07,.17,.17,roof).rotation.x=pi/4
}
rod([-1.11,5.27,0],[1.11,5.27,0],.08,0xe5794a,roof)
function palm(x,z,h){let prev=[x,0,z];for(let j=1;j<=9;j++){let next=[x+.45*Math.sin(j*.3),h*j/9,z];rod(prev,next,.15-j*.006,j%2?0x92633d:0x805031,garden);prev=next}
for(let j=0;j<12;j++){let angle=j*2.4,rad=1.6+rand()*.65,k=.45+rand()*.8;let point=(t,w)=>[prev[0]+Math.cos(angle)*rad*t+w*Math.sin(angle),h+Math.sin(pi*t)*k-.56*t,z+Math.sin(angle)*rad*t-w*Math.cos(angle)]
for(let f=0;f<6;f++){let t=f/6,u=t+1/6;for(let d of [-1,1])face(point(t,0),point(u,0),point(t+.04,d*.39*Math.sin(pi*u*.92)),d===1?0x30844e:0x5da744,garden);for(let d of [-1,1])face(point(u,0),point(t+.04,d*.39*Math.sin(pi*u*.92)),point(u+.04,d*.39*Math.sin(pi*(u+1/6)*.92)),d===1?0x30844e:0x5da744,garden)}}
}
palm(-5.1,1.45,5.2);palm(5,-3.4,4.7)
for(let j=0;j<46;j++){let x=(j%2?1:-1)*(1.55+rand()*3.88),z=3.43+rand()*.86;if(j>29){x=Math.sign(x)*5.13;z=rand()*6-3}
let h=.25+rand()*.49;O([0x428954,0x297558,0x589538][j%3],x,h*.46,z,h*.76,h,h*.73,garden)
for(let k=0;k<3;k++)O(j%2?0xfc7042:0xffca51,x+rand()*.4-.2,h*1.25,z+rand()*.35,.086,.093,.083,garden)}
const air=new T.Group(),rain=new T.Group();scene.add(air,rain)
for(let i=0;i<36;i++){let p=mesh(cyl,0x24b6ff,0,2,0,.048,.49,.048,air);p.rotation.x=pi/2;if(i%3===0){let arrow=mesh(new T.ConeGeometry(.15,.35,10),0x0080d9,0,.29,0,1,1,1,p);arrow.scale.set(21,2,21)}}
for(let i=0;i<240;i++)mesh(cyl,0x3394db,rand()*12-6,rand()*9,rand()*10-5,.015,.24,.015,rain)
let goal=[.54,.46,1,0,2,0],now=goal.slice(),W,H,hover=null
const pins=D.map((a,j)=>{let b=document.createElement('button');b.className='pin';b.setAttribute('aria-label',a[0]);b.textContent=j+1;b.onclick=()=>choose(j);stage.append(b);return b})
function setMode(m){
 mode=m;roof.visible=m===0||m===3;air.visible=m===2;rain.visible=m===3
 modes.forEach((b,j)=>b.classList.toggle('on',j===m));if(renderer)renderer.shadowMap.needsUpdate=true
 dirty=true
}
function home(m=0){
 selected=-1;setMode(m);goal=[m===2?.77:.54,m===1||m===2?.93:.46,1,0,m===1?1.35:2,0]
 panel.innerHTML='<small>Technologie · 5ᵉ</small><h1>'+descriptions[m][0]+'</h1><p>'+descriptions[m][1]+'</p><div id="list">'+D.map((a,j)=>'<button><span>0'+(j+1)+'</span>'+a[0]+'</button>').join('')+'</div><p style="font-size:14px">Maquette inspirée de La Réunion. Les maisons varient selon les îles.</p>'
 ;[...$('list').children].forEach((b,j)=>b.onclick=()=>choose(j))
 if(!renderer){panel.querySelector('p').textContent='La 3D nécessite WebGL 2. Explore les six détails en photos.';$('fallback').src='photo1.webp'}
 panel.scrollTop=0
}
function choose(j){
 selected=j;let [title,msg,pos,a,b,m,page,caption]=D[j];setMode(m);goal=[a,b,j===5?1.55:2.08,...pos]
 if(!renderer)$('fallback').src='photo'+j+'.webp'
 panel.innerHTML='<div class="row"><button id="back">← Tous les détails</button><small>0'+(j+1)+' / 06</small></div><h1>'+title+'</h1><p>'+msg+'</p><button id="photo"><img alt="'+caption+'" src="photo'+j+'.webp"><span>⤢ Agrandir</span></button><a id="credit" target="_blank" rel="noopener" href="'+sources[j]+'">'+caption+' ↗</a><div class="row"><a href="diaporama.html?v=2#'+page+'">Diapo '+page+' ↗</a><button id="next">Détail suivant →</button></div>'
 $('back').onclick=()=>home();$('next').onclick=()=>choose((j+1)%6);$('photo').onclick=()=>show('photo'+j+'.webp',caption,false);panel.scrollTop=0
 if(document.fullscreenElement)document.exitFullscreen()
 if(innerWidth<=850)window.scrollTo({top:0,behavior:'smooth'})
}
function show(src,alt,qr){let im=pop.querySelector('img');im.src=src;im.alt=alt;$('copy').hidden=!qr;$('copy').textContent='Copier le lien';pop.showModal()}
$('share').onclick=()=>show('qr.png','Lien vers la visite',true)
$('copy').onclick=async()=>{let u=new URL('./?visite=3d2',location.href).href;try{await navigator.clipboard.writeText(u);$('copy').textContent='Lien copié'}catch{prompt('Adresse du site',u)}}
modes.forEach((b,j)=>b.onclick=()=>home(j))
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():stage.requestFullscreen?stage.requestFullscreen():stage.classList.toggle('expanded')
$('reset').onclick=()=>home()
function zoom(f){goal[2]=Math.min(3.9,Math.max(.7,goal[2]*f));dirty=true}
$('plus').onclick=()=>zoom(1.25);$('minus').onclick=()=>zoom(.8)
function resize(){W=stage.clientWidth;H=stage.clientHeight;renderer.setSize(W,H);dirty=true}
home()
if(renderer){
 new ResizeObserver(resize).observe(stage);resize()
 let origin=null;const can=renderer.domElement,pts=new Map(),dist=()=>{let [a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
 can.onpointerdown=e=>{can.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);origin=pts.size===1?[e.clientX,e.clientY]:null}
 can.onpointermove=e=>{let old=pts.get(e.pointerId);if(!old)return;let d=pts.size===2?dist():0;pts.set(e.pointerId,e);if(d)zoom(dist()/d);else{goal[0]-=(e.x-old.x)*.009;goal[1]=Math.max(.04,Math.min(1.48,goal[1]+(e.y-old.y)*.007))}dirty=true}
 can.onlostpointercapture=can.onpointercancel=e=>pts.delete(e.pointerId)
 can.onpointerup=e=>{
 pts.delete(e.pointerId)
 if(!origin||Math.hypot(e.clientX-origin[0],e.clientY-origin[1])>5)return
 const bounds=can.getBoundingClientRect(),pick=new T.Raycaster()
 pick.setFromCamera({x:2*(e.clientX-bounds.left)/W-1,y:1-2*(e.clientY-bounds.top)/H},camera)
 const hit=pick.intersectObjects(roof.visible?[house,roof]:[house],true)[0]
 if(!hit)return
 const {x,y,z}=hit.point
 choose(hit.object.parent===roof?(y<3.51?4:0):y<.85?3:y>3.32?5:z>1.8?1:2)
 }
 can.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0014))},{passive:false})
 window.addEventListener('keydown',e=>{if(pop.open)return;if(e.key==='Escape'){stage.classList.remove('expanded');home()}if(e.key==='ArrowRight'||e.key==='ArrowLeft'){goal[0]+=e.key==='ArrowRight'?.2:-.2;dirty=true}if(e.key==='+')zoom(1.2);if(e.key==='-')zoom(.83)})
 const ray=new T.Raycaster()
 function frame(time){
 requestAnimationFrame(frame)
 if(!dirty&&mode<2)return
 dirty=false
 for(let j=0;j<6;j++){let delta=goal[j]-now[j];if(Math.abs(delta)>.0005){dirty=true;now[j]+=delta*.14}else now[j]=goal[j]}
 let [a,b,z,x,y,v]=now,t=V(x,y,v),dir=V(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b))
 camera.position.copy(t).addScaledVector(dir,32);camera.lookAt(t)
 let scale=Math.min(W/16.1,H/(H<460?14.6:12.3))*z
 camera.left=-(camera.right=W/2/scale);camera.bottom=-(camera.top=H/2/scale);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 garden.visible=selected<0
 if(mode===2)air.children.forEach((o,j)=>{let u=(time*.003+j%12*.88)%10.56;o.position.set((Math.floor(j/12)-1)*2.52,2.1+.08*Math.sin(u),u-5)})
 if(mode===3)rain.children.forEach((o,j)=>{let y=9-(time*.006+j*.63)%9;o.visible=y>0&&(Math.abs(o.position.x)>4.56||Math.abs(o.position.z)>3.49||y>5.3-Math.max(Math.abs(o.position.x)-1.08,Math.abs(o.position.z))*.488);o.position.y=y})
 const taken=[]
 pins.forEach((p,j)=>{p.hidden=true;p.classList.toggle('active',selected===j)
 if(selected>=0||mode>=2||(!mode&&j===5)||(mode===1&&[0,4].includes(j)))return
 let pt=V(...D[j][2]),proj=pt.clone().project(camera),left=(proj.x+1)*W/2,top=(1-proj.y)*H/2
 if(left<17||left>W-17||top<60||top>H-62||taken.some(([l,h])=>Math.hypot(l-left,h-top)<35))return
 ray.set(pt.clone().addScaledVector(dir,16),dir.clone().negate());ray.far=15.48
 if(ray.intersectObjects(roof.visible?[house,roof]:[house],true).length)return
 taken.push([left,top]);p.style.left=left+'px';p.style.top=top+'px';p.hidden=false})
 renderer.render(scene,camera)
 }
 requestAnimationFrame(frame)
}
