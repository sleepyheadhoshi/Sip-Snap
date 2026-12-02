var P={coffee:'<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5"/>',
pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
back:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
cookie:'<path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/>'};
function ic(n){return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+P[n]+'</svg>'}
function icons(r){(r||document).querySelectorAll('i[data-i]').forEach(function(e){e.outerHTML=ic(e.dataset.i)})}
var MENU={coffee:{l:'Coffee Corner',i:'coffee',d:'Your daily dose of happiness. Iced coffee: add ₱10.',x:[['Espresso',100],['Americano',120],['Cappuccino',140],['Café Latte',150],['Mocha',160]]},
matcha:{l:'Matcha Collection',i:'leaf',d:'For the love of all things matcha. Creamy and refreshing.',x:[['Classic Matcha Latte',150],['Creamy Matcha',160],['Sea Salt Matcha',170],['Strawberry Matcha',170],['Brown Sugar Matcha',170],['Vanilla Matcha',160],['White Chocolate Matcha',180],['Mango Matcha',170]]},
bites:{l:'Little Bites',i:'cookie',d:'Because every good drink deserves something to go with it.',x:[['Pastries','₱80–₱120'],['Sandwiches','₱150–₱180']]},
snap:{l:'Snap Experience',i:'camera',d:'Strike a pose. Make a memory. Take it home.',x:[['Photobooth Session',200],['Sip & Snap Combo (any coffee + 1 session)',320]]}};
var tabs=document.getElementById('tabs'),panel=document.getElementById('panel');
Object.keys(MENU).forEach(function(k,n){var b=document.createElement('button');b.className='tab';b.setAttribute('role','tab');b.dataset.k=k;b.innerHTML=ic(MENU[k].i)+MENU[k].l;b.onclick=function(){show(k)};tabs.appendChild(b)});
function show(k){var m=MENU[k];tabs.querySelectorAll('.tab').forEach(function(t){t.classList.toggle('on',t.dataset.k===k)});
var h='<h3 style="font-size:1.7rem">'+m.l+'</h3><p>'+m.d+'</p><div class="items">';
m.x.forEach(function(r){h+='<div class="it"><span>'+r[0].replace('&','&amp;')+'</span><span></span><b>'+(typeof r[1]=='number'?'₱'+r[1]:r[1])+'</b></div>'});
panel.innerHTML=h+'</div>';panel.style.animation='none';panel.offsetWidth;panel.style.animation=''}
show('coffee');
function chips(id,a,n){document.getElementById(id).innerHTML=a.map(function(t){return '<span class="chip">'+ic(n)+t+'</span>'}).join('')}
chips('special',['Café and photobooth in one place','Affordable drinks and food','Cozy, Instagram-worthy atmosphere','A fun way to keep memories','Friendly, welcoming service'],'check');
chips('market',['Senior high school and college students','Young professionals','Families','Couples','Groups of friends','Ages 16–35','People living, studying, or working nearby','Customers who love taking and sharing pictures'],'users');
var G=[['+20%','Monthly sales growth',20],['500 / 500','Facebook and Instagram followers in 3 months',50],['1,000','TikTok followers in 6 months',100],['100+','New customers in the first quarter',100],['+15%','Photobooth bookings',15],['80+','Repeat customers every month',80],['4.5/5','Customer satisfaction rating',90],['5+','School and local partners in year one',50]];
document.getElementById('goals').innerHTML=G.map(function(g){return '<div class="goal rv"><div class="v">'+g[0]+'</div><p>'+g[1]+'</p><div class="bar"><i style="max-width:'+g[2]+'%"></i></div></div>'}).join('');
icons();
/* slides */
var slides=[].slice.call(document.querySelectorAll('.slide')),cur=0,nav=document.getElementById('nav'),dots=document.getElementById('dots'),prev=document.getElementById('prev'),next=document.getElementById('next'),prog=document.getElementById('prog'),names=['Home','About','Services','Strategy'];
dots.innerHTML=names.map(function(n,i){return '<button class="dot" data-go="'+i+'" aria-label="S'+(i+1)+' '+n+'"><b>S'+(i+1)+'</b><span>'+n+'</span></button>'}).join('');
var dotEls=[].slice.call(dots.children);
function go(n){n=Math.max(0,Math.min(slides.length-1,n));
slides.forEach(function(s,i){s.classList.toggle('active',i==n);s.classList.toggle('past',i<n);
s.querySelectorAll('.rv').forEach(function(e,k){e.style.transitionDelay=i==n?(150+k*70)+'ms':'0ms';e.classList.toggle('on',i==n)})});
cur=n;slides[n].scrollTop=0;nav.classList.remove('s');
dotEls.forEach(function(d,i){d.classList.toggle('on',i==n)});
prev.disabled=n==0;next.disabled=n==slides.length-1;prog.style.width=(n+1)/slides.length*100+'%';
history.replaceState(null,'','#s'+(n+1))}
slides.forEach(function(s){s.addEventListener('scroll',function(){nav.classList.toggle('s',s.scrollTop>20)},{passive:true})});
document.addEventListener('click',function(e){var t=e.target.closest('[data-go]');if(t){e.preventDefault();go(+t.dataset.go)}});
prev.onclick=function(){go(cur-1)};next.onclick=function(){go(cur+1)};
document.addEventListener('keydown',function(e){var k=e.key;
if(k=='ArrowRight'||k=='PageDown')go(cur+1);else if(k=='ArrowLeft'||k=='PageUp')go(cur-1);else if(k>='1'&&k<='4')go(+k-1)});
var sx=0,sy=0;document.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)go(cur+(dx<0?1:-1))},{passive:true});
var m=location.hash.match(/^#s([1-4])$/);go(m?+m[1]-1:0);
/* tilt */
var t=document.getElementById('tilt');
document.addEventListener('mousemove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;t.style.transform='rotate(3deg) rotateY('+x*14+'deg) rotateX('+-y*14+'deg)'});
/* photobooth */
var strip=document.getElementById('strip'),fl=document.getElementById('flash'),cols=['#c98b52','#8fa97a','#e59aa6','#b07a5a'],ph=['coffee','heart','star','leaf'],cnt=0;
document.getElementById('snapBtn').onclick=function(){
fl.classList.remove('go');fl.offsetWidth;fl.classList.add('go');
if(cnt==0)strip.innerHTML='';
if(cnt>=4){cnt=0;strip.innerHTML=''}
var f=document.createElement('div');f.className='fr';f.style.background='linear-gradient(135deg,'+cols[cnt%4]+',#f4c7b8)';f.innerHTML=ic(ph[cnt%4]);strip.appendChild(f);cnt++};
document.getElementById('resetBtn').onclick=function(){cnt=0;strip.innerHTML='<span class="empty">Your photo strip appears here</span>'};
(function(){var el=document.getElementById('intro'),h=el.querySelector('h1'),done=false;
h.innerHTML='Sip & Snap'.split('').map(function(c,i){return '<span style="animation-delay:'+(.5+i*.07)+'s">'+(c==' '?'&nbsp;':c=='&'?'&amp;':c)+'</span>'}).join('');
document.body.style.overflow='hidden';
function end(){if(done)return;done=true;el.classList.add('out');document.body.style.overflow='';setTimeout(function(){el.remove()},1000)}
setTimeout(function(){el.classList.add('snap')},2000);setTimeout(end,2700);el.onclick=end})();