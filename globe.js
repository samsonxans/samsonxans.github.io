// The two interactive globes: a small one in the top right corner, and a big one in the "Get in touch" section.
// index.html holds their markup and styles.
(()=>{
// Simplified coastlines, longitude then latitude. The US East Coast has the most detail.
const LAND=`-168,65.6 -166,68.3 -163,69.5 -156.7,71.3 -150,70.5 -141,69.7 -135,69.3 -128,70.5 -124,69.5 -115,68.5 -108,68 -101,67.8 -95,68 -94,71.8 -91,69.5 -88,68.5 -85,69.5 -81.5,69 -82,67 -86,66.5 -87,65 -91,63.8 -94,61 -94.7,58.8 -92.5,57 -88,56.5 -82.3,55.2 -82,53 -80,51.3 -79,52 -79,54.5 -76.6,57 -78.5,59 -77.5,62.4 -73.5,62.4 -70,61 -69.5,58.8 -66,58.7 -64.5,60.3 -61.5,57 -58,54.8 -55.7,52.5 -60,50.2 -66,50.2 -68.5,49 -70.5,47 -66.5,49.1 -64.3,48.8 -65.5,47.6 -64.7,46.5 -63,45.8 -61.5,45.7 -61,45.3 -63.5,44.6 -65.7,43.5 -66.1,44.3 -64.5,45.3 -66,45.2 -67,44.8 -68.2,44.3 -69,44 -70.2,43.6 -70.7,43 -70.8,42.7 -70.6,42.65 -71,42.3 -70.72,42.21 -70.64,42.09 -70.66,41.95 -70.5,41.78 -70.05,41.78 -70,42 -70.2,42.08 -69.95,41.9 -69.95,41.67 -70.65,41.53 -70.62,41.74 -70.95,41.58 -71.2,41.48 -71.35,41.46 -71.38,41.8 -71.45,41.45 -72.9,41.25 -73.7,40.95 -74,40.7 -74,40.4 -74.1,39.75 -74.9,38.95 -75.5,39.5 -75.1,38.7 -75.2,38 -75.95,37.15 -76.1,38.2 -76.45,39.1 -76.4,38 -76.3,37 -75.95,36.85 -75.5,35.25 -76.5,34.65 -77.9,33.9 -79.1,33.3 -79.9,32.7 -81,32 -81.4,30.7 -81.3,29.9 -80.55,28.45 -80.05,26.95 -80.03,26.7 -80.12,25.8 -80.4,25.2 -81.1,25.15 -81.8,26.1 -82.2,26.9 -82.8,27.9 -82.7,28.9 -83.7,29.9 -84.3,30.05 -85.3,29.7 -86.5,30.4 -88,30.3 -89.5,30.3 -89.2,29.1 -90.8,29.1 -92,29.6 -94,29.7 -95.2,29 -97.2,27.7 -97.3,25.9 -97.8,22.5 -96.3,19.3 -94.5,18.2 -92,18.6 -90.7,19.5 -90.4,21 -87.1,21.5 -87.5,19.5 -88.2,18 -88.8,15.9 -86,15.9 -83.3,15 -83.6,11.5 -82,9 -79.8,9.5 -77.4,8.6 -77.9,7.3 -80,7.3 -80.4,8.2 -82.8,8.2 -83.7,9 -85.7,10 -87.6,12.9 -91.3,13.9 -94.2,16.2 -96.5,15.7 -99.8,16.8 -102,18 -105.5,20 -105.5,22.5 -109,25.7 -112.5,30 -114.8,31.7 -114.7,30.5 -112,27 -109.5,23.1 -110.2,23 -112.2,25 -115,27.8 -115.8,30.2 -117.1,32.5 -118.4,33.9 -120.6,34.5 -122,36.8 -122.5,37.8 -123.8,39.3 -124.3,40.4 -124.1,43.5 -123.9,46.2 -124.7,48.4 -122.6,48.2 -123.2,49.2 -127.7,51.2 -130.3,54.4 -133.5,57.5 -137,58.7 -141,60 -146,60.8 -151.7,59.3 -154,58.3 -158.5,56 -163,54.8 -158,58 -162,59 -165,61 -164.5,63 -161,64.5 -166,64.5
-92,46.7 -88.5,48.6 -84.8,46.7 -87.5,46.5|-87.8,42 -87.5,45 -85.2,45.8 -86.3,43.5 -86.9,41.7|-84,45.9 -80.3,45.3 -81.7,43.3 -82.4,43 -83.5,43.8|-80.95,27.15 -80.65,27 -80.65,26.8 -81,26.72 -81.1,26.95|-83.3,41.8 -79,42.8 -82.5,41.4|-79.7,43.4 -76.3,44 -76.5,43.4 -79,43.2
-70.83,41.35 -70.6,41.48 -70.45,41.39 -70.5,41.34|-70.2,41.3 -70.05,41.39 -69.96,41.27 -70.1,41.24|-74,40.6 -73.7,40.87 -72.5,40.98 -71.9,41.07 -72.5,40.83 -73.9,40.57|-59.3,47.6 -58,49 -55.6,51.6 -56,50 -53.5,49.2 -52.8,47.5 -53.6,46.7 -55.8,46.9|-84.9,21.9 -82.5,23.1 -80,22.9 -77,21.5 -74.2,20.2 -77.7,19.9 -77.2,20.6 -78.5,21 -81.8,22.2|-74.4,18.4 -72.5,19.9 -70,19.8 -68.4,18.6 -70.6,18.3 -71.6,17.7|-78.3,18.3 -76.3,18.1 -77.2,17.8|-67.2,18.4 -65.7,18.3 -67.1,18|-78.2,25.1 -77.7,24.4 -78,24
-73,78.2 -60,76 -54,70 -52,66 -48,61 -43.5,60 -40,65 -32,68 -22,70.5 -19,75 -18,80 -30,83.5 -45,82.5 -62,81.5|-62,66.5 -68,63 -65,62 -72,64.5 -73,66 -73,68 -79,70 -89,71 -89,73.5 -81,73.7 -72,71.3 -67,69|-117,71 -105,73 -101,70 -106,69 -114,69|-90,77 -79,76.5 -76,79 -64,82 -72,83 -90,81.8|-125,72 -122,71.2 -116,73 -122,74.4|-24,65.5 -22.5,66.4 -16,66.5 -13.6,65 -18.7,63.4 -22.6,63.9
-77.4,8.6 -75.5,10.7 -72,12.2 -71.5,10.8 -68,10.6 -62,10.7 -60,8.5 -57,6 -51.5,4.3 -50,1 -48,-1 -44,-2.5 -40,-2.9 -35.3,-5.2 -34.8,-8 -37,-11.5 -39,-13.5 -39.2,-17.7 -41,-22 -44.5,-23.1 -48.5,-26 -48.7,-28.5 -53.5,-33.8 -57,-34.5 -58.4,-34.3 -57,-36.5 -58,-38.2 -62.2,-38.9 -65,-41 -63.7,-42.5 -67,-46 -65.8,-47.8 -69,-51 -68.3,-53 -65.2,-54.8 -70,-55.3 -74.5,-51 -75.5,-46.7 -73,-42 -73.5,-38 -71.5,-32 -70.2,-20 -71.5,-17.3 -76.2,-14 -79,-8.3 -81.2,-6 -80,-3 -80.9,-1 -80,1 -77.3,3.9 -77.9,7.3
-5.9,35.8 -2,35.1 3,36.8 10,37.3 11,34 15.2,32.3 20,31 22,32.8 29,30.9 32.3,31.2 32.6,29.9 35.5,24 37.3,21 39.5,15.5 43.2,11.8 51.2,11.9 48,4.5 42,-1.5 39.2,-6.5 40.6,-12 40.6,-15.5 35,-20 35.5,-24 32.8,-26 31,-29.5 27,-33.6 20,-34.8 18.3,-33.8 17,-29.5 14.5,-22.5 11.8,-17 13.8,-11 12.2,-5.5 9,-1 9.7,4 6,4.3 4.3,6.3 -2,4.8 -7.5,4.4 -13.2,8.9 -16.8,13 -17.5,14.7 -16.2,19 -17,21 -14.5,26 -10,29.5 -9.7,32 -6.8,34|49.3,-12 50.4,-15.5 47.1,-25 44,-25 43.3,-22 44.5,-16.2
-9,37 -9.5,38.7 -8.8,43.2 -1.8,43.4 -1.2,46 -4.7,48.4 -1.6,48.7 1.6,50.9 4,52 8.5,53.8 8.1,56.8 10.6,57.7 10.8,54.3 14.2,54 18.5,54.8 21,55.3 21.5,57.4 24,57.2 23.5,59.2 30,59.9 22.5,60 21.4,62 25.3,65 22,65.7 17.3,62 18.8,60 16.5,57 14.2,55.4 12.7,56 11,59 8,58 5.2,59 5,62 10,64 14,67.5 20,70 26,71.1 31,70.3 41,67 40,66 33,66.6 37,64 44,66 44,68.4 54,68.5 60,69 68,68.3 67,71 73,73 73,68 80,72.5 87,75 104,77.7 113,74 128,72.5 140,72.5 160,70 170,70 180,69 190,66 180,64.5 177.5,62.5 170,60 163.5,60 162,56 156.8,51 156,57 163,61.8 155,59.3 143,59.3 135.2,54.8 141,53 140.3,48.5 135.5,44 131,42.8 129.5,41 127.5,39.5 129.4,36 126.5,34.4 126.5,37.5 125,39.6 121.3,39 121.8,40.8 117.8,39 119,37.3 122.5,37 119.3,35 121.8,31.5 121.5,28.3 118,24.4 113.5,22.1 108.5,21.7 106,19 109,12.5 105,8.7 100.5,13.4 99.3,9.5 103.5,1.4 101,2.8 98.5,8 97.5,16.5 94.3,16 91.5,22.6 87,21 82,16.5 80.2,13 79.8,10.3 77.5,8 75,12 72.8,19 72.6,21.2 70,20.9 67,24.8 61.5,25.1 57,26.8 51,29 48,30 50,26.5 51.5,25 54,24.2 56.3,26.2 59.8,22.5 55,17.3 45,12.8 42.8,14.5 39,21.3 35,28 34.3,31.3 36,36.3 30.5,36.4 27.3,37 26.3,39.5 29,41 35,42 41.5,41.5 37,45 39,47.2 33.5,46 33.4,44.5 30.7,46.4 28,43.5 28.9,41.2 26,40.8 23.5,40.3 24,37.8 22.5,36.5 19.4,41.5 13.6,45.5 12.3,44.5 18.4,40.1 16,38 12.3,41.7 8.8,44.4 3.2,43.1 3,41.7 -.3,39.3 -2,36.8 -5.5,36|47,43 49,46.5 53,46.5 51,44.5 53,40 54,37 49.5,37.5 49,40.5
-5.7,50.1 1.3,51.2 1.7,52.7 0,53.5 -2,55.8 -2,57.6 -3.5,58.6 -5.2,58.4 -5,55 -3,54 -4.5,53 -5.2,51.8 -3,51.3|-10,51.6 -6.4,52.2 -5.6,54.6 -8.3,55.2 -10,54|12.5,38 15.5,38.2 15,36.7|8.4,39 8.3,41 9.7,40.8 9.6,39.2|11,79 20,80.3 27,80 17,76.7|52,71 55,73 68,76.8 57,71
130,31.3 130,33.4 132,35.5 136.8,37.3 140,40 141.3,41.4 142,39.5 140.8,35.7 137,34.6 135.5,33.5 131.5,31.4|140,42 141.7,45.4 145.3,43.4 143.2,42|142,46 142.5,54 143.2,49 143.5,46.8|120.2,23 121.5,25.2 120.9,22|120.5,14 120.5,18.5 122.2,18.4 121.6,14.2 124,12.7|122,7 125.5,9.8 126.3,6.5 125,5.7|80,9.8 81.8,7.3 80.5,6 79.8,8
95.3,5.6 100.3,2.7 106,-3 105.8,-5.8 102,-4 98.7,1.6|105.3,-6.7 110.8,-6.5 114.5,-7.8 114,-8.7 108,-7.8|109,1.5 113,3.2 117,7 119,5 117.5,1 116,-4 110.2,-2.9|119.5,-5.5 119.8,.8 125,1.5 120.3,.4 123.3,-.9 121.5,-2 122.8,-4.8|131,-.8 134.2,-.9 137.8,-1.5 144.5,-3.9 147.8,-6 150.7,-10.5 147,-9.5 143,-9.2 138,-8.3 138,-5.5 133,-4
114,-22 113.5,-26 115.7,-32 115,-34.3 118,-35 124,-33 131,-31.5 135.5,-34.8 138,-33 138.5,-35.5 140.5,-38 146.3,-39 150,-37.4 151.3,-33.5 153.5,-28 150.8,-23.3 146,-19 145.3,-15 142.5,-10.8 140.8,-17.5 139,-17.5 135.5,-15 136.8,-12.2 132.5,-11.3 129.5,-15 125,-14.5 122.2,-18|144.7,-40.7 148.3,-41 147,-43.6 145.5,-42.8|173,-34.5 175.5,-36.5 178.5,-37.7 175.3,-41.6 174,-39.3|172.7,-40.5 174.2,-41.7 170.7,-45.9 168.5,-46.6 166.5,-45.9 171,-42.5`.split(/[|\n]/).map(r=>r.trim().split(' ').map(p=>p.split(',').map(Number)));
const D=Math.PI/180,TAU=2*Math.PI,HOME=-70,TILT=32,MAXZ=3.2,HOLD=12;
const BETWEEN=[-75.4,34.2,1.75]; // longitude, latitude and zoom that frame both home bases
const vec=(lo,la)=>[Math.cos(la*D)*Math.sin(lo*D),Math.sin(la*D),Math.cos(la*D)*Math.cos(lo*D)];
const coast=LAND.map(r=>r.map(p=>vec(p[0],p[1])));
const isLand=(x,y)=>{if(y<-72)return true;let k=false;for(const r of LAND)for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])k=!k}return k};
const dots=[];for(let la=-87;la<86;la+=1.5){const n=Math.max(6,Math.round(240*Math.cos(la*D)));for(let i=0;i<n;i++){const lo=-180+360*i/n;if(isLand(lo,la)||(lo<-169&&isLand(lo+360,la)))dots.push(vec(lo,la))}}
const grid=[];for(let lo=-180;lo<180;lo+=30){const l=[];for(let a=-90;a<=90;a+=5)l.push(vec(lo,a));grid.push(l)}for(let la=-60;la<=60;la+=30){const l=[];for(let a=-180;a<=180;a+=5)l.push(vec(a,la));grid.push(l)}
const mark=(n,lo,la,o)=>({n,lo,la,o,v:vec(lo,la)});
const HOMES=[mark('Marshfield, MA',-70.71,42.09,0),mark('West Palm Beach, FL',-80.06,26.71,1)];
const route=[];for(let i=0;i<=24;i++){const t=i/24,v=HOMES[0].v.map((q,k)=>q*(1-t)+HOMES[1].v[k]*t),l=Math.hypot(...v);route.push(v.map(q=>q/l))}
const SEA='143,211,200',BUOY='247,179,43',INK='245,248,250',FONT='Figtree,system-ui,sans-serif';
const still=matchMedia('(prefers-reduced-motion:reduce)');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),wrap=a=>((a+180)%360+360)%360-180;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
// Opens with a spin in, stays near home, then makes one full turn every 24 seconds.
const autoLon=t=>{const intro=t<3?-160*Math.pow(1-t/3,3):0,k=t%24;return HOME+intro+7*Math.sin(t*.45)+(k>16?360*ease((k-16)/8):0)},autoLat=t=>TILT+4*Math.sin(t*.37);
const fmt=p=>Math.abs(p[1]).toFixed(2)+'° '+(p[1]<0?'S':'N')+', '+Math.abs(p[0]).toFixed(2)+'° '+(p[0]<0?'W':'E');
const miles=(a,b)=>3958.8*Math.acos(clamp(a[0]*b[0]+a[1]*b[1]+a[2]*b[2],-1,1));
// Four spots for a label around its dot. It keeps the last one that worked, so labels don't jump.
const SPOTS=[(w)=>[15,-20],(w)=>[-8,25],(w)=>[-15-w,-20],(w)=>[-8,-46]];

