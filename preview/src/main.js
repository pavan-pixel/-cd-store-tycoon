import * as THREE from 'three';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';
import { buildHyderabadCity } from './city.js';
const $=s=>document.querySelector(s),canvas=$('#world');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9ba9a8);scene.fog=new THREE.Fog(0x9ba9a8,35,110);
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,180);
let renderer;try{renderer=new THREE.WebGLRenderer({canvas,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping}catch(e){$('#error').classList.remove('hidden');throw e}
scene.add(new THREE.HemisphereLight(0xdce9f0,0x45504b,2));const sun=new THREE.DirectionalLight(0xffe2b5,3);sun.position.set(-14,24,12);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const M=(c,r=.8,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
function cube(parent,w,h,d,x,y,z,material){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
const city=buildHyderabadCity(THREE,scene,M,cube),{shop,door}=city;
function fallbackHuman(){const g=new THREE.Group(),skin=M(0x9a6b50),shirt=M(0x252d36),pants=M(0x20242b),arms=[],legs=[];cube(g,.5,1,.3,0,1,0,shirt);const head=new THREE.Mesh(new THREE.SphereGeometry(.2,20,16),skin);head.position.y=1.72;g.add(head);for(const side of [-1,1]){const a=new THREE.Group();a.position.set(side*.29,1.28,0);g.add(a);cube(a,.14,.58,.14,0,-.25,0,shirt);arms.push(a);const l=new THREE.Group();l.position.set(side*.13,.65,0);g.add(l);cube(l,.19,.65,.22,0,-.28,0,pants);legs.push(l)}return{g,arms,legs,mixer:null,model:false}}
const player=fallbackHuman();scene.add(player.g);
const characterLoader=new GLTFLoader();let playerWalkAction=null,locomotionActive=false,walkFadeOut=0,idleRig=[],idleClock=0;
characterLoader.load('https://d2ol7oe51mr4n9.cloudfront.net/user_3FMnQPp3xO94lv3N4wZNqcEpPD3/53284197-fc67-4111-a710-37dfc51d20e5.glb',gltf=>{
 const model=gltf.scene;model.updateMatrixWorld(true);
 const bounds=new THREE.Box3().setFromObject(model),height=bounds.max.y-bounds.min.y;
 const scale=height>0?1.78/height:1;model.scale.setScalar(scale);model.position.y=-bounds.min.y*scale;
 player.g.clear();player.g.add(model);player.arms=[];player.legs=[];player.model=true;
 // The rig faces local +Z; keep its forward axis aligned with world movement.
 if(gltf.animations.length){player.mixer=new THREE.AnimationMixer(model);const clip=gltf.animations.find(a=>/walk/i.test(a.name))||gltf.animations[0];playerWalkAction=player.mixer.clipAction(clip);}
 model.traverse(node=>{if(!node.isBone)return;const n=node.name.toLowerCase();let kind=null;if(/spine|chest|upperchest/.test(n))kind='chest';else if(/neck|head/.test(n))kind='head';else if(/leftarm|rightarm/.test(n))kind='upperArm';else if(/leftforearm|rightforearm/.test(n))kind='forearm';else if(/leftshoulder|rightshoulder|clavicle/.test(n))kind='shoulder';if(kind)idleRig.push({bone:node,rest:node.quaternion.clone(),kind,side:/left/.test(n)?1:/right/.test(n)?-1:0});});
 console.info('Hosted protagonist loaded',gltf.animations.map(a=>a.name));
},undefined,error=>console.error('Hosted protagonist failed to load.',error));
player.g.position.set(0,0,25);let yaw=0,pitch=.12,playing=false,paused=false,cutscene=false,mission=0,doorOpened=false,doorOpenTarget=0,verticalVelocity=0;const target=new THREE.Vector3(),desired=new THREE.Vector3();
function cameraFollow(dt){target.set(player.g.position.x,1.25,player.g.position.z);desired.set(target.x+Math.sin(yaw)*5,target.y+2.1+pitch*2,target.z+Math.cos(yaw)*5);camera.position.lerp(desired,1-Math.exp(-6*dt));camera.lookAt(target)}
const keys={};addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='e')interact()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
let joy={x:0,y:0},active=false;const base=$('#base'),stick=$('#stick');base.addEventListener('pointerdown',e=>{active=true;base.setPointerCapture(e.pointerId);moveStick(e)});base.addEventListener('pointermove',e=>{if(active)moveStick(e)});function moveStick(e){const r=base.getBoundingClientRect();let x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,l=Math.hypot(x,y),m=34;if(l>m){x=x/l*m;y=y/l*m}joy.x=x/m;joy.y=y/m;stick.style.transform='translate('+x+'px,'+y+'px)'}function endStick(){active=false;joy.x=joy.y=0;stick.style.transform='translate(0,0)'}base.addEventListener('pointerup',endStick);base.addEventListener('pointercancel',endStick);
let look=false,lx=0,ly=0;canvas.addEventListener('pointerdown',e=>{if(!playing||cutscene||e.clientX<innerWidth*.38)return;look=true;lx=e.clientX;ly=e.clientY;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(look){yaw-=(e.clientX-lx)*.006;pitch=THREE.MathUtils.clamp(pitch+(e.clientY-ly)*.004,-.05,.55);lx=e.clientX;ly=e.clientY}});canvas.addEventListener('pointerup',()=>look=false);canvas.addEventListener('pointercancel',()=>look=false);
function show(id){$(id).classList.remove('hidden')}function hide(id){$(id).classList.add('hidden')}
function setTask(title,sub){$('#mission b').textContent=title;$('#mission span').textContent=sub}
let scoreContext=null,scoreNodes=[];
function startOriginalScore(){
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!scoreContext)scoreContext=new AC();if(scoreContext.state==='suspended')scoreContext.resume();
  scoreNodes.forEach(n=>{try{n.stop?.()}catch(e){}});scoreNodes=[];
  const ctx=scoreContext,master=ctx.createGain();master.gain.setValueAtTime(.0001,ctx.currentTime);master.gain.exponentialRampToValueAtTime(.17,ctx.currentTime+2.5);master.connect(ctx.destination);scoreNodes.push(master);
  const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=850;filter.connect(master);
  [110,164.81,220,261.63].forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.value=freq;gain.gain.value=[.22,.12,.09,.06][i];osc.connect(gain);gain.connect(filter);osc.start();scoreNodes.push(osc)});
  const pulse=ctx.createOscillator(),pulseGain=ctx.createGain();pulse.type='triangle';pulse.frequency.value=55;pulseGain.gain.value=.035;pulse.connect(pulseGain);pulseGain.connect(master);pulse.start();scoreNodes.push(pulse);
  // Soft, original two-note motif. No external track or copyrighted recording.
  const motif=[220,261.63,196,164.81,220,293.66,261.63,196];let step=0;
  const playNote=()=>{if(!cutscene||!scoreContext)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=motif[step++%motif.length];g.gain.setValueAtTime(.0001,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.11,ctx.currentTime+.3);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+2.1);o.connect(g);g.connect(master);o.start();o.stop(ctx.currentTime+2.2);scoreNodes.push(o);setTimeout(playNote,1800)};playNote();
 }catch(e){console.warn('Intro score unavailable',e)}
}
function fadeScore(){if(scoreContext&&scoreNodes[0]){const g=scoreNodes[0].gain;g.cancelScheduledValues(scoreContext.currentTime);g.setTargetAtTime(.0001,scoreContext.currentTime,.7)}}
function startOpening(){
 hide('#storyScreen');show('#hud');show('#mission');hide('#touch');playing=true;cutscene=true;mission=0;paused=false;startOriginalScore();
 player.g.position.set(0,.13,31);player.g.rotation.y=Math.PI;
 const shots=[
  {speaker:'NARRATOR',line:'Hyderabad. 7:18 AM. The city is waking up. Somewhere on this street, a second chance is waiting.',pos:[-5,13,49],look:[0,2,11],duration:5200,hold:900},
  {speaker:'PAVAN',line:'I thought I would have more time. Uncle… I hope I can do this.',pos:[3.8,2.9,34],look:[0,1.5,27],duration:4800,walk:true,hold:900},
  {speaker:'NARRATOR',line:'THE RECORD ROOM. Once the heart of this neighbourhood. The sign is still here. The people are gone.',pos:[-9,5.4,17],look:[0,2.8,9],duration:5200,hold:1100},
  {speaker:'UNCLE RAVI · VOICE MESSAGE',line:'Pavan, the keys are under the counter. There is five thousand rupees in the drawer. I know it is not much. But this shop… it deserves another chance.',pos:[2.8,2.7,13],look:[0,1.6,9],duration:6200,hold:1200},
  {speaker:'PAVAN',line:'I will bring it back, uncle. One customer at a time.',pos:[-3,2.4,10],look:[0,1.5,8],duration:4600,hold:900}
 ];
 let index=0,shotStart=0,from=new THREE.Vector3(),to=new THREE.Vector3(),lookFrom=new THREE.Vector3(),lookTo=new THREE.Vector3(),moving=false,advancing=false;
 const panel=$('#cinematic'),speaker=$('#speaker'),line=$('#line'),next=$('#nextLine');
 function enterShot(){const s=shots[index];speaker.textContent=s.speaker;line.textContent=s.line;next.textContent=index===shots.length-1?'START PLAYING　→':'CONTINUE　→';from.copy(camera.position);to.set(...s.pos);lookFrom.copy(target);lookTo.set(...s.look);shotStart=performance.now();moving=!!s.walk;advancing=false;panel.classList.remove('shot-change');void panel.offsetWidth;panel.classList.add('shot-change');}
 function advance(){if(advancing||!cutscene)return;advancing=true;if(index<shots.length-1){index++;enterShot()}else{panel.classList.add('hidden');cutscene=false;fadeScore();show('#touch');mission=1;player.g.position.set(0,.13,25);player.g.rotation.y=Math.PI;yaw=0;camera.position.set(0,3.4,18);setTask('Walk to the CD store entrance','Move with the joystick. Get close to the front door.');}}
 next.onclick=advance;$('#skipIntro').onclick=()=>{if(!cutscene)return;index=shots.length-1;advance()};
 panel.classList.remove('hidden');index=0;enterShot();
 function cinematicFrame(now){if(!cutscene)return;const s=shots[index],elapsed=now-shotStart,t=Math.min(elapsed/s.duration,1),e=t*t*(3-2*t);camera.position.lerpVectors(from,to,e);const focus=lookFrom.clone().lerp(lookTo,e);camera.lookAt(focus);if(moving){if(playerWalkAction&&!locomotionActive){playerWalkAction.reset().fadeIn(.18).play();locomotionActive=true;walkFadeOut=0;}player.g.position.z=31-6*e;player.g.position.x=Math.sin(e*Math.PI)*.7;player.g.rotation.y=Math.PI;const swing=Math.sin(now*.009)*.22;if(player.legs.length){player.legs[0].rotation.x=swing;player.legs[1].rotation.x=-swing;player.arms[0].rotation.x=-swing*.6;player.arms[1].rotation.x=swing*.6;}}
  requestAnimationFrame(cinematicFrame)}
 cinematicFrame(performance.now());
}
function interact(){if(!playing||paused||cutscene)return;const doorWorld=new THREE.Vector3(-1.2,0,9.15);const distance=player.g.position.distanceTo(doorWorld);if(mission===1){if(distance>4.2){setTask('Walk to the CD store entrance','You need to get closer to the front door.');return}if(!doorOpened){doorOpened=true;doorOpenTarget=-Math.PI*.48;mission=2;setTask('Enter the store','The door is open. Walk inside.');return}}if(mission===2){if(player.g.position.z>5){setTask('Enter the store','Walk through the entrance.');return}mission=3;setTask('Explore your new store','Look around. Your story starts here.');return}if(mission===3)setTask('Explore your new store','The shelves are waiting to be filled.')}
$('#newGame').onclick=()=>{hide('#titleScreen');show('#storyScreen')};$('#begin').onclick=startOpening;$('#interact').onclick=interact;$('#pause').onclick=()=>{paused=true;show('#pauseScreen')};$('#resume').onclick=()=>{paused=false;hide('#pauseScreen')};$('#restart').onclick=()=>location.reload();
const clock=new THREE.Clock();function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.04);if(player.mixer)player.mixer.update(dt);if(walkFadeOut>0){walkFadeOut-=dt;if(walkFadeOut<=0&&playerWalkAction)playerWalkAction.stop()}if(playing&&!paused&&!cutscene){const sx=joy.x+(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),sy=joy.y+(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0),forward=-sy;let dx=Math.cos(yaw)*sx-Math.sin(yaw)*forward,dz=-Math.sin(yaw)*sx-Math.cos(yaw)*forward,len=Math.hypot(dx,dz);if(len>.08){dx/=Math.max(1,len);dz/=Math.max(1,len);player.g.position.x+=dx*4*dt;player.g.position.z+=dz*4*dt;player.g.rotation.y=Math.atan2(dx,dz);const swing=Math.sin(performance.now()*.012)*.5;if(player.legs.length){player.legs[0].rotation.x=swing;player.legs[1].rotation.x=-swing;player.arms[0].rotation.x=-swing*.7;player.arms[1].rotation.x=swing*.7}if(playerWalkAction){playerWalkAction.timeScale=1;if(!locomotionActive){playerWalkAction.reset().fadeIn(.16).play();locomotionActive=true;walkFadeOut=0}}}else{player.legs.forEach(l=>l.rotation.x*=.85);player.arms.forEach(a=>a.rotation.x*=.85);if(playerWalkAction&&locomotionActive){playerWalkAction.fadeOut(.22);locomotionActive=false;walkFadeOut=.23}}player.g.position.x=THREE.MathUtils.clamp(player.g.position.x,-88,88);player.g.position.z=THREE.MathUtils.clamp(player.g.position.z,-58,44);const floorY=player.g.position.z>14.5&&player.g.position.z<31.5?.13:player.g.position.z<14.5?.03:.03;verticalVelocity-=18*dt;player.g.position.y+=verticalVelocity*dt;if(player.g.position.y<floorY){player.g.position.y=floorY;verticalVelocity=0}}if(!locomotionActive&&player.model){idleClock+=dt;const breath=Math.sin(idleClock*2.15),sway=Math.sin(idleClock*1.05);for(const item of idleRig){if(item.kind==='chest')item.bone.quaternion.copy(item.rest).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(breath*.012,0,sway*.008)));else if(item.kind==='head')item.bone.quaternion.copy(item.rest).multiply(new THREE.Quaternion().setFromEuler(Math.sin(idleClock*1.3)*.012,Math.sin(idleClock*.7)*.018,0));else item.bone.quaternion.copy(item.rest).multiply(new THREE.Quaternion().setFromEuler(0,0,sway*.012));}}if(door)door.rotation.y=THREE.MathUtils.damp(door.rotation.y,doorOpenTarget,5,dt);if(!cutscene)cameraFollow(dt);renderer.render(scene,camera)}
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5))}addEventListener('resize',resize);loop();
