import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js';
import { TransformControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/TransformControls.js';

const viewport=document.getElementById('viewport');
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x9baab5); scene.fog=new THREE.Fog(0x9baab5,55,190);
const camera=new THREE.PerspectiveCamera(55,1,0.1,1000); camera.position.set(25,23,30);
const renderer=new THREE.WebGLRenderer({antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.05; viewport.appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement); controls.target.set(0,0,0); controls.enableDamping=true;
scene.add(new THREE.HemisphereLight(0xdceaff,0x59616b,2.0));
const sun=new THREE.DirectionalLight(0xffe3bf,3.0); sun.position.set(-35,55,25); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.camera.left=-70;sun.shadow.camera.right=70;sun.shadow.camera.top=70;sun.shadow.camera.bottom=-70;scene.add(sun);
const grid=new THREE.GridHelper(100,100,0x667989,0x87939c); grid.position.y=.015; scene.add(grid);
const groundMat=new THREE.MeshStandardMaterial({color:0x667c69,roughness:1});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(150,150),groundMat);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();
const transform=new TransformControls(camera,renderer.domElement);scene.add(transform);transform.addEventListener('dragging-changed',e=>controls.enabled=!e.value);
let selected=null, objects=[], playing=false;
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1900)}
function material(color,rough=.8){return new THREE.MeshStandardMaterial({color,roughness:rough})}
function addObject(type,position=new THREE.Vector3(0,1,0),name=null){
 let mesh, label=name||type[0].toUpperCase()+type.slice(1);
 if(type==='box'||type==='building'){mesh=new THREE.Mesh(new THREE.BoxGeometry(type==='building'?5:2,type==='building'?THREE.MathUtils.randFloat(4,12):2,type==='building'?5:2),material(type==='building'?0x9a9a91:0x7d9fb5));}
 else if(type==='sphere'){mesh=new THREE.Mesh(new THREE.SphereGeometry(1,32,20),material(0x8aa9bd));}
 else if(type==='cylinder'){mesh=new THREE.Mesh(new THREE.CylinderGeometry(1,1,2,24),material(0xb5a17b));}
 else if(type==='tree'){const group=new THREE.Group();const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.32,2,8),material(0x76533a));trunk.position.y=1;trunk.castShadow=true;const crown=new THREE.Mesh(new THREE.SphereGeometry(1.25,12,10),material(0x426c4b));crown.position.y=2.6;crown.castShadow=true;group.add(trunk,crown);mesh=group;}
 else if(type==='car'){const group=new THREE.Group();const body=new THREE.Mesh(new THREE.BoxGeometry(3.8,.8,1.8),material(0x536f91,.35));body.position.y=.75;body.castShadow=true;const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.8,.75,1.55),material(0x9eb6c3,.3));cabin.position.set(-.25,1.45,0);cabin.castShadow=true;group.add(body,cabin);for(const x of [-1.2,1.2])for(const z of [-.95,.95]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.22,16),material(0x20252b));w.rotation.x=Math.PI/2;w.position.set(x,.4,z);group.add(w)}mesh=group;}
 else{mesh=new THREE.Mesh(new THREE.BoxGeometry(2,2,2),material(0x7d9fb5))}
 mesh.name=label;mesh.position.copy(position);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);objects.push(mesh);select(mesh);refresh();return mesh;
}
function select(obj){selected=obj;transform.detach();if(obj)transform.attach(obj);document.getElementById('inspectorEmpty').classList.toggle('hidden',!!obj);document.getElementById('inspector').classList.toggle('hidden',!obj);document.getElementById('selectionName').textContent=obj?obj.name:'कोई ऑब्जेक्ट नहीं चुना';if(obj)fillInspector();refreshHierarchy()}
function fillInspector(){if(!selected)return;document.getElementById('inspectorName').textContent=selected.name;document.getElementById('objName').value=selected.name;['X','Y','Z'].forEach((a,i)=>{document.getElementById('pos'+a).value=selected.position.getComponent(i).toFixed(2);document.getElementById('scale'+a).value=selected.scale.getComponent(i).toFixed(2)});let m=selected.isMesh?selected.material:selected.children?.find(c=>c.isMesh)?.material;if(m?.color)document.getElementById('objColor').value='#'+m.color.getHexString()}
function refreshHierarchy(){const h=document.getElementById('hierarchy');h.innerHTML='';objects.forEach(o=>{const b=document.createElement('button');b.className='hierarchy-item'+(o===selected?' selected':'');b.textContent='◇  '+o.name;b.onclick=()=>select(o);h.appendChild(b)})}
function refresh(){document.getElementById('objectCount').textContent=objects.length+' ऑब्जेक्ट';refreshHierarchy()}
function addBuildingBlock(x,z,w=5,d=5,h=THREE.MathUtils.randFloat(4,10)){const b=addObject('building',new THREE.Vector3(x,h/2,z));b.scale.set(w/5,1,d/5);return b}
function clearGenerated(){objects.slice().forEach(o=>{scene.remove(o);if(o.geometry)o.geometry.dispose()});objects=[];select(null)}
function generateWorld(kind){clearGenerated();let seed=kind==='coast'?0x667d86:kind==='hills'?0x71836d:0x788c76;ground.material.color.setHex(seed);
 if(kind==='hills'){const geo=new THREE.PlaneGeometry(150,150,90,90);const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,Math.sin(x*.08)*2.8+Math.cos(y*.07)*2.2+Math.sin((x+y)*.035)*2.5)}geo.computeVertexNormals();ground.geometry.dispose();ground.geometry=geo;ground.position.y=-.1;}else{ground.geometry.dispose();ground.geometry=new THREE.PlaneGeometry(150,150);ground.position.y=0;}
 if(kind==='coast'){const water=new THREE.Mesh(new THREE.PlaneGeometry(150,45),new THREE.MeshStandardMaterial({color:0x477f9b,roughness:.3,metalness:.15}));water.rotation.x=-Math.PI/2;water.position.set(0,.04,-52);scene.add(water);objects.push(water);water.name='समुद्र';}
 // connected road grid
 const roadMat=material(0x343b40,1);
 for(let z=-35;z<=35;z+=35){const r=new THREE.Mesh(new THREE.BoxGeometry(100,.12,7),roadMat);r.position.set(0,.08,z);r.receiveShadow=true;scene.add(r);objects.push(r);r.name='मुख्य सड़क'}
 for(let x=-35;x<=35;x+=35){const r=new THREE.Mesh(new THREE.BoxGeometry(7,.13,100),roadMat);r.position.set(x,.09,0);scene.add(r);objects.push(r);r.name='क्रॉस सड़क'}
 // district blocks
 for(let x=-42;x<=42;x+=14){for(let z=-42;z<=42;z+=14){if(Math.abs(x)<12||Math.abs(z)<12)continue;let count=kind==='town'?2:3;for(let j=0;j<count;j++){const bx=x+THREE.MathUtils.randFloat(-3,3),bz=z+THREE.MathUtils.randFloat(-3,3);addBuildingBlock(bx,bz,THREE.MathUtils.randFloat(4,7),THREE.MathUtils.randFloat(4,7),THREE.MathUtils.randFloat(4,kind==='town'?8:15));}}}
 for(let i=0;i<45;i++){let x=THREE.MathUtils.randFloat(-65,65),z=THREE.MathUtils.randFloat(-65,65);if(Math.abs(x)<10||Math.abs(z)<10)continue;const t=addObject('tree',new THREE.Vector3(x,0,z));t.scale.setScalar(THREE.MathUtils.randFloat(.7,1.3))}
 if(kind==='coast'){for(let i=0;i<8;i++)addBuildingBlock(-40+i*11,15,7,7,THREE.MathUtils.randFloat(5,10))}
 camera.position.set(75,65,85);controls.target.set(0,0,0);controls.update();refresh();toast('वर्ल्ड तैयार है — इसे आगे एडिट कर सकते हैं')}
