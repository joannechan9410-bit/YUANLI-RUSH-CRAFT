/* Hero ring module. Transparent product cutouts are shared from images/01.png through images/06.png. */
(() => {
  'use strict';
  const products = [
    {id:'01',style:'urban',styleLabel:'都會通勤',name:'藺草皮革通勤證件卡套',price:580,alt:'直式淺黃三角藺草編織證件卡套，正面搭配深棕色皮革插卡槽與透明證件窗，頂端裝有銀色金屬鑰匙圈與伸縮扣。',selling:'每日刷卡通勤常在包裡翻找票卡，挺括草編夾層搭配皮革卡槽防折損，附金屬伸縮扣環刷卡更俐落。',collection:'早期隨身票證與錢包草袋（外出趕集收納銅板與紙條的貼身小草袋）。'},
    {id:'02',style:'urban',styleLabel:'都會通勤',name:'AirPods 吸震保護套',price:480,alt:'迷你方型淺黃色三角藺草編織耳機保護套，頂部翻蓋縫有棕褐皮革包邊與金屬登山扣環，底部留有充電孔開槽。',selling:'隨身耳機常滾落或刮傷，三角藺草中空結構具天然吸震與散熱效果，黃銅扣環可穩固扣在背包上。',collection:'早期針線與小物收納草盒（傳統家庭收納零碎針線與鈕扣的緊實草盒）。'},
    {id:'03',style:'street',styleLabel:'街頭潮流',name:'藺草編織手機掛繩夾片',price:520,alt:'細緻交織的米色三角藺草頸掛式手機繩，尾端連接霧面金屬旋轉扣環與深棕皮革墊片，夾片從手機殼底部探出。',selling:'通勤族手拿手機易滑落，編織掛繩貼合頸部透氣不悶汗，搭配金屬轉扣與皮革夾片穩固支撐機身。',collection:'早期農忙繫腰草繩（田間或市集用來捆綁作物、繫掛隨身工具的高韌性草繩）。'},
    {id:'04',style:'street',styleLabel:'街頭潮流',name:'藺草編織手搖飲提袋',price:420,alt:'淺褐與米黃交錯的苑裡三角藺草細密編織飲料提袋，配有深棕色植鞣革提把與黃銅鉚釘，袋身套著透明冰飲杯。',selling:'告別塑膠袋與杯套冷凝水滴濕包包，天然三角藺草快速吸濕透氣，搭配植鞣革提把耐用好握。',collection:'傳統提籃（草籃仔）（早年外出採買與送禮的耐重編織提籃）。'},
    {id:'05',style:'lazy',styleLabel:'慵懶生活',name:'吸汗散熱藺草滑鼠墊',price:780,alt:'矩形淺草色三角藺草編織桌墊與滑鼠墊，邊緣車縫深棕色皮革包邊，表面呈現整齊斜紋草編質感，旁置無線滑鼠。',selling:'長時間滑鼠操作手腕易出汗黏膩，正三角藺草天然涼感吸汗、透氣散熱，皮革包邊防捲曲更服貼桌面。',collection:'傳統藺草涼蓆（草蓆仔）（夏日降溫避暑、順應自然的節能家用品）。'},
    {id:'06',style:'lazy',styleLabel:'慵懶生活',name:'冰飲吸水藺草杯墊',price:360,alt:'圓形天然原色三角藺草編織杯墊，編織紋理呈同心圓放射狀，背面貼合防滑深棕皮革片，上方放著冒著水珠的玻璃冷飲杯。',selling:'冰飲杯底水珠常弄濕辦公桌與文件，三角藺草孔隙快速吸附冷凝水，底部防滑皮革穩固不移位。',collection:'傳統草編墊底圈（草墊仔）（放置熱鍋或水缸隔熱緩衝的草編墊圈）。'}
  ];
  products.forEach(p => p.image = `images/${p.id}.png`);
  window.rushProducts = products;
  const ring = document.querySelector('.hero-ring'), hero = document.querySelector('.hero'), detail = document.querySelector('.hero-detail'), bag = document.querySelector('.cart-trigger');
  let angle = 0, fling = 0, pointer = null, selected = null, suppressTap = false, raf = 0;
  if (!ring || !hero || !detail || !bag) return;
  const step = 360 / products.length, reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const money = n => `NT$ ${n.toLocaleString('zh-TW')}`;
  products.forEach(p => {
    const node = document.createElement('button'); node.type = 'button'; node.className = 'ring-item'; node.dataset.id = p.id; node.setAttribute('aria-label', `查看${p.name}`);
    node.innerHTML = `<img src="${p.image}" alt="${p.alt}" draggable="false"><span aria-hidden="true">${p.id}</span>`;
    node.addEventListener('click', () => { if (!selected && !suppressTap) openDetail(p); }); ring.append(node);
  });
  function layout(){
    const mobile = innerWidth < 560, radius = mobile ? Math.min(innerWidth * .37, 190) : Math.min(innerWidth * .32, 300), tilt = innerWidth < 820 ? 0 : 9;
    [...ring.children].forEach((node,i) => { const a=(i*step+angle-90)*Math.PI/180, y=Math.sin(a);node.style.transform=`translate(-50%,-50%) translate3d(${Math.cos(a)*radius}px,${y*radius*.6}px,${y*80}px) rotateY(${Math.cos(a)*tilt}deg)`;node.style.zIndex=String(Math.round((y+1)*10)); });
  }
  let lastFrame = performance.now();
  function animate(now){const elapsed=Math.min(now-lastFrame,40);lastFrame=now;if(!pointer&&!selected&&!reduced){angle+=(step/4200)*elapsed;fling*=Math.pow(.94,elapsed/16.67);if(Math.abs(fling)>.002)angle+=fling*elapsed/16.67;layout()}raf=requestAnimationFrame(animate)}
  ring.addEventListener('pointerdown',e=>{if(selected)return;pointer={id:e.pointerId,x:e.clientX,last:e.clientX,moved:false,time:performance.now()};e.target.setPointerCapture?.(e.pointerId)});
  ring.addEventListener('pointermove',e=>{if(pointer?.id!==e.pointerId)return;const dx=e.clientX-pointer.last;if(Math.abs(e.clientX-pointer.x)>5)pointer.moved=true;angle+=dx*.22;fling=dx*.22;pointer.last=e.clientX;pointer.time=performance.now();layout()});
  const endDrag=e=>{if(pointer?.id===e.pointerId){suppressTap=pointer.moved;pointer=null;if(suppressTap)setTimeout(()=>{suppressTap=false},100)}};ring.addEventListener('pointerup',endDrag);ring.addEventListener('pointercancel',endDrag);
  function openDetail(p){selected=p;hero.classList.add('is-detail');const node=ring.querySelector(`[data-id="${p.id}"]`);node.classList.add('is-focused');detail.innerHTML=`<button class="detail-close" type="button" aria-label="關閉商品詳情">×</button><p class="detail-style">${p.styleLabel.toUpperCase()} / PIECE ${p.id}</p><h2>${p.name}</h2><p class="detail-price">${money(p.price)}</p><p class="detail-copy">${p.selling}</p><div class="detail-collection"><b>FROM MUSEUM ARCHIVE / 館藏對照</b>${p.collection}</div><button class="button-gold detail-add" type="button">加入購物袋 →</button>`;detail.querySelector('.detail-close').onclick=closeDetail;detail.querySelector('.detail-add').onclick=e=>{const rect=e.currentTarget.getBoundingClientRect();window.dispatchEvent(new CustomEvent('addToCart',{detail:{id:p.id,x:rect.left+rect.width/2,y:rect.top+rect.height/2}}));closeDetail()};}
  function closeDetail(){if(!selected)return;hero.classList.remove('is-detail');ring.querySelector('.is-focused')?.classList.remove('is-focused');detail.replaceChildren();selected=null;layout()}
  addEventListener('resize',layout);layout();raf=requestAnimationFrame(animate);document.addEventListener('visibilitychange',()=>{lastFrame=performance.now()});
})();
