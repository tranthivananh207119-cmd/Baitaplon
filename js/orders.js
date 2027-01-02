import { STORAGE_KEYS, writeJSON, formatVND, getCategoryLabel, getCurrentUser, getProducts, getCart, getOrders, showToast, openConfirmModal } from "./store.js";

const user = getCurrentUser();
const needsGuard = document.getElementById("checkout-form") || document.getElementById("orders-body") || document.getElementById("admin-product-form");
if (needsGuard && !user) {
  showToast("Vui lòng đăng nhập để tiếp tục.", true);
  window.location.href = "login.html";
}

const checkoutForm = document.getElementById("checkout-form");
if (checkoutForm && user) {
  const cart = getCart();
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById("checkout-total").textContent = formatVND(total);
  const nameInput = document.getElementById("co-name");
  if (!nameInput.value) nameInput.value = user.name;
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const currentCart = getCart();
    if (!currentCart.length) return showToast("Giỏ hàng trống!", true);
    const orders = getOrders();
    orders.unshift({ id: "ord-" + Date.now(), userId: user.uid, customerName: nameInput.value.trim(), phone: document.getElementById("co-phone").value.trim(), address: document.getElementById("co-address").value.trim(), items: currentCart, total: currentCart.reduce((s, i) => s + i.price * i.qty, 0), createdAt: new Date().toISOString() });
    writeJSON(STORAGE_KEYS.ORDERS, orders);
    localStorage.removeItem(STORAGE_KEYS.CART);
    showToast("Đặt hàng thành công!");
    window.location.href = "orders.html";
  });
}

const ordersBody = document.getElementById("orders-body");
if (ordersBody && user) {
  const renderOrders = () => {
    const myOrders = getOrders().filter((o) => o.userId === user.uid);
    if (!myOrders.length) return (ordersBody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:32px;color:var(--muted);">Bạn chưa có đơn hàng nào.</td></tr>`);
    ordersBody.innerHTML = myOrders.map((o) => `<tr><td><strong>${o.customerName}</strong></td><td>${o.phone}</td><td style="color:var(--accent);font-weight:600;">${formatVND(o.total)}</td><td>${new Date(o.createdAt).toLocaleDateString("vi-VN")}</td><td><button class="btn btn-danger btn-sm del-order-btn" data-id="${o.id}">Xóa</button></td></tr>`).join("");
    ordersBody.querySelectorAll(".del-order-btn").forEach((btn) => btn.addEventListener("click", () => openConfirmModal("Xóa đơn hàng", "Bạn có chắc chắn muốn xóa đơn hàng này khỏi lịch sử?", () => {
      writeJSON(STORAGE_KEYS.ORDERS, getOrders().filter((o) => o.id !== btn.dataset.id));
      showToast("Đã xóa đơn hàng.");
      renderOrders();
    })));
  };
  renderOrders();
}

const adminForm = document.getElementById("admin-product-form");
const adminBody = document.getElementById("admin-products-body");
if (adminForm && adminBody && user) {
  let editingId = null;
  const resetForm = () => {
    editingId = null;
    adminForm.reset();
    document.getElementById("admin-form-title").textContent = "Thêm / Sửa sản phẩm";
    document.getElementById("admin-save-btn").textContent = "Lưu sản phẩm";
    document.getElementById("admin-cancel-btn").style.display = "none";
  };
  const renderAdmin = () => {
    const myProds = getProducts().filter((p) => p.userId === user.uid);
    if (!myProds.length) return (adminBody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:32px;color:var(--muted);">Chưa có sản phẩm nào do bạn tạo. Hãy thêm sản phẩm mới ở form phía trên!</td></tr>`);
    adminBody.innerHTML = myProds.map((p) => `<tr><td><strong>${p.name}</strong></td><td>${formatVND(p.price)}</td><td>${getCategoryLabel(p.category)}</td><td style="display:flex;gap:8px;"><button type="button" class="btn btn-outline btn-sm edit-prod-btn" data-id="${p.id}">Sửa</button><button type="button" class="btn btn-danger btn-sm del-prod-btn" data-id="${p.id}">Xóa</button></td></tr>`).join("");
    adminBody.querySelectorAll(".edit-prod-btn").forEach((btn) => btn.addEventListener("click", () => {
      const prod = getProducts().find((x) => x.id === btn.dataset.id);
      if (!prod) return;
      editingId = prod.id;
      document.getElementById("p-name").value = prod.name;
      document.getElementById("p-price").value = prod.price;
      document.getElementById("p-category").value = prod.category;
      document.getElementById("p-image").value = prod.image || "";
      document.getElementById("p-desc").value = prod.description || "";
      document.getElementById("admin-form-title").textContent = `Đang chỉnh sửa: ${prod.name}`;
      document.getElementById("admin-save-btn").textContent = "Cập nhật sản phẩm";
      document.getElementById("admin-cancel-btn").style.display = "inline-flex";
    }));
    adminBody.querySelectorAll(".del-prod-btn").forEach((btn) => btn.addEventListener("click", () => openConfirmModal("Xóa sản phẩm", "Sản phẩm này sẽ bị xóa khỏi cửa hàng. Bạn chắc chắn chứ?", () => {
      writeJSON(STORAGE_KEYS.PRODUCTS, getProducts().filter((p) => p.id !== btn.dataset.id));
      if (editingId === btn.dataset.id) resetForm();
      showToast("Đã xóa sản phẩm.");
      renderAdmin();
    })));
  };
  document.getElementById("admin-cancel-btn")?.addEventListener("click", resetForm);
  adminForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const products = getProducts();
    const name = document.getElementById("p-name").value.trim();
    const price = Number(document.getElementById("p-price").value);
    const category = document.getElementById("p-category").value;
    const image = document.getElementById("p-image").value.trim() || `https://placehold.co/600x450/ececec/222222?text=${encodeURIComponent(name.slice(0, 18))}`;
    const description = document.getElementById("p-desc").value.trim();
    if (editingId) {
      const idx = products.findIndex((p) => p.id === editingId);
      if (idx > -1) products[idx] = { ...products[idx], name, price, category, image, description };
      writeJSON(STORAGE_KEYS.PRODUCTS, products);
      showToast("Đã cập nhật sản phẩm!");
    } else {
      products.unshift({ id: "sp-" + Date.now(), userId: user.uid, name, price, category, image, description });
      writeJSON(STORAGE_KEYS.PRODUCTS, products);
      showToast("Đã thêm sản phẩm mới!");
    }
    resetForm();
    renderAdmin();
  });
  renderAdmin();
}