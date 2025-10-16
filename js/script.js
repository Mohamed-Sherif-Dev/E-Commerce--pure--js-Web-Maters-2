
// =============================
//  Network Status Checker
// =============================
const noInternet = document.querySelector(".noInternet");

window.onload = () => {
  if (window.navigator.onLine) {
    noInternet.style.display = "none";
  } else {
    noInternet.style.display = "block";
  }
};


window.addEventListener("online", () => (noInternet.style.display = "none"));
window.addEventListener("offline", () => (noInternet.style.display = "block"));

// =============================
//  Products Rendering
// =============================
const allProducts = document.querySelector(".products");
let AddToCartBtn = document.querySelector(".AddToCartBtn");
let RemoveFromCartBtn = document.querySelector(".RemoveFromCartBtn");

const products = [
  { id: 1, title: "Dell G15-5520", category: "Labtop", color: "Black", price: "36870", salePrice: "36270", imageURL: "images/Labtop1.jpg" },
  { id: 2, title: "Lenovo V15", category: "Labtop", color: "gray", price: "13333", salePrice: "13011", imageURL: "images/Labtop2.jpg" },
  { id: 3, title: "HP Victus", category: "Labtop", color: "Black", price: "47699", salePrice: "47438", imageURL: "images/Labtop3.jpg" },
  { id: 4, title: "Dell Vostro", category: "Labtop", color: "Black", price: "29660", salePrice: "29320", imageURL: "images/Labtop4.jpg" },
  { id: 5, title: "R50i", category: "Earbuds", color: "Black", price: "1699", salePrice: "1399", imageURL: "images/Earbuds1.jpg" },
  { id: 6, title: "R100", category: "Earbuds", color: "White", price: "1600", salePrice: "1499", imageURL: "images/Earbuds.jpg" },
  { id: 7, title: "Life P2", category: "Earbuds", color: "Black", price: "2899", salePrice: "2699", imageURL: "images/Earbuds3.jpg" },
  { id: 8, title: "Life Note E", category: "Earbuds", color: "Black", price: "2485", salePrice: "1600", imageURL: "images/Earbuds4.jpg" },
  { id: 9, title: "Generic", category: "Over Ear", color: "Blue", price: "215", salePrice: "185", imageURL: "images/Over Ear1.jpg" },
  { id: 10, title: "Panduo", category: "smart watch", color: "Green", price: "450", salePrice: "375", imageURL: "images/smartwatch1.jpg" },
  { id: 11, title: "Muktrics", category: "smart watch", color: "Black", price: "400", salePrice: "350", imageURL: "images/smartwatch2.jpg" },
  { id: 12, title: "BigPlayer", category: "smart watch", color: "Brown", price: "730", salePrice: "650", imageURL: "images/smartwatch3.jpg" },
  { id: 13, title: "Samsung Galaxy A34", category: "phone", color: "Awesome Silver", price: "11286", salePrice: "10400", imageURL: "images/phone1.jpg" },
  { id: 14, title: "A24", category: "phone", color: "Black", price: "49900", salePrice: "38090", imageURL: "images/phone2.jpg" },
  { id: 15, title: "Oppo Reno 8T", category: "phone", color: "gray", price: "12793", salePrice: "12445", imageURL: "images/phone3.jpg" },
  { id: 16, title: "Galaxy S22", category: "phone", color: "Green", price: "24299", salePrice: "24899", imageURL: "images/phone4.jpg" },
  { id: 17, title: "Galaxy S22 Ultra", category: "phone", color: "Phantom Black", price: "32800", salePrice: "33400", imageURL: "images/phone5.jpg" },
  { id: 18, title: "Galaxy S21", category: "phone", color: "Light Green", price: "21990", salePrice: "19299", imageURL: "images/phone6.jpg" },
  { id: 19, title: "Galaxy Z Fold5", category: "phone", color: "Light blue", price: "73930", salePrice: "66000", imageURL: "images/phone7.jpg" },
];

