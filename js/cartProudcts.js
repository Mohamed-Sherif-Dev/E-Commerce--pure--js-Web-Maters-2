

// DOM hooks (guard in case elements don't exist on this page)
const allProducts = document.querySelector(".products");
const allfavorites = document.querySelector(".favorites"); // (unused here but kept)
const totalPriceEl = document.querySelector(".total .totalPrice");

// --- Storage keys & helpers ---
const CART_KEY = "proudectInCart"; // keep original misspelling for compatibility
const toNumber = (v) => Number(v) || 0;
const getQty = (id) => +(localStorage.getItem(`quantity-${id}`) || 1);
const setQty = (id, q) => localStorage.setItem(`quantity-${id}`, String(q));

const readCart = () => {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); }
  catch { return []; }
};
const writeCart = (arr) => localStorage.setItem(CART_KEY, JSON.stringify(arr));

// Recompute total from current cart + per-item quantities
const recomputeTotal = () => {
  const items = readCart();
  let total = 0;
  items.forEach((it) => {
    const price = toNumber(it.salePrice); // salePrice comes as string
    total += price * getQty(it.id);
  });
  localStorage.setItem("totalPrice", String(total));
  if (totalPriceEl) totalPriceEl.textContent = total;
  return total;
};

// --- Initial draw if cart exists ---
const cartOnLoad = readCart();
if (cartOnLoad.length) drawProudectCart(cartOnLoad);
recomputeTotal();

