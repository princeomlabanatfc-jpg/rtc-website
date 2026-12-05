
/* ═══ VIDEO CLICK TO PLAY ═══ */
function playRTCVideo(){
  var thumb=document.getElementById('vthumbs');
  var wrap=document.getElementById('vframe-wrap');
  var frame=document.getElementById('rtcVideoFrame');
  if(!frame)return;
  frame.src=frame.getAttribute('data-src');
  if(thumb)thumb.style.display='none';
  if(wrap)wrap.style.display='block';
}


/* ═══ SHOW SCROLL ARROW ON MOBILE ═══ */
(function(){
  function checkArrow(){
    var arrow=document.getElementById('lsScrollArrow');
    if(!arrow)return;
    if(window.innerWidth<=640){arrow.classList.add('show');}
    else{arrow.classList.remove('show');}
  }
  checkArrow();
  window.addEventListener('resize',checkArrow);
})();




'use strict';
/* ═══════════════════════════════════════
   MENU DATA
═══════════════════════════════════════ */
const MD={
  bev:[{n:'Fresh Juices (20+ Varieties)',img:'images/menu/fresh-juices-20-varieties.webp',d:'Orange, Pineapple, Watermelon, Mango, Pomegranate + 15 more',c:'Beverages',i:'🥤'},{n:'Traditional Indian Drinks',img:'images/menu/traditional-indian-drinks.webp',d:'Lassi, Chaas, Thandai, Aam Panna, Jaljeera',c:'Beverages',i:'🥛'},{n:'Premium Mocktails (40+)',img:'images/menu/premium-mocktails-40.webp',d:'Virgin Mojito, Blue Lagoon, Passion Fruit + more',c:'Beverages',i:'🍹'},{n:'Cold Coffee & Shakes',img:'images/menu/cold-coffee-shakes.webp',d:'Chocolate, Vanilla, Hazelnut, Caramel, Oreo',c:'Beverages',i:'☕'}],
  soup:[{n:'Classic Indian Soups',img:'images/menu/classic-indian-soups.webp',d:'Tomato, Sweet Corn, Manchow, Hot & Sour, Coriander',c:'Soups',i:'🥣'},{n:'Cream Soups',img:'images/menu/cream-soups.webp',d:'Mushroom, Broccoli, Spinach, Almond, Pumpkin',c:'Soups',i:'🍲'},{n:'Asian & Continental Soups',img:'images/menu/asian-continental-soups.webp',d:'Thai Coconut, Minestrone, Schezwan Noodle, Dal Shorba',c:'Soups',i:'🥘'}],
  start:[{n:'Paneer Tikka',img:'images/menu/paneer-tikka.webp',d:'Smoky tandoor-grilled cottage cheese with mint chutney',c:'Starters',i:'🔥'},{n:'Hara Bhara Kabab',img:'images/menu/hara-bhara-kabab.webp',d:'Fresh spinach & green pea patties, crispy and flavourful',c:'Starters',i:'🌿'},{n:'Chaat Counter',img:'images/menu/chaat-counter.webp',d:'Dahi puri, pani puri, bhel, sev puri, papdi chaat',c:'Starters',i:'🫙'},{n:'Crispy Spring Rolls',img:'images/menu/crispy-spring-rolls.webp',d:'Golden-fried rolls filled with spiced fresh vegetables',c:'Starters',i:'🥢'},{n:'Veg Momos',img:'images/menu/veg-momos.webp',d:'Steamed & fried dumplings with spicy tomato sauce',c:'Starters',i:'🥟'}],
  salad:[{n:'Fresh Garden Salads',img:'images/menu/fresh-garden-salads.webp',d:'Green, Greek, Caesar Veg, Waldorf, Coleslaw + 15 more',c:'Salads',i:'🥗'},{n:'Indian Chaat Salads',img:'images/menu/indian-chaat-salads.webp',d:'Chana Chaat, Sprout Chaat, Bhel Salad, Corn Salad',c:'Salads',i:'🫙'},{n:'International Salads',img:'images/menu/international-salads.webp',d:'Quinoa, Couscous, Mexican Corn, Thai Papaya',c:'Salads',i:'🌍'}],
  north:[{n:'Paneer Butter Masala',img:'images/menu/paneer-butter-masala.webp',d:'Creamy tomato gravy with fresh cottage cheese',c:'North Indian',i:'🍛'},{n:'Dal Makhani',img:'images/menu/dal-makhani.webp',d:'Slow-cooked black lentils in rich buttery gravy',c:'North Indian',i:'🫕'},{n:'Shahi Paneer',img:'images/menu/shahi-paneer.webp',d:'Royal Mughlai paneer in cashew-onion cream gravy',c:'North Indian',i:'👑'},{n:'Chole Masala',img:'images/menu/chole-masala.webp',d:'Amritsari-style spiced chickpea curry',c:'North Indian',i:'🟡'},{n:'Palak Paneer',img:'images/menu/palak-paneer.webp',d:'Fresh spinach puree with soft cottage cheese',c:'North Indian',i:'🥬'},{n:'Navratan Korma',img:'images/menu/navratan-korma.webp',d:'9 jewels of vegetables in aromatic nutty gravy',c:'North Indian',i:'💎'}],
  guj:[{n:'Undhiyu',img:'images/menu/undhiyu.webp',d:'Traditional Gujarati winter mixed vegetable specialty',c:'Gujarati',i:'🟡'},{n:'Dhokla & Khaman',img:'images/menu/dhokla-khaman.webp',d:'Steamed gram flour delicacies with chutney',c:'Gujarati',i:'🫓'},{n:'Gujarati Thali',img:'images/menu/gujarati-thali.webp',d:'Dal, Kadhi, Shaak, Rotla, Khichdi, Rice, Papad & Dessert',c:'Gujarati',i:'🍽️'}],
  raj:[{n:'Dal Baati Churma',img:'images/menu/dal-baati-churma.webp',d:'Baked wheat balls with 5-lentil dal & sweet churma',c:'Rajasthani',i:'🔴'},{n:'Gatte Ki Sabzi',img:'images/menu/gatte-ki-sabzi.webp',d:'Besan dumplings in spiced yogurt masala gravy',c:'Rajasthani',i:'🫙'},{n:'Kathiyawadi Thali',img:'images/menu/kathiyawadi-thali.webp',d:'Ringan Bateta, Kadhi, Rotla, Khichdi & specials',c:'Rajasthani',i:'🍽️'}],
  south:[{n:'Masala Dosa',img:'images/menu/masala-dosa.webp',d:'Crispy rice crepe with spiced potato filling & chutneys',c:'South Indian',i:'🟢'},{n:'Idli & Medu Vada',img:'images/menu/idli-medu-vada.webp',d:'Steamed rice cakes & crispy lentil donuts with sambar',c:'South Indian',i:'⚪'},{n:'South Indian Thali',img:'images/menu/south-indian-thali.webp',d:'Sambar, rasam, avial, poriyal, rice, chutneys',c:'South Indian',i:'🍽️'}],
  chin:[{n:'Veg Manchurian Gravy',img:'images/menu/veg-manchurian-gravy.webp',d:'Crispy veg balls in tangy Indo-Chinese manchurian sauce',c:'Chinese',i:'🟣'},{n:'Hakka Noodles',img:'images/menu/hakka-noodles.webp',d:'Stir-fried noodles with fresh vegetables',c:'Chinese',i:'🍜'},{n:'Schezwan Fried Rice',img:'images/menu/schezwan-fried-rice.webp',d:'Spicy Sichuan-style rice with colourful vegetables',c:'Chinese',i:'🍚'}],
  cont:[{n:'Live Pasta Station',img:'images/menu/live-pasta-station.webp',d:'Alfredo, Arrabiata, Pesto, Bechamel — all vegetarian',c:'Continental',i:'🍝'},{n:'Mexican Counter',img:'images/menu/mexican-counter.webp',d:'Tacos, Burritos, Nachos, Quesadilla, Falafel Wraps',c:'Continental',i:'🌮'},{n:'Italian Starters',img:'images/menu/italian-starters.webp',d:'Garlic bread, Bruschetta, Stuffed Mushrooms',c:'Continental',i:'🍕'}],
  rice:[{n:'Veg Dum Biryani',img:'images/menu/veg-dum-biryani.webp',d:'Hyderabadi-style aromatic rice with saffron & spices',c:'Rice',i:'🍚'},{n:'Paneer Biryani',img:'images/menu/paneer-biryani.webp',d:'Fragrant basmati rice with cottage cheese & spices',c:'Rice',i:'🫕'},{n:'Kashmiri Pulao',img:'images/menu/kashmiri-pulao.webp',d:'Sweet saffron rice with dry fruits & rose petals',c:'Rice',i:'🌸'}],
  bread:[{n:'Tandoori Breads',img:'images/menu/tandoori-breads.webp',d:'Naan, Garlic Naan, Cheese Naan, Kulcha, Rumali Roti',c:'Breads',i:'🫓'},{n:'Stuffed Parathas',img:'images/menu/stuffed-parathas.webp',d:'Aloo, Paneer, Methi, Cheese, Pudina Paratha & more',c:'Breads',i:'🥙'},{n:'Regional Breads',img:'images/menu/regional-breads.webp',d:'Makki Roti, Bajra Roti, Thepla, Missi Roti, Rotla',c:'Breads',i:'🌾'}],
  des:[{n:'Gulab Jamun',img:'images/menu/gulab-jamun.webp',d:'Soft milk-solid dumplings in rose-saffron sugar syrup',c:'Desserts',i:'🟤'},{n:'Live Jalebi Counter',img:'images/menu/live-jalebi-counter.webp',d:'Crispy spirals fried live & dipped in saffron syrup',c:'Desserts',i:'🔶'},{n:'Rasmalai',img:'images/menu/rasmalai.webp',d:'Soft paneer discs in sweetened saffron-cardamom milk',c:'Desserts',i:'🍮'},{n:'Ice Cream Station',img:'images/menu/ice-cream-station.webp',d:'7 flavours including Kesar Pista, Chocolate & more',c:'Desserts',i:'🍦'},{n:'Chocolate Fountain',img:'images/menu/chocolate-fountain.webp',d:'Premium chocolate cascade with fruits & marshmallows',c:'Desserts',i:'🍫'},{n:'Gajar Halwa',img:'images/menu/gajar-halwa.webp',d:'Slow-cooked carrot pudding with ghee & dry fruits',c:'Desserts',i:'🥕'}]
};
function allItems(){return Object.values(MD).flat();}
const dishSearch = document.getElementById('dish-search');
let menuCategory = 'all';