function drawData() {
  const pro = products.map((item) => {
    const isFavorite = checkFavorite(item.id);
    const heartIconClass = isFavorite ? "fas" : "far";

    const heightImage =
      item.category === "phone"
        ? "330px"
        : item.category === "smart watch"
        ? "240px"
        : "200px";

    return `
      <div class="product-item col-4 mb-4 p-4">
        <div class="card border border-info pt-3">
          <img class="product-item-img card-img-top m-auto" src="${item.imageURL}" alt="Card image" style="width:80%; height:${heightImage};">
          <div class="product-itm-desc card-body pb-0 pl-4">
            <p class="card-title">Product: ${item.title}.</p>
            <p class="card-text">Category: ${item.category}.</p>
            <p class="color">Color: ${item.color}.</p>
            <p class="card-price">Price: <span><del>${item.price} EGP</del> ${item.salePrice} EGP</span></p>
          </div>
          <div class="product-item-action d-flex justify-content-between pr-4 pl-4">
            <button id="add-btn-${item.id}" class="AddToCartBtn btn btn-primary mb-2" onClick="addTOCartEvent(${item.id})">Add To Cart</button>
            <button id="remove-btn-${item.id}" class="RemoveFromCartBtn btn btn-primary mb-2" onClick="removeFromCart(${item.id})">Remove From Cart</button>
            <i id="fav-${item.id}" class="${heartIconClass} fa-heart" onClick="addFav(${item.id})"></i>
          </div>
        </div>
      </div>
    `;
  });

  allProducts.innerHTML = pro.join("");
}
drawData();

// =============================
//  Cart Logic
// =============================
const badge = document.querySelector(".badge");
const buyProudect = document.querySelector(".buyProudect");
const totalPrice = document.querySelector(".total .totalPrice");
const shoppingCartIcon = document.querySelector(".shoppingCart");
const cartsProudect = document.querySelector(".cartsProudect");

let total = +(localStorage.getItem("totalPrice") || 0);
let addItemStorage = JSON.parse(localStorage.getItem("proudectInCart") || "[]");



const updateCartBadge = () => {
  if (!badge) return;
  const count = addItemStorage.length;
  badge.style.display = count ? "block" : "none";
  badge.textContent = count;
};
updateCartBadge()
const updateTotalPrice = () => {
  let totalVal = 0;
  addItemStorage.forEach((item) => {
    const qty = +(localStorage.getItem(`quantity-${item.id}`) || 1);
    totalVal += +item.salePrice * qty;
  });
  localStorage.setItem("totalPrice", totalVal);
  totalPrice.textContent = `${totalVal} EGP`;
};
updateTotalPrice()

//  Add to Cart
function addTOCartEvent(id) {
  if (!localStorage.getItem("userName")) return (window.location = "login.html");
  const chosenItem = products.find((p) => p.id === id);
  const exists = addItemStorage.some((p) => p.id === id);
  if (exists) return;

  addItemStorage.push(chosenItem);
  localStorage.setItem("proudectInCart", JSON.stringify(addItemStorage));

  drawBuyProudect(chosenItem);
  updateCartBadge();
  updateTotalPrice();

  document.getElementById(`add-btn-${id}`)?.style.setProperty("display", "none");
  document.getElementById(`remove-btn-${id}`)?.style.setProperty("display", "inline-block");
}

//  Remove from Cart
function removeFromCart(id) {
  const index = addItemStorage.findIndex((p) => p.id === id);
  if (index === -1) return;

  addItemStorage.splice(index, 1);
  localStorage.setItem("proudectInCart", JSON.stringify(addItemStorage));

  document.getElementById(`buyProudectItem-${id}`)?.remove();
  document.getElementById(`add-btn-${id}`)?.style.setProperty("display", "inline-block");
  document.getElementById(`remove-btn-${id}`)?.style.setProperty("display", "none");

  updateCartBadge();
  updateTotalPrice();
}

//  Quantity Control
const pls = (id, salePrice) => {
  const quantityEl = document.getElementById(`quantity-${id}`);
  if (!quantityEl) return;
  let quantity = +(quantityEl.textContent || 1);
  quantity++;
  quantityEl.textContent = quantity;
  localStorage.setItem(`quantity-${id}`, quantity);
  updateTotalPrice();
  openCart();
};

