import { STORAGE_KEYS, FALLBACK_IMG, writeJSON, formatVND, getCategoryLabel, getProducts, getCart, showToast, updateCartBadge } from "./store.js";

function addToCart(product) {
  const cart = getCart();
  const idx = cart.findIndex((item) => item.id === product.id);
  if (idx > -1) cart[idx].qty += 1;
  else cart.push({ id: product.id, name: product.name, price: Number(product.price), image: product.image || FALLBACK_IMG, qty: 1 });
  writeJSON(STORAGE_KEYS.CART, cart);
  updateCartBadge();
  showToast(`Đã thêm "${product.name}" vào giỏ hàng!`);
}

const listEl = document.getElementById("products-list");
if (listEl) {
  const renderProducts = () => {
    const keyword = document.getElementById("search-input").value.toLowerCase().trim();
    const cat = document.getElementById("category-filter").value;
    const sort = document.getElementById("sort-select").value;
    let filtered = getProducts().filter((p) => p.name.toLowerCase().includes(keyword) && (!cat || p.category === cat));
    if (sort === "asc") filtered.sort((a, b) => a.price - b.price);
    if (sort === "desc") filtered.sort((a, b) => b.price - a.price);
    if (!filtered.length) return (listEl.innerHTML = `<div class="state-box">Không tìm thấy sản phẩm phù hợp.</div>`);
    listEl.innerHTML = filtered.map((p) => `<div class="product-card"><a href="detail.html?id=${p.id}"><img src="${p.image || FALLBACK_IMG}" alt="${p.name}" onerror="this.src='${FALLBACK_IMG}'" /></a><span class="product-category-tag">${getCategoryLabel(p.category)}</span><a href="detail.html?id=${p.id}" class="product-title">${p.name}</a><div class="product-price">${formatVND(p.price)}</div><button class="btn btn-sm add-cart-btn" data-id="${p.id}">Thêm vào giỏ</button></div>`).join("");
    listEl.querySelectorAll(".add-cart-btn").forEach((btn) => btn.addEventListener("click", () => {
      const prod = getProducts().find((x) => x.id === btn.dataset.id);
      if (prod) addToCart(prod);
    }));
  };
  renderProducts();
  document.getElementById("search-input")?.addEventListener("input", renderProducts);
  document.getElementById("category-filter")?.addEventListener("change", renderProducts);
  document.getElementById("sort-select")?.addEventListener("change", renderProducts);
}

const detailEl = document.getElementById("product-detail");
if (detailEl) {
  const id = new URLSearchParams(window.location.search).get("id");
  const p = getProducts().find((x) => x.id === id);
  detailEl.innerHTML = !p
    ? `<div class="state-box">Sản phẩm không tồn tại hoặc đã bị xóa.</div>`
    : `<div class="detail-wrap"><img src="${p.image || FALLBACK_IMG}" alt="${p.name}" onerror="this.src='${FALLBACK_IMG}'" /><div><span class="product-category-tag" style="margin-bottom:10px;">${getCategoryLabel(p.category)}</span><h1 style="font-size:1.8rem;">${p.name}</h1><div class="detail-price">${formatVND(p.price)}</div><p style="margin-bottom:24px;color:var(--muted);line-height:1.65;">${p.description || "Đang cập nhật mô tả chi tiết cho sản phẩm này."}</p><button id="detail-add-btn" class="btn">Thêm vào giỏ hàng</button></div></div>`;
  document.getElementById("detail-add-btn")?.addEventListener("click", () => addToCart(p));
}

const cartBody = document.getElementById("cart-body");
const totalEl = document.getElementById("cart-total");
if (cartBody && totalEl) {
  const renderCart = () => {
    const cart = getCart();
    updateCartBadge();
    if (!cart.length) {
      cartBody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:32px;color:var(--muted);">Giỏ hàng đang trống. Hãy chọn thêm sản phẩm nhé!</td></tr>`;
      totalEl.textContent = "0₫";
      return;
    }
    let total = 0;
    cartBody.innerHTML = cart.map((item, idx) => {
      const sub = item.price * item.qty;
      total += sub;
      return `<tr><td><strong>${item.name}</strong></td><td>${formatVND(item.price)}</td><td><div class="qty-box"><button class="minus-btn" data-idx="${idx}">−</button><span>${item.qty}</span><button class="plus-btn" data-idx="${idx}">+</button></div></td><td style="font-weight:600;">${formatVND(sub)}</td><td><button class="btn btn-danger btn-sm remove-btn" data-idx="${idx}">Xóa</button></td></tr>`;
    }).join("");
    totalEl.textContent = formatVND(total);
    cartBody.querySelectorAll(".minus-btn").forEach((b) => (b.onclick = () => { const i = +b.dataset.idx; cart[i].qty > 1 ? (cart[i].qty -= 1) : cart.splice(i, 1); writeJSON(STORAGE_KEYS.CART, cart); renderCart(); }));
    cartBody.querySelectorAll(".plus-btn").forEach((b) => (b.onclick = () => { cart[+b.dataset.idx].qty += 1; writeJSON(STORAGE_KEYS.CART, cart); renderCart(); }));
    cartBody.querySelectorAll(".remove-btn").forEach((b) => (b.onclick = () => { cart.splice(+b.dataset.idx, 1); writeJSON(STORAGE_KEYS.CART, cart); renderCart(); }));
  };
  renderCart();
  document.getElementById("go-checkout-btn")?.addEventListener("click", () => {
    if (!getCart().length) return showToast("Giỏ hàng đang trống!", true);
    window.location.href = "checkout.html";
  });
}