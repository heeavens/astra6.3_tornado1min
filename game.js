import * as T from 'three'
let s=new T.Scene,c=new T.PerspectiveCamera(65,innerWidth/innerHeight,.1,3000),r=new T.WebGLRenderer({alpha:true,antialias:true}),k={},v=0,a=0,t=0,p=0,car=new T.Group,R=Math.random,S=Math.sin,C=Math.cos
document.body.append(r.domElement);r.setSize(innerWidth,innerHeight)
s.add(car,new T.HemisphereLight(0xdaefff,0x806950,2));s.fog=new T.FogExp2(0x92928a,.0015)
function b(x,y,z,w,h,d,color,g=s,geo=new T.BoxGeometry(w,h,d)){let m=new T.Mesh(geo,new T.MeshLambertMaterial({color}));g.add(m);m.position.set(x,y,z);return m}
b(0,-.1,0,5000,.2,5000,0x777436)
for(let i=-4;i<=4;i++)b(i*250,0,0,11,.05,4000,0x373a40),b(0,0,i*250-100,4000,.04,10,0x444444)
for(let i=-100;i<100;i++){b(0,.04,i*10,.15,.02,5,0xffbb33);let x=(R()-.5)*1400,z=(R()-.7)*1200;b(x,2,z,1,4,1,0x493822);b(x,6,z,0,0,0,0x364622,s,new T.DodecahedronGeometry(4));if(i%5==0){b(x+14,3,z,12,6,9,0xb95236);b(x+14,7,z,0,0,0,0x383538,s,new T.ConeGeometry(9,4,4)).rotation.y=.785}b(-8,4,i*35,.25,8,.25,0x362825);b(-8,7,i*35,4,.2,.2,0x362825)}
b(-9,7,0,.06,.06,4000,0x222222)
b(0,.8,0,2.7,1,5,0x303743,car);b(0,1.65,.3,2.3,.9,3,0x162638,car);b(0,2.15,.3,2.5,.15,3.2,0x46505a,car);b(0,2.55,0,.08,1,.08,0x111111,car)
for(let i of [-1,1]){b(i,.9,2.51,.5,.22,.1,0xff2211,car);for(let j of [-1,1])b(i*1.22,.47,j*1.6,.45,.95,1,0x111111,car)}
let f=new T.Group;s.add(f)
for(let i=0;i<600;i++){let h=R(),q=15+125*h**3+R()*12;b(q*S(i),h*210,q*C(i),0,0,0,i%2?0x232933:0x39404a,f,new T.DodecahedronGeometry(10+h*25)).scale.y=.55}
for(let i=0;i<250;i++)b(R()*150-75,R()*40,R()*150-75,2,1,1,0x694831,f)
onkeydown=e=>{k[e.code]=1;if(e.code=='KeyR')location.reload()};onkeyup=e=>k[e.code]=0
// Browser controls share the existing steering and acceleration inputs.
const touch = matchMedia('(any-pointer: coarse)')
const pointers = new Map()
const clearKeys = () => {
  k = {}
  for (const button of pointers.values()) button.classList.remove('down')
  pointers.clear()
}
addEventListener('blur', clearKeys)
document.addEventListener('visibilitychange', clearKeys)
addEventListener('resize', () => {
  c.aspect = innerWidth / Math.max(1, innerHeight)
  c.updateProjectionMatrix()
  r.setSize(innerWidth, innerHeight)
})
for (const button of document.querySelectorAll('[data-key]')) {
  const key = button.dataset.key
  button.onpointerdown = e => {
    e.preventDefault()
    button.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, button)
    k[key] = 1
    button.classList.add('down')
  }
  const release = e => {
    if (!pointers.delete(e.pointerId) || [...pointers.values()].includes(button)) return
    k[key] = 0
    button.classList.remove('down')
  }
  button.onpointerup = button.onpointercancel = button.onlostpointercapture = release
}
document.getElementById('again').onclick = () => location.reload()
document.getElementById('pad').oncontextmenu = e => e.preventDefault()
let clock=new T.Clock
r.setAnimationLoop(()=>{let dt=Math.min(.05,clock.getDelta());t+=dt;f.position.set(75*C(t*.12),0,-470+90*S(t*.07));f.rotation.y=t*1.4
let l=car.position,u=f.position.clone().sub(l),d=Math.hypot(u.x,u.z),w=Math.max(0,1-d/170)
v+=((k.KeyW?15:k.KeyS?-24:0)-v*.29)*dt;if(k.Space)v*=.9
a+=((k.KeyD||0)-(k.KeyA||0))*dt*Math.min(1,Math.abs(v)/7)*Math.sign(v)*1.6
l.x+=S(a)*v*dt;l.z-=C(a)*v*dt;l.addScaledVector(u.normalize(),w*w*55*dt)
if(d<35||l.y>0){l.y+=dt*16;car.rotation.z+=dt*3}else p+=Math.max(0,350-d)*dt
car.rotation.y=-a;c.position.set(l.x-S(a)*10,4+l.y,l.z+C(a)*10);c.lookAt(l.x+S(a)*10,3+l.y,l.z-C(a)*10)
document.getElementById('hud').innerHTML='⚡ КАНЗАС  /  '+Math.round(d)+' м　 '+Math.round(v*3.6)+' км/ч　 '+Math.floor(p)+' очков<br>'+(touch.matches ? (l.y?'Вас затянуло! ↻ — заново':'Ближе к вихрю — больше очков') : (l.y?'Вас затянуло! R — заново':'WASD · Пробел — тормоз · R — заново'))
r.render(s,c)})
