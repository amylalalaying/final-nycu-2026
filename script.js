const products = [
  {id: 1,
    name: "日式照燒雞腿便當",
    shop: "禾日食堂",
    category: "便當",
    price: 75,
    original: 120,
    remaining: 6,
    time: "今日 19:30 前取餐",
    image: "images/照燒便當.jpg",
    badge: "人氣惜食",
    desc: "主餐、時蔬與米飯，當日新鮮製作。"},
  {id: 2,
    name: "手作可頌驚喜袋",
    shop: "小日子烘焙坊",
    category: "麵包甜點",
    price: 60,
    original: 100,
    remaining: 4,
    time: "今日 20:00 前取餐",
    image: "images/麵包.jpg",
    badge: "惜食盲盒",
    desc: "內含 2–3 款當日麵包，口味隨機。"},
  
    {id: 3,
    name: "校園講座健康餐盒",
    shop: "人社院活動供餐",
    category: "活動餐盒",
    price: 65,
    original: 100,
    remaining: 8,
    time: "今日 18:30 前取餐",
    image: "images/健康便當2.jpg",
    badge: "活動剩食",
    desc: "活動未拆封餐盒，附主食與蔬菜配菜。"},
  
    {id: 4,
    name: "田園蔬食雙拼餐",
    shop: "綠日蔬食",
    category: "蔬食",
    price: 70,
    original: 110,
    remaining: 3,
    time: "今日 19:00 前取餐",
    image: "images/蔬食.jpg",
    badge: "蔬食推薦",
    desc: "季節時蔬搭配豆製品，清爽均衡。"},
 
    { id: 5,
    name: "香煎豬排經典便當",
    shop: "好好便當",
    category: "便當",
    price: 80,
    original: 130,
    remaining: 5,
    time: "今日 20:00 前取餐",
    image: "images/便當.jpg",
    badge: "限量供應",
    desc: "香煎豬排搭配三樣家常配菜。"},
  
    {id: 6,
    name: "下午茶甜點分享盒",
    shop: "午後甜室",
    category: "麵包甜點",
    price: 55,
    original: 90,
    remaining: 2,
    time: "今日 18:00 前取餐",
    image: "images/點心.jpg",
    badge: "最後 2 份",
    desc: "當日甜點組合，適合與朋友一起分享。"}
]
let activeCategory = "全部";
let cart = [];

const money = n => `$${n.toLocaleString("zh-TW")}`;
const productGrid = document.getElementById("productGrid");

function renderProducts(){
  const keyword = document.getElementById("searchInput").value.trim().toLowerCase();
  const filtered = products.filter(p => (activeCategory === "全部" || p.category === activeCategory) &&
    [p.name,p.shop,p.desc,p.category].join(" ").toLowerCase().includes(keyword));
  productGrid.innerHTML = filtered.map(p => `
    <div class="col-sm-6 col-lg-4">
      <article class="food-card">
        <div class="food-photo">
          <img
            class="food-image"
            src="${p.image || ''}"
            alt="${p.name}"
            loading="lazy"
            onerror="this.classList.add('image-unavailable'); this.removeAttribute('src');"
          >
          <span class="food-badge">${p.badge}</span>
          <span class="food-remaining">剩餘 ${p.remaining} 份</span>
        </div>
        <div class="food-info">
          <div class="food-shop">${p.shop} ・ ${p.category}</div>
          <h3 class="food-title">${p.name}</h3><p class="food-desc">${p.desc}</p>
          <div class="food-meta">◷ ${p.time}</div>
          <div class="price-row"><div><span class="price-now">${money(p.price)}</span><span class="price-old">${money(p.original)}</span></div>
          <button class="add-btn" aria-label="加入${p.name}" onclick="addToCart(${p.id})">＋</button></div>
        </div>
      </article>
    </div>`).join("");
  document.getElementById("emptyState").classList.toggle("d-none", filtered.length !== 0);
}