// Puts a globe on a canvas. ui holds the controls around the big one. The corner one has none: a press runs open() instead.
function globe(cv,ui,open){
const c=cv.getContext('2d');if(!c)return null;
const ports=HOMES.map(p=>({...p}));
// S: canvas size. R0: globe size on screen. R: globe size after zoom. u: how much the marks shrink on a small globe.
// dx, dy, z ease toward tx, ty, tz. greet: spin in, then zoom to both home bases. near: enough of it shows to start.
let S=0,R0=0,R=0,u=1,roomy=true,sweep=-1.2,clock=still.matches?3:0,lon=HOME,lat=TILT,dx=0,dy=0,z=1,tx=0,ty=0,tz=1,held=0,greet=false,near=false,pin=null,drag=null,ptr=null,playing=!still.matches,seen=true,raf=0,last=0,told=0,sayer=0,m;
const look=()=>{lon=autoLon(clock)+dx;lat=autoLat(clock)+dy;R=R0*z;const a=lon*D,b=lat*D;m=[Math.cos(a),Math.sin(a),Math.cos(b),Math.sin(b)]};
const rot=v=>{const x=v[0]*m[0]-v[2]*m[1],q=v[0]*m[1]+v[2]*m[0];return[x*R,-(v[1]*m[2]-q*m[3])*R,v[1]*m[3]+q*m[2]]};
const under=(x,y)=>{if(!R||Math.hypot(x,y)>R0)return null;x/=R;y=-y/R;const w=Math.sqrt(Math.max(0,1-x*x-y*y)),Y=y*m[2]+w*m[3],Z=w*m[2]-y*m[3],X=x*m[0]+Z*m[1],W=Z*m[0]-x*m[1];return[Math.atan2(X,W)/D,Math.asin(clamp(Y,-1,1))/D]};
const line=l=>{let on=false;for(const v of l){const p=rot(v);if(p[2]>0){on?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);on=true}else on=false}};
const calm=()=>still.matches&&!playing;
// 1 just after the sweep passes a point, fading to 0 before it comes round again.
const echo=(x,y)=>{if(calm())return .6;const b=(((sweep-Math.atan2(y,x))%TAU)+TAU)%TAU;return Math.pow(1-b/TAU,2.6)};
function size(){const w=cv.clientWidth;if(!w)return;const d=Math.min(devicePixelRatio||1,w<120?3:2);S=w;roomy=w>=230;R0=w*(roomy?.405:.47);u=roomy?1:clamp(R0/95,.45,1);cv.width=cv.height=Math.round(w*d);c.setTransform(d,0,0,d,cv.width/2,cv.height/2);draw()}
function draw(){
  if(!S)return;look();c.clearRect(-S/2,-S/2,S,S);
  const sea=c.createRadialGradient(-R0*.3,-R0*.35,R0*.1,0,0,R0);sea.addColorStop(0,'rgba(38,104,132,.55)');sea.addColorStop(.7,'rgba(20,66,100,.5)');sea.addColorStop(1,'rgba(8,32,60,.75)');
  c.save();c.beginPath();c.arc(0,0,R0,0,TAU);c.clip();c.fillStyle=sea;c.fillRect(-R0,-R0,2*R0,2*R0);
  c.lineWidth=1;c.strokeStyle=`rgba(${SEA},.16)`;c.beginPath();grid.forEach(line);c.stroke();
  if(R0>45){c.strokeStyle=`rgba(${SEA},.3)`;for(const k of[1/3,2/3]){c.beginPath();c.arc(0,0,R0*k,0,TAU);c.stroke()}}
  if(c.createConicGradient&&!calm()){const g=c.createConicGradient(sweep,0,0);g.addColorStop(0,`rgba(${SEA},0)`);g.addColorStop(.66,`rgba(${SEA},0)`);g.addColorStop(.86,`rgba(${SEA},.11)`);g.addColorStop(1,`rgba(${SEA},.42)`);c.fillStyle=g;c.beginPath();c.arc(0,0,R0,0,TAU);c.fill();
    c.strokeStyle=`rgba(${INK},.85)`;c.lineWidth=1.5*u;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(sweep)*R0,Math.sin(sweep)*R0);c.stroke()}
  const bins=Array.from({length:8},()=>[]),s=Math.max(roomy?1.6:1.15,R0/105)*Math.pow(z,.5),lim=R0*R0;
  for(const v of dots){const p=rot(v);if(p[2]>.04&&p[0]*p[0]+p[1]*p[1]<lim)bins[Math.min(7,echo(p[0],p[1])*8|0)].push(p)}
  bins.forEach((b,i)=>{c.fillStyle=`rgba(${SEA},${.3+.1*i})`;c.beginPath();for(const p of b){const q=s*(.45+.55*p[2]);c.rect(p[0]-q/2,p[1]-q/2,q,q)}c.fill()});
  if(R0>45){c.strokeStyle=`rgba(${SEA},.6)`;c.lineWidth=z>1.5?1.5*u:1;c.lineJoin='round';c.beginPath();for(const r of coast){line(r);line([r[r.length-1],r[0]])}c.stroke()}
  c.strokeStyle=`rgba(${BUOY},.95)`;c.lineWidth=1.75*u;c.setLineDash([5*u,5*u]);c.beginPath();line(route);c.stroke();c.setLineDash([]);c.restore();
  // Bearing ring, with a compass when there is room for one
  c.strokeStyle=`rgba(${SEA},.75)`;c.lineWidth=1.5;c.beginPath();c.arc(0,0,R0,0,TAU);c.stroke();
  if(roomy){c.beginPath();for(let a=0;a<360;a+=6){const q=a*D,k=a%30?.025:.05;c.moveTo(Math.cos(q)*R0*1.03,Math.sin(q)*R0*1.03);c.lineTo(Math.cos(q)*R0*(1.03+k),Math.sin(q)*R0*(1.03+k))}c.stroke();
    c.fillStyle=`rgb(${INK})`;c.textAlign='center';c.textBaseline='middle';c.font=`600 15px ${FONT}`;[['N',0,-1],['E',1,0],['S',0,1],['W',-1,0]].forEach(([t,x,y])=>c.fillText(t,x*S*.476,y*S*.476+1))}
  // Home bases and the visitor's pin
  const on=[];for(const p of pin?[pin,...ports]:ports){const q=rot(p.v),far=Math.hypot(q[0],q[1]);p.at=q[2]>0&&far<R0-3?q:null;if(p.at)on.push(p)}
  for(const p of on){const q=p.at,e=echo(q[0],q[1]),hue=p===pin?INK:BUOY;
    if(!calm()){c.strokeStyle=`rgba(${hue},${e*.8})`;c.lineWidth=2*u;c.beginPath();c.arc(q[0],q[1],(6+(1-e)*26)*u,0,TAU);c.stroke()}
    c.fillStyle=`rgba(${hue},${.15+.4*e})`;c.beginPath();c.arc(q[0],q[1],9*u,0,TAU);c.fill();c.fillStyle=`rgb(${hue})`;c.beginPath();c.arc(q[0],q[1],4.5*u,0,TAU);c.fill()}
  if(roomy){const boxes=on.map(p=>[p.at[0]-9,p.at[1]-9,p.at[0]+9,p.at[1]+9]).concat([-1,1].map(k=>[k*S*.476-11,-11,k*S*.476+11,13]));
  for(const p of on){const q=p.at,t=fmt([p.lo,p.la]);c.font=`600 16px ${FONT}`;let w=c.measureText(p.n).width;c.font=`600 14px ${FONT}`;w=Math.max(w,c.measureText(t).width);
    const box=o=>{const[a,b]=SPOTS[o](w),x=q[0]+a,y=q[1]+b;return[x-2,y-9,x+w+2,y+27]},free=o=>{const b=box(o);return b[0]>-S/2&&b[2]<S/2&&b[1]>-R0&&b[3]<R0&&!boxes.some((k,i)=>on[i]!==p&&b[0]<k[2]&&b[2]>k[0]&&b[1]<k[3]&&b[3]>k[1])};
    const clear=o=>{const b=box(o);return free(o)&&!(b[0]<10&&b[2]>-10&&b[1]<10&&b[3]>-10)};
    if(!clear(p.o)){let o=[0,1,2,3].find(clear);if(o===undefined)o=free(p.o)?p.o:[0,1,2,3].find(free);if(o===undefined)continue;p.o=o}
    const b=box(p.o),f=clamp((q[2]-.7)/.1,0,1);if(!f)continue;boxes.push(b);const x=b[0]+2,y=b[1]+9;
    c.globalAlpha=f;c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=4;c.strokeStyle='rgba(9,34,62,.9)';
    c.font=`600 16px ${FONT}`;c.strokeText(p.n,x,y);c.fillStyle=`rgb(${INK})`;c.fillText(p.n,x,y);
    c.font=`600 14px ${FONT}`;c.strokeText(t,x,y+18);c.fillStyle=`rgb(${SEA})`;c.fillText(t,x,y+18);c.globalAlpha=1}}
  if(!ui)return;
  // Crosshair, on the pointer or on the center
  const at=ptr&&under(ptr[0],ptr[1]),x=at?ptr[0]:0,y=at?ptr[1]:0,k=at?13:8;
  if(at||!on.some(p=>Math.hypot(p.at[0],p.at[1])<20)){c.strokeStyle=`rgb(${INK})`;c.lineWidth=1.5;c.beginPath();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){c.moveTo(x+a*4,y+b*4);c.lineTo(x+a*k,y+b*k)}c.stroke()}
  const now=performance.now();if(!raf||now-told>70){told=now;ui.name.textContent=at?'Under your pointer':'Center of the globe';ui.pos.textContent=fmt(at||under(0,0))}
}
const over=()=>ptr&&Math.hypot(ptr[0],ptr[1])<R0;
const settled=()=>Math.abs(tx-dx)<.02&&Math.abs(ty-dy)<.02&&Math.abs(tz-z)<.002;
// Resting the mouse on the big globe holds it still, but never during the spin in.
function frame(t){raf=requestAnimationFrame(frame);const d=Math.min(.05,(t-last)/1000||0);last=t;
  if(playing){sweep=(sweep+d*TAU/5)%TAU;if(!drag&&(!ui||clock<3||!over())){if(held>0){held-=d;if(held<=0)home()}else if(near||clock)clock+=d;
    if(greet&&clock>2){greet=false;fly(...BETWEEN)}}}
  if(!drag){if(settled()||calm()){dx=tx;dy=ty;z=tz}else{const k=1-Math.exp(-d*3.4);dx+=(tx-dx)*k;dy+=(ty-dy)*k;z+=(tz-z)*k}}
  draw();if(!playing&&!drag&&settled())stop()}
