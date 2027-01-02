import { STORAGE_KEYS, FALLBACK_IMG, readJSON, writeJSON, formatVND, getCategoryLabel, getCurrentUser, getProducts, showToast, updateCartBadge } from "./store.js";

function updateAuthUI() {
  const authArea = document.getElementById("auth-area");
  updateCartBadge();
  if (!authArea) return;
  const user = getCurrentUser();
  if (user) {
    authArea.innerHTML = `<a href="orders.html">Đơn hàng</a><button id="logout-btn" class="btn btn-outline btn-sm">Đăng xuất</button>`;
    document.getElementById("logout-btn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      showToast("Đã đăng xuất.");
      window.location.href = "index.html";
    });
  } else {
    authArea.innerHTML = `<a href="login.html" class="btn btn-sm">Đăng nhập</a>`;
  }
}

const featuredEl = document.getElementById("featured-products");
if (featuredEl) {
  const products = getProducts().slice(0, 4);
  featuredEl.innerHTML = products.length
    ? products.map((p) => `<a href="detail.html?id=${p.id}" class="product-card"><img src="${p.image || FALLBACK_IMG}" alt="${p.name}" onerror="this.src='${FALLBACK_IMG}'" /><span class="product-category-tag">${getCategoryLabel(p.category)}</span><div class="product-title">${p.name}</div><div class="product-price">${formatVND(p.price)}</div></a>`).join("")
    : `<div class="state-box">Chưa có sản phẩm nổi bật.</div>`;
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const errEl = document.getElementById("login-error");
    errEl.textContent = "";
    if (!email || !email.includes("@") || password.length < 6) {
      errEl.textContent = "Vui lòng nhập đúng email và mật khẩu (>= 6 ký tự).";
      return;
    }
    const found = readJSON(STORAGE_KEYS.USERS, []).find((u) => u.email === email && u.password === password);
    if (!found) {
      errEl.textContent = "Email hoặc mật khẩu không chính xác. (Bạn có thể đăng ký tài khoản mới!)";
      return;
    }
    writeJSON(STORAGE_KEYS.CURRENT_USER, { uid: found.uid, name: found.name, email: found.email });
    showToast(`Chào mừng ${found.name} quay lại!`);
    window.location.href = "index.html";
  });
}

const registerForm = document.getElementById("register-form");
if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const password = document.getElementById("reg-password").value;
    const confirm = document.getElementById("reg-confirm").value;
    const errEl = document.getElementById("reg-error");
    errEl.textContent = "";
    if (!name || !email.includes("@")) return (errEl.textContent = "Họ tên hoặc email không hợp lệ.");
    if (password.length < 6 || password !== confirm) return (errEl.textContent = "Mật khẩu phải >= 6 ký tự và khớp nhau.");
    const users = readJSON(STORAGE_KEYS.USERS, []);
    if (users.some((u) => u.email === email)) return (errEl.textContent = "Email này đã được đăng ký.");
    const newUser = { uid: "u-" + Date.now(), name, email, password, createdAt: new Date().toISOString() };
    users.push(newUser);
    writeJSON(STORAGE_KEYS.USERS, users);
    writeJSON(STORAGE_KEYS.CURRENT_USER, { uid: newUser.uid, name: newUser.name, email: newUser.email });
    showToast("Đăng ký tài khoản thành công!");
    window.location.href = "index.html";
  });
}

updateAuthUI();