function showToast(message){
  document.getElementById("toastMessage").textContent = message;
  bootstrap.Toast.getOrCreateInstance(document.getElementById("liveToast")).show();
}
function addToCart(id){
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if(existing) existing.qty++;
  else cart.push({...product,qty:1});
  renderCart(); showToast(`「${product.name}」已加入購物袋！`);
}
function changeQty(id,delta){
  const item = cart.find(p => p.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) cart = cart.filter(p => p.id !== id);
  renderCart();
}
function removeItem(id){cart = cart.filter(p => p.id !== id);renderCart();}
function subtotal(){return cart.reduce((sum,item)=>sum+item.price*item.qty,0);}
function renderCart(){
  const count = cart.reduce((sum,item)=>sum+item.qty,0);
  document.getElementById("cartCount").textContent = count;
  const container = document.getElementById("cartItems");
  if(!cart.length){
    container.innerHTML = `<div class="empty-cart"><div>🧺</div><strong>購物袋還是空的</strong><p class="small mt-2">去惜食市集找找今天的好食物吧！</p></div>`;
  }else{
    container.innerHTML = cart.map(item=>`<div class="cart-line">
      <div class="cart-emoji"><img src="${item.image || ''}" alt="${item.name}" onerror="this.style.display='none'"></div><div class="cart-line-info">
      <strong>${item.name}</strong><small>${money(item.price)} / 份</small>
      <div class="qty-controls"><button onclick="changeQty(${item.id},-1)" aria-label="減少數量">−</button><span>${item.qty}</span><button onclick="changeQty(${item.id},1)" aria-label="增加數量">＋</button><button class="remove-btn ms-2" onclick="removeItem(${item.id})">移除</button></div>
      </div><strong>${money(item.price*item.qty)}</strong></div>`).join("");
  }
  document.getElementById("cartSubtotal").textContent = money(subtotal());
  const fee = cart.length ? 0 : 0;
  document.getElementById("deliveryFee").textContent = money(fee);
  document.getElementById("cartTotal").textContent = money(subtotal()+fee);
}
function updateCheckoutTotal(){
  const fee = Number(document.getElementById("pickupMethod").value);
  const donation = document.getElementById("donateCheck").checked ? 20 : 0;
  document.getElementById("checkoutTotal").textContent = money(subtotal()+fee+donation);
}

document.getElementById("filterList").addEventListener("click",e=>{
  const btn=e.target.closest("[data-category]"); if(!btn)return;
  activeCategory=btn.dataset.category;
  document.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active",b===btn));
  renderProducts();
});
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("openCart").addEventListener("click",()=>bootstrap.Offcanvas.getOrCreateInstance(document.getElementById("cartPanel")).show());
document.getElementById("checkoutBtn").addEventListener("click",()=>{
  if(!cart.length){showToast("購物袋目前沒有餐點喔！");return;}
  bootstrap.Offcanvas.getOrCreateInstance(document.getElementById("cartPanel")).hide();
  updateCheckoutTotal(); bootstrap.Modal.getOrCreateInstance(document.getElementById("checkoutModal")).show();
});
document.getElementById("pickupMethod").addEventListener("change",updateCheckoutTotal);
document.getElementById("donateCheck").addEventListener("change",updateCheckoutTotal);
document.getElementById("confirmOrder").addEventListener("click",()=>{
  const name=document.getElementById("customerName").value.trim();
  if(!name){showToast("請先填寫聯絡稱呼。");return;}
  if(!cart.length){showToast("購物袋目前沒有餐點喔！");return;}
  const orderNo="FS"+Math.floor(100000+Math.random()*900000);
  bootstrap.Modal.getOrCreateInstance(document.getElementById("checkoutModal")).hide();
  cart=[];renderCart();document.getElementById("customerName").value="";document.getElementById("donateCheck").checked=false;
  showToast(`預訂成功！訂單編號 ${orderNo}。這是前端展示，不會實際成立訂單。`);
});
document.getElementById("partnerForm").addEventListener("submit",e=>{
  e.preventDefault();bootstrap.Modal.getOrCreateInstance(document.getElementById("partnerModal")).hide();
  e.target.reset();showToast("已收到合作意願！（展示版不會實際傳送資料）");
});
renderProducts();renderCart();


/* =========================
   1. 滑鼠移動：首頁卡片立體效果
========================= */

const heroCard = document.querySelector(".hero-card");

