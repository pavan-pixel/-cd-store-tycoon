export function buildHyderabadCity(T,scene,M,cube){
 const m={road:M(0x272d31,.95),side:M(0x938d80,.95),curb:M(0xbab19e),glass:new T.MeshStandardMaterial({color:0x78969b,roughness:.2,metalness:.25}),metal:M(0x343b3e,.4,.6),gold:M(0xc89b56,.45,.3),wood:M(0x65462f),dark:M(0x202a30)};
 const ground=new T.Mesh(new T.PlaneGeometry(240,220),M(0x686d5f));ground.rotation.x=-Math.PI/2;ground.position.set(0,-.12,8);ground.receiveShadow=true;scene.add(ground);
 cube(scene,190,.12,13,0,-.03,23,m.road);for(const z of [17.1,28.9])cube(scene,190,.025,.12,0,.05,z,M(0xd4c69c));for(let x=-88;x<90;x+=13)cube(scene,5,.025,.18,x,.05,23,M(0xd4c69c));
 for(const z of [15.8,30.2]){cube(scene,190,.22,2.5,0,.02,z,m.side);cube(scene,190,.22,.2,0,.12,z+(z<20?-1.25:1.25),m.curb)}
 cube(scene,190,.08,7,0,-.04,-17,M(0x353a3b));
 function building(x,z,w,h,d,color,n){const g=new T.Group();g.position.set(x,0,z);scene.add(g);cube(g,w,h,d,0,h/2,0,M(color,.92));cube(g,w+.2,.22,d+.2,0,h+.08,0,m.dark);
  const floors=Math.max(1,Math.floor((h-1)/2.6));for(let f=0;f<floors;f++){for(let c=0;c<Math.floor(w/2.1);c++){let xx=-w/2+1.1+c*2.1,yy=1.35+f*2.55;cube(g,.92,1.2,.08,xx,yy,d/2+.05,m.glass);cube(g,1.08,.1,.15,xx,yy-.65,d/2+.12,m.dark);if((c+f+n)%3===0){cube(g,1.25,.08,.65,xx,yy-.7,d/2+.4,m.metal);cube(g,1.25,.08,.08,xx,yy-.34,d/2+.75,m.metal)}}}
  cube(g,w*.72,1.65,.12,0,.85,d/2+.08,m.dark);cube(g,w*.76,.5,.18,0,2,d/2+.15,n%2?m.gold:M(0x607b80));for(let k=0;k<2;k++)cube(g,.7,.45,.5,-w*.3+k*.65,h*.62,d/2+.35,m.metal);
 }
 const colors=[0xb7a58d,0x899995,0xc2b59c,0x987e6b,0x87989a,0xc3ad91];for(let i=0;i<9;i++){let x=-64+i*16;building(x,-10,12,8+(i%3)*1.6,9,colors[i%6],i);building(x,38,12,7+(i%2)*2,8,colors[(i+2)%6],i+2)}
 const shop=new T.Group();scene.add(shop);const wall=M(0x303a3e,.9),glass=new T.MeshStandardMaterial({color:0x91b6bd,metalness:.18,roughness:.2,transparent:true,opacity:.58}),wood=m.wood,gold=m.gold;
 cube(shop,22,.35,18,0,-.15,0,M(0x514c43));cube(shop,22,5,.35,0,2.5,-9,wall);cube(shop,.35,5,18,-11,2.5,0,wall);cube(shop,.35,5,18,11,2.5,0,wall);cube(shop,22,.35,18,0,5.1,0,wall);
 cube(shop,2.2,3.5,.35,-9.9,1.75,9,wood);cube(shop,2.2,3.5,.35,9.9,1.75,9,wood);cube(shop,6.1,3,.12,-6.1,1.55,9.18,glass);cube(shop,6.1,3,.12,6.1,1.55,9.18,glass);const doorPivot=new T.Group();doorPivot.position.set(-1.2,0,9.15);shop.add(doorPivot);cube(doorPivot,2.4,3,.18,1.2,1.55,0,m.dark);cube(shop,.12,3,.2,-1.18,1.55,9.3,gold);cube(shop,.12,3,.2,1.18,1.55,9.3,gold);cube(shop,22,.22,.8,0,3.65,9.25,wood);cube(shop,22,.16,.25,0,4.15,9.05,gold);
 const sc=document.createElement('canvas');sc.width=1024;sc.height=180;const c=sc.getContext('2d');c.fillStyle='#17232a';c.fillRect(0,0,1024,180);c.strokeStyle='#c89b56';c.lineWidth=8;c.strokeRect(12,12,1000,156);c.fillStyle='#e4c38a';c.font='bold 76px sans-serif';c.textAlign='center';c.fillText('THE RECORD ROOM',512,116);const tx=new T.CanvasTexture(sc);tx.colorSpace=T.SRGBColorSpace;const sign=new T.Mesh(new T.PlaneGeometry(9,.9),new T.MeshBasicMaterial({map:tx}));sign.position.set(0,4.65,9.22);shop.add(sign);
 const cases=[0x4b7f9a,0x9b5148,0x7e8355,0xb38b4d,0x62577e];for(const side of [-1,1])for(const z of [-5,1]){const x=side*7.3;cube(shop,5,.18,.9,x,.35,z,wall);cube(shop,5,.16,.9,x,2.15,z,wall);for(let row=0;row<3;row++){cube(shop,4.8,.1,.82,x,.75+row*.58,z,wood);for(let k=0;k<9;k++)cube(shop,.34,.43,.09,x-2.12+k*.53,.99+row*.58,z,M(cases[(k+row*2)%5],.5))}}
 cube(shop,3.8,1,1.25,0,.5,4.8,wood);cube(shop,3.9,.1,1.3,0,1.05,4.8,gold);cube(shop,2.6,.2,1,8.5,.18,-7,wood);cube(shop,2.6,.2,1,8.5,.95,-7,wood);for(let i=0;i<5;i++)cube(shop,.32,.48,.45,7.5+(i%4)*.6,.65+Math.floor(i/4)*.7,-7,M(cases[i]));
 // Finished retail interior: tile grid, ceiling tracks, display tables, posters and record crates.
 const tileMat=M(0x625e55,.72),tileLine=M(0x81796b,.9);for(let x=-10;x<=10;x+=2)cube(shop,.025,.012,16,x,.035,0,tileLine);for(let z=-8;z<=8;z+=2)cube(shop,20,.012,.025,0,.036,z,tileLine);
 for(const x of [-7,0,7]){cube(shop,.12,.12,15,x,4.82,0,m.metal);for(let z=-6;z<=6;z+=3){const lamp=new T.SpotLight(0xffd9a5,34,11,Math.PI/5,.5,1.5);lamp.position.set(x,4.65,z);lamp.target.position.set(x*.65,0,z);shop.add(lamp, lamp.target);}}
 function poster(title,sub,accent){const cv=document.createElement('canvas');cv.width=512;cv.height=720;const g=cv.getContext('2d');g.fillStyle='#111b22';g.fillRect(0,0,512,720);g.fillStyle=accent;g.fillRect(0,0,512,18);g.strokeStyle=accent;g.lineWidth=8;g.strokeRect(24,24,464,672);g.fillStyle='#f4e6c8';g.textAlign='center';g.font='900 44px sans-serif';g.fillText(title,256,110);g.font='italic 25px Georgia';g.fillText(sub,256,650);g.fillStyle=accent;g.beginPath();g.arc(256,365,125,0,Math.PI*2);g.fill();g.fillStyle='#17232a';g.beginPath();g.arc(256,365,92,0,Math.PI*2);g.fill();const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;return new T.Mesh(new T.PlaneGeometry(1.45,2.05),new T.MeshBasicMaterial({map:tex}));}
 for(const [x,z,rot,title,sub,col] of [[-10,4,Math.PI/2,'VINYL','SOUND LIVES HERE','#c89b56'],[10,4,-Math.PI/2,'CLASSICS','THE RECORD ROOM','#8da7a1'],[-10,-4,Math.PI/2,'MOVIES','CULT. CLASSIC. FOREVER.','#b56e58'],[10,-4,-Math.PI/2,'MUSIC','FIND YOUR NEXT FAVOURITE','#c89b56']]){const p=poster(title,sub,col);p.position.set(x,2.65,z);p.rotation.y=rot;shop.add(p);}
 for(const x of [-4.8,4.8]){cube(shop,2.5,.12,2.2,x,.45,-2,m.wood);cube(shop,2.55,.08,2.25,x,.55,-2,gold);for(let k=0;k<6;k++){const sleeve=cube(shop,.28,.42,.035,x-1+k*.38,.78,-2,M([0x9b5148,0x4b7f9a,0x7e8355,0xb38b4d,0x62577e,0x9c8263][k],.6));sleeve.rotation.y=(k-2.5)*.025;}}
 const glow=new T.PointLight(0xffd29a,55,28);glow.position.set(0,4,0);shop.add(glow);
 for(const x of [-78,-52,-26,0,26,52,78]){cube(scene,.2,8,.2,x,4,31.7,m.dark);cube(scene,1.8,.12,.12,x+.65,7.7,31.7,m.metal);const bulb=new T.PointLight(0xffc77d,4,12);bulb.position.set(x+1.4,7.5,31.7);scene.add(bulb)}
 function tree(x,z){const tr=new T.Mesh(new T.CylinderGeometry(.16,.25,2.5,9),M(0x594331));tr.position.set(x,1.25,z);scene.add(tr);const cr=new T.Mesh(new T.IcosahedronGeometry(1.35,2),M(0x405c43));cr.position.set(x,3.1,z);cr.castShadow=true;scene.add(cr)}for(const x of [-43,-27,27,43,59])tree(x,14.2);
 function scooter(x,z,rot){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);for(const xx of [-.48,.48]){const w=new T.Mesh(new T.TorusGeometry(.25,.075,8,16),m.dark);w.rotation.y=Math.PI/2;w.position.set(xx,.28,0);g.add(w)}cube(g,.55,.42,1.05,0,.72,0,M(0x9c493a,.5,.2));cube(g,.45,.18,.55,0,1.02,-.05,m.dark);cube(g,.06,.65,.06,0,1.2,.48,m.metal)}scooter(-15,20,.15);scooter(15,20,-.15);
 function car(x,z,col){const g=new T.Group();g.position.set(x,0,z);scene.add(g);cube(g,2.05,.62,4.1,0,.72,0,M(col,.48,.2));cube(g,1.72,.72,2.05,0,1.34,-.18,m.glass);for(const xx of [-.95,.95])for(const zz of [-1.35,1.35]){const w=new T.Mesh(new T.CylinderGeometry(.34,.34,.18,16),m.dark);w.rotation.z=Math.PI/2;w.position.set(xx,.38,zz);g.add(w)}}car(-36,21,0x586b75);car(36,21,0x8d4b3d);
 for(let i=0;i<7;i++)cube(scene,12,12+(i%3)*5,10,-90+i*30,6,-48,M(i%2?0x737d7e:0x8b8b80));
 // Lightweight ambient traffic: two opposing lanes with pooled, shadow-free vehicles.
 const traffic=[];
 function trafficCar(x,z,colour,direction,speed){
  const g=new T.Group();g.position.set(x,.02,z);g.rotation.y=direction>0?Math.PI:0;scene.add(g);
  const body=new T.Mesh(new T.BoxGeometry(1.72,.48,3.35),M(colour,.55,.12));body.position.y=.62;g.add(body);
  const cabin=new T.Mesh(new T.BoxGeometry(1.42,.55,1.65),m.glass);cabin.position.set(0,1.1,-.12);g.add(cabin);
  const bumper=new T.Mesh(new T.BoxGeometry(1.76,.14,.16),m.metal);bumper.position.set(0,.48,1.7);g.add(bumper);
  for(const side of [-1,1])for(const end of [-1,1]){const wheel=new T.Mesh(new T.CylinderGeometry(.23,.23,.13,10),m.dark);wheel.rotation.z=Math.PI/2;wheel.position.set(side*.88,.34,end*1.05);g.add(wheel)}
  const lamps=new T.Mesh(new T.BoxGeometry(1.3,.12,.04),new T.MeshBasicMaterial({color:0xffd58a}));lamps.position.set(0,.72,1.69);g.add(lamps);
  traffic.push({g,direction,speed});
 }
 trafficCar(-72,21.1,0x586b75,1,5.4);trafficCar(-18,21.1,0x9b5148,1,4.6);trafficCar(43,21.1,0x69765b,1,5.1);
 trafficCar(70,25.2,0xb58a50,-1,4.8);trafficCar(12,25.2,0x536d82,-1,5.5);trafficCar(-48,25.2,0x77716a,-1,4.4);
 function update(dt){for(const v of traffic){v.g.position.x+=v.direction*v.speed*dt;if(v.direction>0&&v.g.position.x>96)v.g.position.x=-96;else if(v.direction<0&&v.g.position.x< -96)v.g.position.x=96;}}
 return {shop,door:doorPivot,update};
}