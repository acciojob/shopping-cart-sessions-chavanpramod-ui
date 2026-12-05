// Product data
const products = [
  { id: 1, name: "Product 1", price: 10 },
  { id: 2, name: "Product 2", price: 20 },
  { id: 3, name: "Product 3", price: 30 },
  { id: 4, name: "Product 4", price: 40 },
  { id: 5, name: "Product 5", price: 50 },
];

const CART_STORAGE_KEY = "shoppingCart";

// DOM elements
const productList = document.getElementById("product-list");
const cartList = document.getElementById("cart-list");
const clearCartBtn = document.getElementById("clear-cart-btn");

function getCart() {
  const saved = window.sessionStorage.getItem(CART_STORAGE_KEY);
  if (!saved) return [];
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  window.sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

// Render product list
function renderProducts() {
  if (!productList) return;
  productList.innerHTML = "";

  products.forEach((product) => {
    const li = document.createElement("li");
    li.innerHTML = `${product.name} - $${product.price} <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>`;
    productList.appendChild(li);
  });
}

// Render cart list
function renderCart() {
  if (!cartList) return;
  cartList.innerHTML = "";

  const cart = getCart();
  cart.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price}`;
    li.dataset.id = item.id;
    cartList.appendChild(li);
  });
}

// Add item to cart
function addToCart(productId) {
  const id = Number(productId);
  const product = products.find((p) => p.id === id);
  if (!product) return;

  const cart = getCart();
  cart.push({ id: product.id, name: product.name, price: product.price });
  saveCart(cart);
  renderCart();
}

// Remove item from cart
function removeFromCart(productId) {
  const id = Number(productId);
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
  renderCart();
}

// Clear cart
function clearCart() {
  window.sessionStorage.removeItem(CART_STORAGE_KEY);
  renderCart();
}

if (productList) {
  productList.addEventListener("click", (event) => {
    const btn = event.target.closest(".add-to-cart-btn");
    if (btn) {
      addToCart(btn.dataset.id);
    }
  });
}

if (clearCartBtn) {
  clearCartBtn.addEventListener("click", clearCart);
}

// Initial render
renderProducts();
renderCart();