if (heroCard && window.matchMedia("(hover: hover)").matches) {
  heroCard.addEventListener("mousemove", (event) => {
    const rect = heroCard.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = (x - centerX) / 20;
    const rotateX = (centerY - y) / 20;

    heroCard.style.transform =
      `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  heroCard.addEventListener("mouseleave", () => {
    heroCard.style.transform =
      "perspective(800px) rotateX(0deg) rotateY(0deg)";
  });
}


/* =========================
   2. 滾動進場動畫
========================= */

const revealElements = document.querySelectorAll(
  ".section-heading, .step-card, .impact-item, .cta-box"
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach((element) => {
  revealObserver.observe(element);
});


/* =========================
   3. 首頁數據計數動畫
========================= */

const statNumbers = document.querySelectorAll(".stat strong");

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    const element = entry.target;
    const textNode = Array.from(element.childNodes)
      .find(node => node.nodeType === Node.TEXT_NODE);

    if (!textNode || element.dataset.counted) return;

    const target = parseInt(
      textNode.textContent.replace(/,/g, ""),
      10
    );

    if (isNaN(target)) return;

    element.dataset.counted = "true";

    const duration = 1300;
    const startTime = performance.now();

    function updateNumber(now) {
      const progress = Math.min(
        (now - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(target * eased);

      textNode.textContent = current.toLocaleString("en-US");

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      }
    }

    requestAnimationFrame(updateNumber);
    statObserver.unobserve(element);
  });
}, {
  threshold: 0.6
});

statNumbers.forEach((element, index) => {
  // 5–7 折是區間，不進行數字計數
  if (index !== 1) {
    statObserver.observe(element);
  }
});


/* =========================
   4. 葉片點擊互動
========================= */

document.querySelectorAll(".leaf").forEach((leaf) => {
  leaf.style.cursor = "pointer";

  leaf.addEventListener("click", () => {
    leaf.animate([
      { transform: "rotate(0deg) scale(1)" },
      { transform: "rotate(180deg) scale(1.5)" },
      { transform: "rotate(360deg) scale(1)" }
    ], {
      duration: 650,
      easing: "ease-in-out"
    });
  });
});


/* ===== 活動報名互動 ===== */
document.querySelectorAll(".event-btn").forEach(button => {
  button.addEventListener("click", () => {
    const eventName = button.dataset.event;

    if (button.dataset.joined === "true") {
      button.textContent = "我要參加 →";
      button.dataset.joined = "false";
    } else {
      button.textContent = "✓ 已登記參加";
      button.dataset.joined = "true";
    }
  });
});

/* ===== 留言牆 ===== */
const wishForm = document.getElementById("wishForm");
const wishWall = document.getElementById("wishWall");
const wishCount = document.getElementById("wishCount");

let wishes = JSON.parse(localStorage.getItem("goodFoodWishes") || "[]");

function renderWishes() {
  wishWall.replaceChildren();

  wishCount.textContent = `${wishes.length} 則留言`;

  if (wishes.length === 0) {
    const empty = document.createElement("div");
    empty.className = "wish-empty";
    empty.textContent = "成為第一個留下想法的人吧！";
    wishWall.appendChild(empty);
    return;
  }

  wishes.slice().reverse().forEach((wish, index) => {
    const card = document.createElement("article");
    card.className = "wish-note";

    const type = document.createElement("span");
    type.className = "wish-type";
    type.textContent = wish.type;

    const message = document.createElement("p");
    message.textContent = wish.message;

    const footer = document.createElement("div");
    footer.className = "d-flex justify-content-between align-items-center";

    const name = document.createElement("strong");
    name.textContent = `— ${wish.name}`;

    const like = document.createElement("button");
    like.className = "wish-like";
    like.type = "button";
    like.textContent = `♡ ${wish.likes || 0}`;

    like.addEventListener("click", () => {
      wishes[wishes.length - 1 - index].likes =
        (wishes[wishes.length - 1 - index].likes || 0) + 1;

      localStorage.setItem("goodFoodWishes", JSON.stringify(wishes));
      renderWishes();
    });

    footer.append(name, like);
    card.append(type, message, footer);
    wishWall.appendChild(card);
  });
}

wishForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("wishName").value.trim();
  const type = document.getElementById("wishType").value;
  const message = document.getElementById("wishMessage").value.trim();

  if (!name || !message) return;

  wishes.push({
    name,
    type,
    message,
    likes: 0
  });

  localStorage.setItem("goodFoodWishes", JSON.stringify(wishes));

  wishForm.reset();
  renderWishes();

  const submitButton = wishForm.querySelector("button[type='submit']");
  const originalText = submitButton.textContent;
  submitButton.textContent = "✓ 留言成功！";

  setTimeout(() => {
    submitButton.textContent = originalText;
  }, 1800);
});

renderWishes();