function resize(){const w=viewport.clientWidth,h=viewport.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)}
new ResizeObserver(resize).observe(viewport);resize();
renderer.domElement.addEventListener('pointerdown',e=>{if(transform.dragging)return;const r=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-r.left)/r.width)*2-1;pointer.y=-((e.clientY-r.top)/r.height)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(objects,true);if(hits.length){let o=hits[0].object;while(o.parent&&!objects.includes(o))o=o.parent;select(o)}else select(null)});
document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>addObject(b.dataset.add,new THREE.Vector3(THREE.MathUtils.randFloat(-5,5),1,THREE.MathUtils.randFloat(-5,5))));
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-mode]').forEach(x=>x.classList.remove('active'));b.classList.add('active');transform.setMode(b.dataset.mode)});
document.querySelectorAll('.nav-item').forEach(b=>b.onclick=()=>{document.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));b.classList.add('active');['world','objects','terrain','ai'].forEach(p=>document.getElementById(p+'Panel').classList.toggle('hidden',p!==b.dataset.panel));document.getElementById('leftTitle').textContent={world:'वर्ल्ड टूल्स',objects:'ऑब्जेक्ट टूल्स',terrain:'टेरेन टूल्स',ai:'AI सहायक'}[b.dataset.panel]});
document.getElementById('generateWorld').onclick=()=>generateWorld(document.getElementById('worldPreset').value);
document.getElementById('resetView').onclick=()=>{camera.position.set(25,23,30);controls.target.set(0,0,0);controls.update()};
document.getElementById('gridToggle').onclick=()=>grid.visible=!grid.visible;
document.getElementById('deleteObject').onclick=()=>{if(!selected)return toast('पहले ऑब्जेक्ट चुनें');scene.remove(selected);objects=objects.filter(o=>o!==selected);select(null);refresh();toast('ऑब्जेक्ट हटाया गया')};
document.getElementById('focusObject').onclick=()=>{if(!selected)return;controls.target.copy(selected.position);camera.position.copy(selected.position).add(new THREE.Vector3(9,7,10));controls.update()};
['posX','posY','posZ','scaleX','scaleY','scaleZ'].forEach(id=>document.getElementById(id).addEventListener('change',e=>{if(!selected)return;const key=id.slice(0,4)==='posX'?'position':id.startsWith('pos')?'position':'scale';const axis=id.slice(-1).toLowerCase();selected[key][axis]=Number(e.target.value)||0;fillInspector()}));
document.getElementById('objName').onchange=e=>{if(selected){selected.name=e.target.value;fillInspector();refreshHierarchy()}};
document.getElementById('objColor').oninput=e=>{if(!selected)return;const m=selected.isMesh?selected.material:selected.children?.find(c=>c.isMesh)?.material;if(m?.color)m.color.set(e.target.value)};
document.getElementById('terrainSize').oninput=e=>document.getElementById('terrainSizeValue').textContent=e.target.value;
document.getElementById('terrainHeight').oninput=e=>document.getElementById('terrainHeightValue').textContent=e.target.value;
document.getElementById('makeTerrain').onclick=()=>{const size=Number(document.getElementById('terrainSize').value),height=Number(document.getElementById('terrainHeight').value);ground.geometry.dispose();const g=new THREE.PlaneGeometry(size*2,size*2,90,90);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,(Math.sin(x*.08)+Math.cos(y*.07)+Math.sin((x+y)*.035))*(height/3))}g.computeVertexNormals();ground.geometry=g;toast('टेरेन अपडेट किया गया')};
document.getElementById('runAI').onclick=()=>{const q=document.getElementById('aiPrompt').value.toLowerCase();let msg='मैंने निर्देश पढ़ा। अभी उपलब्ध लोकल कमांड सीमित हैं।';if(q.includes('शहर')||q.includes('city')){generateWorld('town');msg='शहर का शुरुआती लेआउट बनाया गया। आप अब इमारतें, सड़कें और पेड़ बदल सकते हैं।'}else if(q.includes('पहाड़')||q.includes('hills')){generateWorld('hills');msg='पहाड़ी इलाके का शुरुआती टेरेन बनाया गया।'}else if(q.includes('समुद्र')||q.includes('beach')){generateWorld('coast');msg='समुद्र किनारे का शुरुआती इलाका बनाया गया।'}else if(q.includes('कार')||q.includes('car')){addObject('car');msg='सीन में एक कार जोड़ी गई।'}else if(q.includes('पेड़')||q.includes('tree')){for(let i=0;i<10;i++)addObject('tree',new THREE.Vector3(Math.random()*30-15,0,Math.random()*30-15));msg='सीन में 10 पेड़ जोड़े गए।'}document.getElementById('aiResponse').textContent=msg};
document.getElementById('saveBtn').onclick=()=>{const data={version:1,objects:objects.filter(o=>o.geometry).map(o=>({name:o.name,type:o.geometry.type,position:o.position.toArray(),rotation:o.rotation.toArray(),scale:o.scale.toArray(),color:o.material?.color?.getHexString()}))};localStorage.setItem('ucx-project',JSON.stringify(data));toast('प्रोजेक्ट इस ब्राउज़र में सेव हुआ')};
document.getElementById('exportBtn').onclick=()=>{const data={version:1,objects:objects.filter(o=>o.geometry).map(o=>({name:o.name,position:o.position.toArray(),rotation:o.rotation.toArray(),scale:o.scale.toArray(),color:o.material?.color?.getHexString()}))};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ucx-world.json';a.click();URL.revokeObjectURL(a.href);toast('सीन JSON एक्सपोर्ट हुआ')};
document.getElementById('playBtn').onclick=()=>{playing=!playing;document.getElementById('playBtn').textContent=playing?'■ रोकें':'▶ टेस्ट';document.getElementById('viewportStatus').textContent=playing?'टेस्ट मोड':'एडिट मोड';controls.enabled=!playing;toast(playing?'टेस्ट मोड शुरू':'टेस्ट मोड बंद')};
function animate(){requestAnimationFrame(animate);controls.update();renderer.render(scene,camera)}animate();
generateWorld('starter');