const stop=()=>{cancelAnimationFrame(raf);raf=0;draw()},go=()=>{if(!raf&&seen&&!document.hidden){last=performance.now();raf=requestAnimationFrame(frame)}};
const tools=()=>{if(ui){ui.zin.setAttribute('aria-disabled',tz>=MAXZ);ui.zout.setAttribute('aria-disabled',tz<=1)}};
const say=t=>{clearTimeout(sayer);if(ui)ui.msg.textContent=t};
const aim=(x,y,k)=>{tx=x;ty=clamp(y,-80-autoLat(clock),80-autoLat(clock));tz=clamp(k,1,MAXZ);held=HOLD;greet=false;tools();go()};
const fly=(lo,la,k)=>{look();aim(dx+wrap(lo-lon),la-autoLat(clock),k)};
const home=()=>{dx=wrap(dx);tx=ty=0;tz=1;held=0;tools();go()};
const visit=i=>{const p=ports[i];ptr=null;fly(p.lo,p.la,2.4);say(i?'West Palm Beach, Florida is our home base in Palm Beach County.':'Marshfield, Massachusetts is our home base on the South Shore.')};
const drop=p=>{const v=vec(p[0],p[1]),d=ports.map(q=>miles(v,q.v)),i=d[1]<d[0]?1:0,n=Math.max(1,Math.round(d[i]));pin=mark('Your pin',p[0],p[1],0);held=HOLD;
  say(`Your pin is about ${n.toLocaleString('en-US')} ${n===1?'mile':'miles'} from ${i?'West Palm Beach':'Marshfield'}. We work with businesses anywhere.`);go();if(!raf)draw()};
