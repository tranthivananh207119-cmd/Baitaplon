export const STORAGE_KEYS = {
  USERS: "minio_demo_users",
  CURRENT_USER: "minio_demo_current_user",
  PRODUCTS: "minio_demo_products",
  CART: "minio_cart",
  ORDERS: "minio_demo_orders"
};

export const FALLBACK_IMG = "https://placehold.co/600x450/f1f3f5/666666?text=OC+Sen+Shop";

export const DEFAULT_PRODUCTS = [
  { id: "sp-1", userId: "demo-owner", name: "Sách: Lối Sống Tối Giản", price: 98000, category: "sach", featured: true, createdAt: 1735700001000, image: "images/958205970_2778747075895447_1177385533637375456_n.png", description: "Cuốn sách nhỏ gọn giúp bạn sắp xếp lại không gian sống, bàn làm việc và tâm trí theo phong cách tối giản Nhật Bản." },
  { id: "sp-2", userId: "demo-owner", name: "Sổ Tay Bìa Kraft A5", price: 65000, category: "phu-kien", featured: true, createdAt: 1735700002000, image: "images/957927311_1487443923536221_5655281945532539225_n.png", description: "Giấy kem chống lóa 100gsm dày dặn, không thấm mực. Phù hợp ghi chép học tập, bullet journal hoặc phác thảo." },
  { id: "sp-3", userId: "demo-owner", name: "Bút Gel Đen 0.5mm (Set 3)", price: 45000, category: "phu-kien", featured: true, createdAt: 1735700003000, image: "https://placehold.co/600x450/2b2b2b/ffffff?text=Set+3+But+Gel", description: "Mực ra đều, khô nhanh không lem tay, thiết kế thân nhám tối giản cho cảm giác cầm thoải mái suốt ngày dài." },
  { id: "sp-4", userId: "demo-owner", name: "Sách: Nghệ Thuật Tập Trung", price: 115000, category: "sach", featured: true, createdAt: 1735700004000, image: "https://placehold.co/600x450/e2e8f0/1a1a1a?text=Nghe+Thuat+Tap+Trung", description: "Phương pháp rèn luyện sự tập trung sâu trong thời đại nhiều xao nhãng, cực kỳ hữu ích cho sinh viên và người đi làm." },
  { id: "sp-5", userId: "demo-owner", name: "Giá Đỡ Điện Thoại Gỗ Sồi", price: 89000, category: "phu-kien", featured: false, createdAt: 1735700005000, image: "https://placehold.co/600x450/dfd3c3/222222?text=Gia+Do+Go+Soi", description: "Gia công từ gỗ sồi tự nhiên phủ dầu bảo vệ, có khe luồn dây sạc gọn gàng, tô điểm cho góc bàn làm việc." },
  { id: "sp-6", userId: "demo-owner", name: "Kẹp Sách Nam Châm Minimal", price: 35000, category: "phu-kien", featured: false, createdAt: 1735700006000, image: "https://placehold.co/600x450/f3d5d4/1a1a1a?text=Kep+Sach+Nam+Cham", description: "Combo 4 kẹp sách nam châm tông màu trung tính, bám chắc trang giấy mà không làm gãy gáy hay quăn mép sách." },
  { id: "sp-7", userId: "demo-owner", name: "Sách: Ghi Chép Thông Minh", price: 129000, category: "sach", featured: false, createdAt: 1735700007000, image: "https://placehold.co/600x450/dbe4ee/1a1a1a?text=Ghi+Chep+Thong+Minh", description: "Hướng dẫn xây dựng hệ thống ghi chú khoa học giúp tăng khả năng ghi nhớ và tư duy liên kết khi nghiên cứu." },
  { id: "sp-8", userId: "demo-owner", name: "Túi Tote Canvas Trơn", price: 79000, category: "phu-kien", featured: false, createdAt: 1735700008000, image: "https://placehold.co/600x450/f0ece3/222222?text=Tui+Tote+Canvas", description: "Vải canvas dày dặn chịu lực tốt, đựng vừa laptop 14 inch và sách vở đi học, kèm ngăn nhỏ đựng chìa khóa." }
];

export function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
  writeJSON(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
}

export function formatVND(num) { return Number(num || 0).toLocaleString("vi-VN") + "₫"; }
export function getCategoryLabel(cat) { return cat === "sach" ? "Sách" : "Phụ kiện"; }
export function getCurrentUser() { return readJSON(STORAGE_KEYS.CURRENT_USER, null); }
export function getProducts() { return readJSON(STORAGE_KEYS.PRODUCTS, []); }
export function getCart() { return readJSON(STORAGE_KEYS.CART, []); }
export function getOrders() { return readJSON(STORAGE_KEYS.ORDERS, []); }

export function showToast(msg, isError = false) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.className = "toast show" + (isError ? " error" : "");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => { el.className = "toast"; }, 2600);
}

let modalConfirmCallback = null;
function ensureModal() {
  if (document.getElementById("confirm-modal")) return;
  const wrap = document.createElement("div");
  wrap.id = "confirm-modal";
  wrap.className = "modal-backdrop";
  wrap.innerHTML = `
    <div class="modal-box">
      <h3 id="modal-title">Xác nhận</h3>
      <p id="modal-message"></p>
      <div class="modal-actions">
        <button id="modal-cancel" class="btn btn-outline btn-sm">Hủy</button>
        <button id="modal-confirm" class="btn btn-danger btn-sm">Xác nhận</button>
      </div>
    </div>`;
  document.body.appendChild(wrap);
  document.getElementById("modal-cancel").addEventListener("click", () => {
    wrap.classList.remove("open");
    modalConfirmCallback = null;
  });
  document.getElementById("modal-confirm").addEventListener("click", () => {
    wrap.classList.remove("open");
    if (typeof modalConfirmCallback === "function") modalConfirmCallback();
    modalConfirmCallback = null;
  });
}

export function openConfirmModal(title, message, onConfirm) {
  ensureModal();
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-message").textContent = message;
  modalConfirmCallback = onConfirm;
  document.getElementById("confirm-modal").classList.add("open");
}

export function updateCartBadge() {
  const badge = document.getElementById("cart-badge");
  if (badge) badge.textContent = getCart().reduce((sum, item) => sum + Number(item.qty || 0), 0);
}