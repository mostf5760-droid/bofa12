const productsData = [
  {
    name: "تيشيرت NADO",
    price: 120,
    sizes: ["S", "M", "L", "XL"],
    image: "images/tshirt.jpg"
  },
  {
    name: "هودي NADO",
    price: 250,
    sizes: ["M", "L", "XL"],
    image: "images/hoodie.jpg"
  },
  {
    name: "كاب NADO",
    price: 80,
    sizes: ["Free"],
    image: "images/cap.jpg"
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productsDiv = document.getElementById("products");
if (productsDiv) renderProducts(productsData);

function renderProducts(data) {
  productsDiv.innerHTML = "";
  data.forEach(p => {
    productsDiv.innerHTML += `
      <div class="product">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>المقاسات: ${p.sizes.join(" - ")}</p>
        <p class="price">${p.price} د.ل</p>
        <button onclick='addToCart(${JSON.stringify(p)})'>أضف للسلة</button>
      </div>
    `;
  });
}

function addToCart(product) {
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCount();
}

function updateCount() {
  const c = document.getElementById("cart-count");
  if (c) c.innerText = cart.length;
}
updateCount();

/* Filters */
function applyFilters() {
  const size = document.getElementById("sizeFilter").value;
  const price = document.getElementById("priceFilter").value;

  const filtered = productsData.filter(p => {
    const sizeMatch = !size || p.sizes.includes(size);
    const priceMatch =
      !price ||
      (price === "low" ? p.price < 150 : p.price > 150);
    return sizeMatch && priceMatch;
  });

  renderProducts(filtered);
}

/* Cart page */
const cartDiv = document.getElementById("cart-items");
if (cartDiv) {
  cart.forEach(p => {
    cartDiv.innerHTML += `<p>${p.name} - ${p.price} د.ل</p>`;
  });
}

function orderAll() {
  let msg = "طلب من NADO LIBYA:\n\n";
  cart.forEach(p => {
    msg += `${p.name} - ${p.price} د.ل\n`;
  });
  window.open(
    `https://wa.me/218920823042?text=${encodeURIComponent(msg)}`,
    "_blank"
  );
}

/* Auto scroll after splash */
setTimeout(() => {
  const cat = document.getElementById("catalog");
  if (cat) cat.scrollIntoView({ behavior: "smooth" });
}, 3500);

function openAbout() {
  document.getElementById("about").scrollIntoView({ behavior: "smooth" });
}