const mins = (id, salePrice) => {
  const quantityEl = document.getElementById(`quantity-${id}`);
  if (!quantityEl) return;
  let quantity = +(quantityEl.textContent || 1);
  if (quantity > 1) {
    quantity--;
    quantityEl.textContent = quantity;
    localStorage.setItem(`quantity-${id}`, quantity);
    updateTotalPrice();
  } else {
    removeFromCart(id);
  }
  openCart();
};

const drawBuyProudect = (item) => {
  if (!document.getElementById(`buyProudectItem-${item.id}`)) {
    const quantity = +(localStorage.getItem(`quantity-${item.id}`) || 1);
    buyProudect.innerHTML += `
      <div id="buyProudectItem-${item.id}" class="row my-2 pr-2">
        <span class="col-6">${item.title}</span>
        <span class="col-2" id="quantity-${item.id}">${quantity}</span>
        <span class="text-danger mins col-2" onClick="mins(${item.id},${item.salePrice})">-</span>
        <span class="text-success pls col-2" onClick="pls(${item.id},${item.salePrice})">+</span>
      </div>`;
  }
};

// 🛒 Toggle Cart
shoppingCartIcon.addEventListener("click", openCart);
function openCart() {
  if (!buyProudect.innerHTML) return;
  cartsProudect.style.display =
    cartsProudect.style.display === "block" ? "none" : "block";
}

// =============================
//  Favorites
// =============================
function checkFavorite(itemId) {
  const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
  return favorites.includes(itemId);
}

function addFav(id) {
  if (!localStorage.getItem("userName")) return (window.location = "login.html");
  const heart = document.getElementById(`fav-${id}`);
  if (!heart) return;

  if (heart.classList.contains("far")) {
    heart.classList.replace("far", "fas");
    addToFavorites(id);
  } else {
    heart.classList.replace("fas", "far");
    removeFromFavorites(id);
  }
}

function addToFavorites(itemId) {
  const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
  if (!favorites.includes(itemId)) favorites.push(itemId);
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

function removeFromFavorites(itemId) {
  const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
  const index = favorites.indexOf(itemId);
  if (index !== -1) favorites.splice(index, 1);
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

// =============================
//  Search
// =============================
const search = document.getElementById("search");
const searchOption = document.getElementById("searchOption");
let modeSearch = "title";

searchOption.addEventListener("change", function () {
  modeSearch = this.value === "searchCategory" ? "category" : "title";
  search.placeholder = `Search by ${modeSearch}`;
  search.focus();
  search.value = "";
  drawData();
});

function searchData(value) {
  const filteredProducts = products.filter((item) =>
    item[modeSearch].toLowerCase().includes(value.toLowerCase())
  );

  const pro = filteredProducts.map((item) => {
    const isFavorite = checkFavorite(item.id);
    const heartIconClass = isFavorite ? "fas" : "far";
    const heightImage =
      item.category === "phone"
        ? "330px"
        : item.category === "smart watch"
        ? "240px"
        : "200px";

    return `
      <div class="product-item col-4 mb-4 p-4">
        <div class="card border border-info pt-3">
          <img class="product-item-img card-img-top m-auto" src="${item.imageURL}" alt="Card image" style="width:80%; height:${heightImage};">
          <div class="product-itm-desc card-body pb-0 pl-4">
            <p class="card-title">Product: ${item.title}.</p>
            <p class="card-text">Category: ${item.category}.</p>
            <p class="color">Color: ${item.color}.</p>
            <p class="card-price">Price: <span><del>${item.price} EGP</del> ${item.salePrice} EGP</span></p>
          </div>
          <div class="product-item-action d-flex justify-content-between pr-4 pl-4">
            <button id="add-btn-${item.id}" class="AddToCartBtn btn btn-primary mb-2" onClick="addTOCartEvent(${item.id})">Add To Cart</button>
            <button id="remove-btn-${item.id}" class="RemoveFromCartBtn btn btn-primary mb-2" onClick="removeFromCart(${item.id})">Remove From Cart</button>
            <i id="fav-${item.id}" class="${heartIconClass} fa-heart" onClick="addFav(${item.id})"></i>
          </div>
        </div>
      </div>`;
  });

  allProducts.innerHTML = pro.join("");
}