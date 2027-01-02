export const STORAGE_KEYS = {
  USERS: "minio_demo_users",
  CURRENT_USER: "minio_demo_current_user",
  PRODUCTS: "minio_demo_products",
  CART: "minio_cart",
  ORDERS: "minio_demo_orders"
};

export const FALLBACK_IMG = "https://placehold.co/600x450/f1f3f5/666666?text=OC+Sen+Shop";

export const DEFAULT_PRODUCTS = [
  { id: "sp-1", userId: "demo-owner", name: "Sách: Lối Sống Tối Giản", price: 98000, category: "sach", image: "images/2-13-1024x1024.jpeg", description: "Cuốn sách nhỏ gọn giúp bạn sắp xếp lại không gian sống, bàn làm việc và tâm trí theo phong cách tối giản Nhật Bản." },
  { id: "sp-2", userId: "demo-owner", name: "Sổ Tay Bìa Kraft A5", price: 65000, category: "phu-kien", image: "images/so-tay-lo-xo-13.jpg", description: "Giấy kem chống lóa 100gsm dày dặn, không thấm mực. Phù hợp ghi chép học tập, bullet journal hoặc phác thảo." },
  { id: "sp-3", userId: "demo-owner", name: "Bút Gel Đen 0.5mm (Set 3)", price: 45000, category: "phu-kien", image: "images/184a5f67c29d41e4b764f0579676d455_d5ba66a7c191418c931f94d4732daa05_caac7230ff804315a94c54a22f911113.webp", description: "Mực ra đều, khô nhanh không lem tay, thiết kế thân nhám tối giản cho cảm giác cầm thoải mái suốt ngày dài." },
  { id: "sp-4", userId: "demo-owner", name: "Sách: Nghệ Thuật Tập Trung", price: 115000, category: "sach", image: "images/nghethuattaptrung.png", description: "Phương pháp rèn luyện sự tập trung sâu trong thời đại nhiều xao nhãng, cực kỳ hữu ích cho sinh viên và người đi làm." },
  { id: "sp-5", userId: "demo-owner", name: "Giá Đỡ Điện Thoại Gỗ Sồi", price: 89000, category: "phu-kien", image: "images/1798902501163_337925954587690403_6123847047283120623_7d17748cd06a56ca3d22d2c5846e616a.jpg", description: "Gia công từ gỗ sồi tự nhiên phủ dầu bảo vệ, có khe luồn dây sạc gọn gàng, tô điểm cho góc bàn làm việc." },
  { id: "sp-6", userId: "demo-owner", name: "Kẹp Sách Nam Châm Minimal", price: 35000, category: "phu-kien", image: "images/2027-01-02 221458.png.jpg", description: "Combo 4 kẹp sách nam châm tông màu trung tính, bám chắc trang giấy mà không làm gãy gáy hay quăn mép sách." },
  { id: "sp-7", userId: "demo-owner", name: "Sách: Ghi Chép Thông Minh", price: 129000, category: "sach", image: "images/1798903017378_337925954587690403_6123847047283120623_29976a8f3cbdb8cb49f98e7d2b6efba2.jpg", description: "Hướng dẫn xây dựng hệ thống ghi chú khoa học giúp tăng khả năng ghi nhớ và tư duy liên kết khi nghiên cứu." },
  { id: "sp-8", userId: "demo-owner", name: "Túi Tote Canvas Trơn", price: 79000, category: "phu-kien", image: "images/tui-vai-bo-tron-canvas.webp", description: "Vải canvas dày dặn chịu lực tốt, đựng vừa laptop 14 inch và sách vở đi học, kèm ngăn nhỏ đựng chìa khóa." },
  { id: "sp-9",userId: "demo-owner", name: "Kẹp Càng Cua Nhám Hàn Quốc",price: 29000, category: "phu-kien", image: "images/20-cach-kep-toc-cang-cua-theo-phong-cach-Han-Quoc-don-gian-de-lam-cho-chi-em-15.jpg", description: "Chất liệu nhựa nhám lì cao cấp, lò xo chắc chắn giữ tóc gọn gàng cả ngày mà không làm đau hay gãy tóc."},
  {id: "sp-10",userId: "demo-owner", name: "Set 5 Kẹp Tóc Mái Ngôi Sao & Nơ", price: 35000, category: "phu-kien", image: "images/1aafba31-0906-4a78-890b-941fc9785a9f.webp",description: "Combo 5 chiếc kẹp bấm kim loại tông màu pastel ngọt ngào, tạo điểm nhấn xinh xắn cho kiểu tóc hằng ngày." },
  { id: "sp-11", userId: "demo-owner", name: "Dây Buộc Tóc Scrunchies Lụa Satin", price: 25000, category: "phu-kien", image: "images/sg-11134201-22100-av48wtt6teiv32_tn_3f43831aed974bd3b16fd2788c920540_grande.webp", description: "Vải lụa satin mềm mịn độ bóng nhẹ, co giãn tốt giúp buộc tóc bồng bềnh tự nhiên và hạn chế gãy rụng." },
  { id: "sp-12", userId: "demo-owner", name: "Cài Tóc Vải Nhung Phối Ngọc Trai", price: 55000, category: "phu-kien", image: "images/224009e7-ca02-419e-a8a7-5a40b41424e6.webp", description: "Băng đô bọc nhung êm ái đính hạt ngọc trai nhân tạo tinh tế, phù hợp đi học, đi làm lẫn dự tiệc nhẹ."},
  { id: "sp-13", userId: "demo-owner", name: "Kẹp Tóc Hoa Sứ Đi Biển Pastel", price: 32000,  category: "phu-kien", image: "images/cn-11134207-7qukw-ljkqtwxlogl025_grande.webp", description: "Thiết kế hoa sứ chuyển màu gradient cực hot, kẹp chắc cả tóc dày lẫn tóc mỏng cho những buổi dạo phố." },
  { id: "sp-14", userId: "demo-owner", name: "Sách: Tâm Lý Học Về Tiền", price: 139000,  category: "sach", image: "images/tam-ly-hoc-ve-tien-dai-dien.jpg", description: "Những góc nhìn thực tế và dễ áp dụng về thói quen chi tiêu, tiết kiệm và giữ vững tâm lý tài chính dài hạn." },
  { id: "sp-15", userId: "demo-owner", name: "Kẹp Tóc Càng Cua Dáng Dài Minimal",  price: 34000,  category: "phu-kien",  image: "images/1798905887293_337925954587690403_6123847047283120623_544746bd69e241f9fe4782228966e8d2.jpg", description: "Form dài ôm gọn tóc búi thấp hoặc nửa đầu, bề mặt mịn lì tạo cảm giác thanh lịch cho trang phục công sở."},
  { id: "sp-16", userId: "demo-owner",  name: "Sách: Đắc Nhân Tâm (Bản Bỏ Túi)",  price: 86000,  category: "sach",  image: "images/phan-4-dac-nhan-tam-1024x1024.jpg",  description: "Khổ nhỏ gọn nhẹ dễ mang theo, tổng hợp nguyên tắc giao tiếp, lắng nghe và xây dựng mối quan hệ bền vững." },
  { id: "sp-17", userId: "demo-owner",  name: "Set 3 Dây Buộc Tóc Vải Voan Nơ", price: 28000, category: "phu-kien",  image: "images/dbfc6665-8833-4a8f-bb50-5b9c6b2c581d.webp",  description: "Dây buộc tích hợp dải nơ rủ nhẹ nhàng, dễ phối với áo sơ mi, váy midi hoặc phong cách nữ tính hằng ngày." },
  { id: "sp-18", userId: "demo-owner",  name: "Kẹp Mái Chống Hằn Tóc (Set 4)", price: 22000, category: "phu-kien", image: "images/9fedbad5-0860-4fa6-898e-e8bdf60ec890.webp",  description: "Thiết kế bản cong ôm sát chân tóc giúp cố định tóc mái khi trang điểm, rửa mặt hoặc học bài mà không để lại nếp gấp." }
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

const savedProducts = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
if (!savedProducts || savedProducts.includes("placehold.co")) {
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