function renderMenu() {
  const query = dishSearch.value.trim().toLowerCase();
  const categoryItems = menuCategory === 'all' ? allItems() : MD[menuCategory];
  const items = categoryItems.filter(item => [item.n, item.c, item.d].join(' ').toLowerCase().includes(query));
  document.getElementById('menu-count').textContent = items.length
    ? items.length + (items.length === 1 ? ' menu selection' : ' menu selections')
    : 'No matching dishes. Try another search or choose All Items.';
  document.getElementById('mGrid').innerHTML = items.map(item => `
    <article class="menu-card">
      <div class="mim"><span class="dish-symbol" aria-hidden="true">${item.i}</span>
        <img src="${item.img}" alt="" loading="lazy" decoding="async">
      </div>
      <div class="dish-copy"><p>${item.c}</p><h3>${item.n}</h3><span>${item.d}</span></div>
    </article>`).join('');
}

function swTab(category, button) {
  menuCategory = category;
  document.querySelectorAll('#mts button').forEach(tab => {
    tab.classList.toggle('ac', tab === button);
    tab.setAttribute('aria-pressed', String(tab === button));
  });
  renderMenu();
}
dishSearch.addEventListener('input', renderMenu);
swTab('all', document.querySelector('#mts button'));

/* ═══════════════════════════════════════
   TYPEWRITER
═══════════════════════════════════════ */
const TW=['100% Pure Vegetarian · Pan India','1900+ Events · 700+ Menu Items','670K+ Guests Served · Free Tasting Available'];
let twI=0,twC=0,twD=true;
function startTW(){
  const el=document.getElementById('twT');if(!el)return;
  function tick(){
    const l=TW[twI];
    if(twD){if(twC<l.length){el.textContent=l.slice(0,++twC);setTimeout(tick,52);}else{twD=false;setTimeout(tick,2100);}}
    else{if(twC>0){el.textContent=l.slice(0,--twC);setTimeout(tick,27);}else{twD=true;twI=(twI+1)%TW.length;setTimeout(tick,380);}}
  }tick();
}