// =============================
// UI render
// =============================
function drawProudectCart(products) {
  if (!allProducts) return;
  const html = products.map((item) => {
    const quantity = getQty(item.id);
    return `
      <div id="product-${item.id}" class="product-item col-6 mb-4">
        <div class="card border border-info">
          <div class="row">
            <div class="col-md-4">
              <img class="product-item-img card-img-top ml-3 mt-4" src="${item.imageURL}" alt="Card image">
            </div>
            <div class="col-md-8">
              <div class="product-item-desc card-body pb-0">
                <p class="card-title">Product: ${item.title}.</p>
                <p class="card-text">Category: ${item.category}.</p>
                <p class="color">Color: ${item.color}.</p>
                <p class="card-price">Price: <span><del>${item.price}</del> EGP ${item.salePrice}</span></p>
              </div>

              <div class="product-item-action d-flex justify-content-between align-items-center pr-4 pl-3">
                <button id="remove-btn-${item.id}" class="RemoveFromCartBtn btn btn-primary mb-2 d-inline-block" onClick="removeFromCart(${item.id})">Remove From Cart</button>
                <span class="text-danger mins p-0 m-0" style="font-size:30px; cursor:pointer;" onClick="mins(${item.id}, ${toNumber(item.salePrice)})">-</span>
                <span class="text-success pls p-0 m-0" style="font-size:30px; cursor:pointer;" onClick="pls(${item.id}, ${toNumber(item.salePrice)})">+</span>
                <div class="text-primary" style="font-size:25px" id="quantity-${item.id}">${quantity}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  });
  allProducts.innerHTML = html.join("");
}

// Keep this dataset for favorites section below
const products = [
  { id: 1, title: "oppo reno 7", category: "phone", color: "Black", price: "1120", salePrice: "1000", imageURL: "images/1.jpg" },
  { id: 2, title: "Iphone 14", category: "phone", color: "gray", price: "2120", salePrice: "2000", imageURL: "images/2.jpg" },
  { id: 3, title: "relme", category: "phone", color: "white", price: "3120", salePrice: "3000", imageURL: "images/3.jpg" },
  { id: 4, title: "infinx", category: "smart watch", color: "Blue", price: "4120", salePrice: "4000", imageURL: "images/4.jpg" },
  { id: 5, title: "oppo reno 7", category: "smart watch", color: "Black", price: "1120", salePrice: "1000", imageURL: "images/1.jpg" },
  { id: 6, title: "Iphone 14", category: "smart watch", color: "gray", price: "2120", salePrice: "2000", imageURL: "images/2.jpg" },
  { id: 7, title: "relme", category: "Labtob", color: "white", price: "3120", salePrice: "3000", imageURL: "images/3.jpg" },
  { id: 8, title: "infinx", category: "Labtob", color: "Blue", price: "4120", salePrice: "4000", imageURL: "images/4.jpg" },
  { id: 9, title: "oppo reno 7", category: "Labtob", color: "Black", price: "1120", salePrice: "1000", imageURL: "images/1.jpg" },
  { id: 10, title: "Iphone 14", category: "Air pods", color: "gray", price: "2120", salePrice: "2000", imageURL: "images/2.jpg" },
  { id: 11, title: "relme", category: "Air pods", color: "white", price: "3120", salePrice: "3000", imageURL: "images/3.jpg" },
  { id: 12, title: "infinx", category: "Air pods", color: "Blue", price: "4120", salePrice: "4000", imageURL: "images/4.jpg" },
];

// =============================
// Cart actions
// =============================
function removeFromCart(id) {
  const cart = readCart();
  const idx = cart.findIndex((it) => it.id === id);
  if (idx === -1) return;

  // Remove from cart storage
  cart.splice(idx, 1);
  writeCart(cart);

  // Remove item quantity key
  localStorage.removeItem(`quantity-${id}`);

  // Remove from DOM if exists
  const node = document.getElementById(`product-${id}`);
  if (node) node.remove();

  // Recompute total after removal
  recomputeTotal();
}

function pls(id, salePrice) {
  // Increase quantity for this item only
  const quantityEl = document.getElementById(`quantity-${id}`);
  const current = +(quantityEl?.textContent || 1);
  const next = current + 1;
  if (quantityEl) quantityEl.textContent = String(next);
  setQty(id, next);

  // Recompute total from source-of-truth (prevents drift)
  recomputeTotal();
}

function mins(id, salePrice) {
  const quantityEl = document.getElementById(`quantity-${id}`);
  const current = +(quantityEl?.textContent || 1);

  if (current > 1) {
    const next = current - 1;
    if (quantityEl) quantityEl.textContent = String(next);
    setQty(id, next);
    recomputeTotal();
  } else {
    // If qty would drop below 1, remove item
    removeFromCart(id);
  }
}

// =============================
// Favorites carousel (kept as-is with tiny safety guards)
// =============================
function drawFavData() {
  const favorites = JSON.parse(localStorage.getItem("favorites") || "[]") || [];

  let slides = [];
  let indicators = "";
  let slideContent = "";
  const itemsPerSlide = 3;

  for (let i = 0; i < favorites.length; i++) {
    const favoriteId = favorites[i];
    const item = products.find((p) => p.id === favoriteId);
    if (!item) continue;

    const heartIconClass = "fas";
    slideContent += `
      <div class="col-4">
        <div class="card border border-info pt-3">
          <img class="product-item-img card-img-top m-auto" src="${item.imageURL}" alt="Card image" style="width:80%; height: 150px;">
          <div class="row">
            <div class="product-itm-desc card-body pb-2 pl-4 col-10">
              <p class="card-title">Product: ${item.title}.</p>
              <p class="card-text">Category: ${item.category}.</p>
            </div>
            <div class="product-item-action d-flex justify-content-between mt-4 pt-4 col-2">
              <i id="fav-${item.id}" class="${heartIconClass} fa-heart" onClick="removeFromFavorites(${item.id})"></i>
            </div>
          </div>
        </div>
      </div>
    `;

    if ((i + 1) % itemsPerSlide === 0 || i === favorites.length - 1) {
      slides.push(`
        <div class="carousel-item ${slides.length === 0 ? "active" : ""}">
          <div class="row">${slideContent}</div>
        </div>
      `);

      indicators += `<li data-target="#carouselExampleIndicators" data-slide-to="${slides.length - 1}" class="${slides.length === 0 ? "active" : ""}"></li>`;
      slideContent = "";
    }
  }

  const carouselInner = document.querySelector(".carousel-inner");
  const carouselIndicators = document.querySelector(".carousel-indicators");
  if (carouselInner) carouselInner.innerHTML = slides.join("");
  if (carouselIndicators) carouselIndicators.innerHTML = indicators;
}

drawFavData();

function removeFromFavorites(id) {
  const favorites = JSON.parse(localStorage.getItem("favorites") || "[]") || [];
  const heartIcon = document.getElementById(`fav-${id}`);
  if (heartIcon) {
    heartIcon.classList.remove("fas");
    heartIcon.classList.add("far");
  }

  const idx = favorites.indexOf(id);
  if (idx !== -1) favorites.splice(idx, 1);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  drawFavData();
}