const zoom=k=>{if(k>1?tz<MAXZ:tz>1)aim(tx,ty,tz*k<1.05?1:tz*k)};
const spot=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left-b.width/2,e.clientY-b.top-b.height/2]};
const hit=(p,r)=>ports.findIndex(q=>q.at&&Math.hypot(q.at[0]-p[0],q.at[1]-p[1])<r);
const cursor=()=>cv.style.cursor=drag&&(ui||drag.far>5)?'grabbing':!over()?'':!ui||hit(ptr,14)>=0?'pointer':'crosshair';
cv.addEventListener('pointerdown',e=>{if(e.button||drag)return;ptr=spot(e);if(!over()){if(e.pointerType!=='mouse')ptr=null;return}greet=false;tx=dx;ty=dy;tz=z;if(Math.abs(dx)+Math.abs(dy)>.05||z>1.01)held=HOLD;tools();drag={id:e.pointerId,x:e.clientX,y:e.clientY,dx,dy,t:e.timeStamp,t0:e.timeStamp,far:0,vx:0,vy:0};cv.setPointerCapture(e.pointerId);cursor();go()});
cv.addEventListener('pointermove',e=>{if(drag&&e.pointerId!==drag.id)return;if(drag||e.pointerType==='mouse')ptr=spot(e);
  if(drag){const a=e.clientX-drag.x,b=e.clientY-drag.y,q=autoLat(clock);drag.far=Math.max(drag.far,Math.hypot(a,b));
    if(drag.far>5){const nx=drag.dx-a/R/D,ny=clamp(drag.dy+b/R/D,-80-q,80-q),d=Math.max(1,e.timeStamp-drag.t);drag.vx=.6*drag.vx+.4*(nx-dx)/d;drag.vy=.6*drag.vy+.4*(ny-dy)/d;drag.t=e.timeStamp;dx=tx=nx;dy=ty=ny}}
  cursor();if(!raf)draw()});