/* ═══════════════════════════════════════
   HERO SLIDER
═══════════════════════════════════════ */


/* ═══════════════════════════════════════
   CLICK RIPPLE
═══════════════════════════════════════ */
document.addEventListener('click',e=>{
  const r=document.createElement('div');r.className='rip';r.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;width:16px;height:16px`;document.body.appendChild(r);setTimeout(()=>r.remove(),750);
});

/* ═══════════════════════════════════════
   SCROLL
═══════════════════════════════════════ */
const CIRC=2*Math.PI*22;
window.addEventListener('scroll',()=>{
  const pct=scrollY/(document.body.scrollHeight-innerHeight)||0;
  const spb=document.getElementById('spb');if(spb)spb.style.width=(pct*100)+'%';
  const nav=document.getElementById('nav');if(nav)nav.classList.toggle('sc',scrollY>50);
  const sp=document.getElementById('spctN');if(sp)sp.textContent=String(Math.round(pct*100)).padStart(2,'0');

  document.querySelectorAll('.sd').forEach(dot=>{
    const sec=document.getElementById(dot.dataset.s);
    if(sec){const r=sec.getBoundingClientRect();dot.classList.toggle('ac',r.top<innerHeight*.6&&r.bottom>innerHeight*.4);}
  });
  // Stats ring + scramble
  const statsEl=document.getElementById('stats');
  if(statsEl){const r=statsEl.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0){statsEl.querySelectorAll('.pfg[data-p]').forEach(el=>{if(!el.dataset.done){el.dataset.done='1';const p=+el.dataset.p/100;setTimeout(()=>el.style.strokeDashoffset=CIRC*(1-p),100);}});statsEl.querySelectorAll('.stn.scr[data-t]').forEach(el=>{if(!el.dataset.done){el.dataset.done='1';scramble(el,+el.dataset.t);}});}}
});

/* NUMBER SCRAMBLE - slow version */

/* ═══════════════════════════════════════
   REVEAL OBSERVER
═══════════════════════════════════════ */
const ro=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');ro.unobserve(e.target);}});},{threshold:.08});
document.querySelectorAll('.rv,.rvl,.rvr,.stg').forEach(el=>ro.observe(el));

/* ═══════════════════════════════════════
   3D TILT PACKAGES
═══════════════════════════════════════ */

/* ═══════════════════════════════════════
   WHY RTC AUTO-SLIDE
═══════════════════════════════════════ */

/* ═══════════════════════════════════════
   TASTING SLIDESHOW
═══════════════════════════════════════ */
let tIdx=0;const tSlides=[document.getElementById('ts0'),document.getElementById('ts1'),document.getElementById('ts2')].filter(Boolean);
if(tSlides.length)setInterval(()=>{tSlides[tIdx].classList.remove('ac');tIdx=(tIdx+1)%tSlides.length;tSlides[tIdx].classList.add('ac');},3200);

/* ═══════════════════════════════════════
   GALLERY FILTER
═══════════════════════════════════════ */
function filterGal(cat,btn){
  document.querySelectorAll('.gfb').forEach(b => {
    b.classList.toggle('ac', b === btn);
    b.setAttribute('aria-pressed', String(b === btn));
  });
  document.querySelectorAll('.gi').forEach(gi=>{
    const show=cat==='all'||gi.dataset.c===cat;
    gi.classList.toggle('hid',!show);
    
  });
}

/* ═══════════════════════════════════════
   NAV / MOBILE / THEME
═══════════════════════════════════════ */
function toggleTheme(){document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';}
const mobileNav = document.getElementById('mm');
const menuButton = document.getElementById('burg');
function setMobileNav(open) {
  mobileNav.inert = !open;
  mobileNav.classList.toggle('op', open);
  menuButton.classList.toggle('op', open);
  menuButton.setAttribute('aria-expanded', String(open));
}
for (const link of document.querySelectorAll('#mm a[href^="#"], #nav a[href^="#"], #sn a[href^="#"]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;
    event.preventDefault();
    closeMob();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    section.tabIndex = -1;
    section.focus({preventScroll:true});
    section.scrollIntoView({block:'start', behavior:'instant'});
  });
}
function toggleMob() { setMobileNav(mobileNav.inert); }
function closeMob() { setMobileNav(false); }
mobileNav.addEventListener('keydown', event => {
  if (event.key === 'Escape') menuButton.focus();
});
document.addEventListener('focusin', event => {
  if (!mobileNav.inert && !mobileNav.contains(event.target) && event.target !== menuButton) closeMob();
});
matchMedia('(max-width: 768px)').addEventListener('change', closeMob);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMob();document.getElementById('cwin')?.classList.remove('op');}});

/* ═══════════════════════════════════════
   AUDIO TOGGLE
═══════════════════════════════════════ */
/* toggleAudio removed v19 */

/* ═══════════════════════════════════════
   CHATBOT
═══════════════════════════════════════ */
/* ═══════════════════════════════════════
   CHATBOT – exact V4 Ultimate
═══════════════════════════════════════ */
function toggleChat(){
  const w=document.getElementById('cwin');w.classList.toggle('op');
  if(w.classList.contains('op')&&!document.getElementById('cmsgs').children.length)addBot(getBotReply('hello'));
  if(w.classList.contains('op'))setTimeout(()=>{const i=document.getElementById('cinp');if(i)i.focus();},400);
}
function getBotReply(msg){
  const m=msg.toLowerCase();
  if(['hello','hi','hey','namaste','good'].some(g=>m.includes(g)))return `Namaste! 🙏 Welcome to RTC Catering!\n\nAsk me about:\n🎊 Wedding Packages\n💰 Pricing\n🍽️ Free Tasting\n🔥 Live Counters\n📞 +91 98250 95714`;
  if(['wedding','shaadi','vivah','marriage'].some(g=>m.includes(g)))return `💍 Wedding Packages:\n\n• Platinum – ₹1699 (3 Live Counters)\n• Diamond – ₹1499\n• Gold – ₹1299 ⭐ Popular\n• Silver – ₹1099\n• Regular – ₹899\n\n✅ All 100% vegetarian!`;
  if(['price','cost','rate','how much','package','budget'].some(g=>m.includes(g)))return `💰 Packages:\nRegular ₹899 | Silver ₹1099\nGold ₹1299⭐ | Diamond ₹1499\nPlatinum ₹1699\n\nAll 100% veg & customisable!`;
  if(['tasting','taste','free','sample'].some(g=>m.includes(g)))return `🍽️ FREE TASTING available!\n\n• Prior appointment required\n• For weddings & large events\n• Sample from 700+ veg menu\n\n📞 98250 95714`;
  if(['contact','phone','call','number','whatsapp'].some(g=>m.includes(g)))return `📞 RTC Contacts:\n\n+91 98250 95714\n+91 98980 77416\nroccothecatering2019@gmail.com\n📸 Instagram: @rtc_since_2014`;
  if(['gujarati','dhokla','undhiyu'].some(g=>m.includes(g)))return `🟡 Gujarati Specialties:\nUndhiyu • Kadhi • Dhokla • Khaman • Khandvi • Patra • Shrikhand • Thali + 30 more!\n\n🌱 Jain menu also available!`;
  if(['live','counter','station'].some(g=>m.includes(g)))return `🔥 15 Live Counters:\nItalian · Chinese · Mexican · Thai · Hungarian · Wraps · Pizza · Mongolian · BBQ · Amritsari · Mughlai · Jalebi · Chaat · Mocktail · Ice Cream Roll!`;
  if(['jain','no onion','no garlic'].some(g=>m.includes(g)))return `🌱 Complete Jain Menus!\n✅ No onion, no garlic, no roots\n✅ All cuisines available in Jain\n✅ Separate preparation`;
  if(['book','booking','reserve','inquiry'].some(g=>m.includes(g)))return `📅 Ready to Book?\n\nFill the inquiry form on this page or:\n📞 +91 98250 95714\n💬 wa.me/919825095714\n\nWe respond within 24 hours!`;
  return `Thank you! 🙏\nAsk about: Packages · Pricing · Menu · Tasting · Live Counters\nOr call: +91 98250 95714`;
}
function addBot(txt){
  const ms=document.getElementById('cmsgs');
  const d=document.createElement('div');d.className='cm bot';
  d.innerHTML='<div class="cmb"><span class="tydot"></span><span class="tydot"></span><span class="tydot"></span></div>';
  ms.appendChild(d);ms.scrollTop=ms.scrollHeight;
  setTimeout(()=>{d.innerHTML=`<div class="cmb">${txt.replace(/\n/g,'<br>')}</div><span class="cmt">Just now</span>`;ms.scrollTop=ms.scrollHeight;},900);
}
function addUser(txt){
  const ms=document.getElementById('cmsgs');
  const d=document.createElement('div');d.className='cm usr';
  d.innerHTML='<div class="cmb"></div><span class="cmt">You</span>';
  d.firstElementChild.textContent=txt;
  ms.appendChild(d);ms.scrollTop=ms.scrollHeight;
}
function sendC(){const i=document.getElementById('cinp');const t=i.value.trim();if(!t)return;addUser(t);i.value='';setTimeout(()=>addBot(getBotReply(t)),300);}
function qm(t){addUser(t);setTimeout(()=>addBot(getBotReply(t)),300);}
/* aliases for any stray inline calls */
function sendChat(){sendC();}
function qSend(t){qm(t);}

/* ═══════════════════════════════════════
   TOAST
═══════════════════════════════════════ */
function showToast(msg,dur=4000){const t=document.getElementById('tst'),m=document.getElementById('tstM');if(!t||!m)return;m.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),dur);}

/* ═══════════════════════════════════════
   CONFETTI
═══════════════════════════════════════ */
function launchConfetti(count=70){
  const colors=['#D4AA50','#FFE980','#9A7420','#F5D878','#fff'];
  for(let i=0;i<count;i++){
    const c=document.createElement('div');c.className='cf';
    c.style.cssText=`left:${Math.random()*100}vw;top:-10px;width:${6+Math.random()*6}px;height:${6+Math.random()*6}px;background:${colors[i%colors.length]};border-radius:${Math.random()>.5?'50%':'2px'};transform:rotate(${Math.random()*360}deg);animation-delay:${Math.random()*.8}s;animation-duration:${2.5+Math.random()*1.5}s`;
    document.body.appendChild(c);setTimeout(()=>c.remove(),4500);
  }
}

/* ═══════════════════════════════════════
   FORM UTILS
═══════════════════════════════════════ */
function shakeEl(el){el.classList.remove('ie');void el.offsetWidth;el.classList.add('ie');setTimeout(()=>el.classList.remove('ie'),600);}

const inquiryForm = document.getElementById('fInner');
const inquiryReview = document.getElementById('inquiry-review');
const whatsAppLink = document.getElementById('inquiry-whatsapp');
const inquiryValue = id => document.getElementById(id).value.trim();


inquiryForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('fN');
  const phone = document.getElementById('fP');
  name.setCustomValidity(name.value.trim() ? '' : 'Enter your name.');
  const digits = phone.value.replace(/[\s().+-]/g, '');
  phone.setCustomValidity(/^\d{7,15}$/.test(digits) ? '' : 'Enter a phone number with 7 to 15 digits.');
  if (!inquiryForm.reportValidity()) return;

  const notes = inquiryValue('fM');

  const details = [
    ['Name', inquiryValue('fN')], ['Phone', inquiryValue('fP')], ['Email', inquiryValue('fE')],
    ['Event', inquiryValue('fEv')], ['Guests', inquiryValue('fG')], ['Date', inquiryValue('fD')],
    ['Package', inquiryValue('fPk')], ['Notes', notes]
  ];
  const message = ['RTC catering inquiry', ...details.filter(([,value]) => value).map(([label,value]) => label + ': ' + value)].join('\n');

  document.getElementById('inquiry-summary').textContent = message;
  whatsAppLink.href = 'https://wa.me/919825095714?text=' + encodeURIComponent(message);
  inquiryForm.hidden = true;
  inquiryReview.hidden = false;
  document.getElementById('edit-inquiry').hidden = false;
  document.getElementById('review-title').focus();
});

inquiryForm.addEventListener('input', event => event.target.setCustomValidity(''));
function editInquiry() {
  inquiryReview.hidden = true;
  inquiryForm.hidden = false;
  document.getElementById('fN').focus();
}
document.getElementById('edit-inquiry').addEventListener('click', editInquiry);

function selPkg(pkg){if(inquiryForm.hidden) editInquiry();const el=document.getElementById('fPk');if(el)el.value=pkg;document.getElementById('inquiry').scrollIntoView({behavior:'smooth'});showToast(`${pkg.split(' ')[0]} package selected! ✦`);}

function sendEmail(){
  const s=(document.getElementById('eSub').value||'Event Inquiry – RTC Catering').trim();
  const m=document.getElementById('eMsg');
  if(!m.value.trim()){shakeEl(m);showToast('Please write your message.');return;}
  window.location.href=`mailto:roccothecatering2019@gmail.com?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(m.value+'\n\n--- Sent via RTC Website')}`;
  launchConfetti(40);showToast('✅ Email client opened! Message ready to send.',5000);
}

/* ═══════════════════════════════════════
   MAGNETIC BUTTONS
════════════════════════════
/* FIX 11: EMOJI CYCLING IN EVENTS */
(function(){
  const wraps=document.querySelectorAll('.fci-wrap[data-emojis]');
  wraps.forEach(w=>{
    try{
      const emojis=JSON.parse(w.dataset.emojis);let idx=0;
      setInterval(()=>{idx=(idx+1)%emojis.length;w.textContent=emojis[idx];},1800);
    }catch(e){}
  });
})();

/* FIX 8b: SLOW SCRAMBLE – longer duration */
function scramble(el,target){
  let f=0;const frames=110;
  const iv=setInterval(()=>{
    f++;
    if(f<frames){el.textContent=Math.floor((f/frames)*target);}
    else{el.textContent=target;clearInterval(iv);}
  },28);
}

/* FAQ ACCORDION */
function toggleFAQ(btn){
  const item=btn.parentElement;
  const wasOpen=item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(x=>x.classList.remove('open'));
  if(!wasOpen)item.classList.add('open');
}
function filterFAQ(cat,btn){
  document.querySelectorAll('.faqc').forEach(b=>b.classList.remove('ac'));btn.classList.add('ac');
  document.querySelectorAll('.faq-item').forEach(item=>{
    if(cat==='all'||item.dataset.cat===cat)item.classList.remove('faq-hidden');
    else item.classList.add('faq-hidden');
    item.classList.remove('open');
  });
}
/* FAQ live counter - slow drift + localStorage persistence */
(function(){
  const el=document.getElementById('faqBookCount');if(!el)return;
  const KEY='rtcEvCount',KEY_T='rtcEvCountTs';
  let base=+(localStorage.getItem(KEY)||23);
  const lastTs=+(localStorage.getItem(KEY_T)||0);
  // If returning visitor, add ~1 per 2 hours elapsed (realistic drift)
  const hoursElapsed=Math.floor((Date.now()-lastTs)/7200000);
  if(lastTs&&hoursElapsed>0){base+=hoursElapsed;if(base>150)base=150;}
  el.textContent=base;
  localStorage.setItem(KEY,base);localStorage.setItem(KEY_T,Date.now());
  // Slow increment: roughly 1 every 60-90 seconds (slightly faster)
  setInterval(()=>{
    if(Math.random()>.5&&base<999){
      base++;el.textContent=base;
      localStorage.setItem(KEY,base);localStorage.setItem(KEY_T,Date.now());
    }
  },60000+Math.random()*30000);// 1–1.5 minutes
})();

/* MAGNETIC BUTTONS */
document.querySelectorAll('.bg,.bo').forEach(btn=>{
  btn.addEventListener('mousemove',e=>{
    const r=btn.getBoundingClientRect();
    const x=(e.clientX-r.left-r.width/2)*.25;
    const y=(e.clientY-r.top-r.height/2)*.25;
    btn.style.transform=`translate(${x}px,${y}px)`;
  });
  btn.addEventListener('mouseleave',()=>btn.style.transform='');
});

/* PACKAGE HOVER MOUSE SPOTLIGHT */

/* STATS SCRAMBLE – fix scroll trigger */
(function(){
  const CIRC=2*Math.PI*22;
  window.addEventListener('scroll',()=>{
    const statsEl=document.getElementById('stats');
    if(statsEl){
      const r=statsEl.getBoundingClientRect();
      if(r.top<innerHeight&&r.bottom>0){
        statsEl.querySelectorAll('.pfg[data-p]').forEach(el=>{
          if(!el.dataset.done){el.dataset.done='1';const p=+el.dataset.p/100;setTimeout(()=>el.style.strokeDashoffset=CIRC*(1-p),100);}
        });
        statsEl.querySelectorAll('.stn.scr[data-t]').forEach(el=>{
          if(!el.dataset.done){el.dataset.done='1';scramble(el,+el.dataset.t);}
        });
      }
    }
  });
})();

/* ═══════════════════════════════════════════════
   V21 — COMPLETE JS UPGRADE
═══════════════════════════════════════════════ */

/* ── SCROLL PROGRESS BAR ── */
(function(){
  var bar=document.getElementById('scrollProg');
  if(!bar)return;
  window.addEventListener('scroll',function(){
    var h=document.documentElement,b=document.body;
    var st=h.scrollTop||b.scrollTop;
    var sh=(h.scrollHeight||b.scrollHeight)-h.clientHeight;
    bar.style.width=(sh>0?(st/sh*100):0)+'%';
  },{passive:true});
})();

/* ── INTERSECTION OBSERVER — section reveal + shimmer + line draw ── */
(function(){
  if(!window.IntersectionObserver)return;
  var revObs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('vis');
        revObs.unobserve(e.target);
      }
    });
  },{threshold:0.12});

  var shimObs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('shimmer');}
      else{e.target.classList.remove('shimmer');}
    });
  },{threshold:0.1});

  var lineObs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('drawn');
        lineObs.unobserve(e.target);
      }
    });
  },{threshold:0.3});

  document.querySelectorAll('.rv,.rvl,.rvr').forEach(function(el){revObs.observe(el);});
  document.querySelectorAll('.sec').forEach(function(el){shimObs.observe(el);});
  document.querySelectorAll('.gold-line-draw').forEach(function(el){lineObs.observe(el);});
})();

/* ── BEFORE/AFTER SLIDER ── */
(function(){
  var wrap=document.getElementById('baWrap');
  var after=document.getElementById('baAfter');
  var slider=document.getElementById('baSlider');
  if(!wrap||!after||!slider)return;

  function setPos(pct){
    pct=Math.max(5,Math.min(95,pct));
    slider.setAttribute('aria-valuenow', String(Math.round(pct)));
    after.style.clipPath='inset(0 '+(100-pct)+'% 0 0)';
    slider.style.left=pct+'%';
  }
  slider.tabIndex = 0;
  slider.setAttribute('role', 'slider');
  slider.setAttribute('aria-label', 'Compare event setup');
  slider.setAttribute('aria-valuemin', '5');
  slider.setAttribute('aria-valuemax', '95');
  slider.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const current = Number(slider.getAttribute('aria-valuenow'));
    setPos(event.key === 'Home' ? 5 : event.key === 'End' ? 95 : current + (event.key === 'ArrowRight' ? 5 : -5));
  });
  setPos(50);

  var dragging=false;
  function getX(e){return e.touches?e.touches[0].clientX:e.clientX;}
  function onMove(e){
    if(!dragging)return;
    e.preventDefault();
    var rect=wrap.getBoundingClientRect();
    var pct=(getX(e)-rect.left)/rect.width*100;
    setPos(pct);
  }
  slider.addEventListener('mousedown',function(){dragging=true;});
  slider.addEventListener('touchstart',function(){dragging=true;},{passive:true});
  wrap.addEventListener('mousemove',onMove);
  wrap.addEventListener('touchmove',onMove,{passive:false});
  window.addEventListener('mouseup',function(){dragging=false;});
  window.addEventListener('touchend',function(){dragging=false;});

  // Auto-animate on first scroll into view
  var animated=false;
  var obs=new IntersectionObserver(function(entries){
    if(entries[0].isIntersecting&&!animated&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      animated=true;
      var p=90,dir=-1;
      var ani=setInterval(function(){
        p+=dir*1.5;
        setPos(p);
        if(p<=15){dir=1;}
        if(p>=85){dir=-1;}
        if(p>=50&&dir==1){setPos(50);clearInterval(ani);}
      },16);
    }
  },{threshold:0.4});
  obs.observe(wrap);
})();

/* ── FAVICON TAB BLINK when user switches tab ── */
(function(){
  var orig=document.title;
  var blink=null;
  var state=false;
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){
      blink=setInterval(function(){
        document.title=state?orig:'\uD83C\uDF7D\uFE0F RTC | Book Now \u2014 Free Tasting!';
        state=!state;
      },1500);
    }else{
      if(blink){clearInterval(blink);blink=null;}
      document.title=orig;state=false;
    }
  });
})();

/* ── CUSTOM 404 CHECK ── */
(function(){
  var path=window.location.pathname;
  var validPaths=['/','/index.html','/rtc-website/','/rtc-website/index.html'];
  if(path&&validPaths.indexOf(path)<0&&path.indexOf('.html')<0&&path.length>1){
    var p=document.getElementById('p404');
    if(p)p.classList.add('show');
  }
})();

function openSEOPage(){ location.href='about.html'; }
function closeSEOPage(){
  var p=document.getElementById('seoPage');
  if(p){p.style.display='none';document.body.style.overflow='';}
}


document.querySelectorAll('.faq-q').forEach(question => {
  question.tabIndex = 0;
  question.setAttribute('role', 'button');
  const item = question.parentElement;
  const update = () => question.setAttribute('aria-expanded', String(item.classList.contains('open')));
  new MutationObserver(update).observe(item, {attributes:true, attributeFilter:['class']});
  update();
  question.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); question.click(); }
  });
});