const up=e=>{if(!drag||e.pointerId!==drag.id)return;const g=drag;drag=null;
  if(e.type==='pointerup'){if(g.far>5){const quick=e.timeStamp-g.t<80&&!still.matches;aim(dx+(quick?clamp(g.vx*260,-70,70):0),dy+(quick?clamp(g.vy*260,-30,30):0),z)}
    else if(!ui)open();
    else{const i=hit(ptr,e.pointerType==='mouse'?14:22),p=under(ptr[0],ptr[1]);i>=0?visit(i):p&&drop(p)}}
  if(e.pointerType!=='mouse')ptr=null;cursor();go()};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('pointerleave',()=>{if(!drag){ptr=null;if(!raf)draw()}});
const label=()=>{if(ui){ui.play.setAttribute('aria-label',playing?'Pause the globe':'Play the globe');ui.icon.setAttribute('d',playing?'M7 4v12M13 4v12':'M6.500 4l9 6-9 6z')}};
if(ui){
  cv.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const q=12/z,k={ArrowLeft:()=>aim(tx-q,ty,tz),ArrowRight:()=>aim(tx+q,ty,tz),ArrowUp:()=>aim(tx,ty+q,tz),ArrowDown:()=>aim(tx,ty-q,tz),'+':()=>zoom(1.6),'=':()=>zoom(1.6),'-':()=>zoom(1/1.6),Enter:()=>drop(under(0,0)),' ':()=>drop(under(0,0)),Escape:()=>{pin=null;home();say('Back to the start.')}}[e.key];
    if(!k)return;e.preventDefault();ptr=null;look();k();if(e.key.startsWith('Arrow')){clearTimeout(sayer);sayer=setTimeout(()=>{ui.msg.textContent='The center of the globe is '+fmt(under(0,0))+'.'},900)}});
  ui.zin.addEventListener('click',()=>zoom(1.6));ui.zout.addEventListener('click',()=>zoom(1/1.6));
  ui.play.addEventListener('click',()=>{playing=!playing;label();if(playing&&held>0)home();playing?go():raf||draw()});
}
label();tools();
new ResizeObserver(size).observe(cv);
// It only runs while it is on screen, and waits until a good part of it shows before it spins in
new IntersectionObserver(e=>{const l=e[e.length-1];seen=l.isIntersecting;near=l.intersectionRatio>=.4;seen?go():stop()},{threshold:[0,.4]}).observe(cv);
document.addEventListener('visibilitychange',()=>document.hidden?stop():go());
if(document.fonts)document.fonts.ready.then(()=>raf||draw());
return{visit,
  welcome(){pin=ptr=null;dx=dy=tx=ty=held=0;z=tz=1;tools();if(still.matches){clock=3;fly(...BETWEEN);return}playing=true;label();clock=0;greet=true;go()},
  peek(on){if(!drag&&!still.matches)on?fly(...BETWEEN):home()}};
}

const $=id=>document.getElementById(id),links=document.querySelectorAll('a[href="#talk"]'),touch=document.querySelector('nav a[href="#talk"]');
// The big one. "Get in touch" at the top right, and every other link to this section, sets it spinning.
const big=$('sonar')&&globe($('sonar'),{name:$('fixname'),pos:$('fixpos'),msg:$('gmsg'),zin:$('gin'),zout:$('gout'),play:$('gplay'),icon:$('gicon')});
if(big){
  // The two home bases listed under it become buttons that fly to them
  document.querySelectorAll('.ports h3').forEach((h,i)=>{const b=document.createElement('button');b.type='button';b.textContent=h.textContent;b.addEventListener('click',()=>big.visit(i));h.replaceChildren(b)});
  links.forEach(a=>a.addEventListener('click',big.welcome));
  $('globe').hidden=false;$('gmsg').textContent+=' Drag the globe to spin it, or click anywhere on it to drop a pin.';$('gmsg').setAttribute('aria-live','polite');
  if(location.hash==='#talk')big.welcome();
}
// The small one in the corner. Drag it to spin it, press it to get in touch. Pointing at "Get in touch" zooms it in on the home bases.
const small=$('orb')&&touch&&globe($('orb'),null,()=>touch.click());
if(small){$('orb').hidden=false;touch.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&small.peek(true));touch.addEventListener('pointerleave',e=>e.pointerType==='mouse'&&small.peek(false))}
})();
