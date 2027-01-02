import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged, updateProfile } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { collection, doc, getDoc, getDocs, query, updateDoc, where } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { formatVND, getCart, showToast } from "./store.js";

const form = document.getElementById("profile-form");
const nameInput = document.getElementById("profile-fullname");
const emailInput = document.getElementById("profile-email");
const errorEl = document.getElementById("profile-error");

let currentUser = null;

// Route Guard: chưa đăng nhập thì chuyển về login.html
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  currentUser = user;
  document.getElementById("profile-content").style.display = "block";

  // 1. Lấy thông tin tài khoản từ Firestore (collection users)
  let data = {};
  try {
    const snap = await getDoc(doc(db, "users", user.uid));
    if (snap.exists()) data = snap.data();
  } catch (err) {
    console.error("Lỗi tải hồ sơ:", err);
  }

  const fullName = data.fullName || user.displayName || "";
  const created = data.createdAt?.toDate ? data.createdAt.toDate().toLocaleDateString("vi-VN") : "—";

  document.getElementById("info-fullname").textContent = fullName;
  document.getElementById("info-email").textContent = user.email;
  document.getElementById("info-role").textContent = data.role || "customer";
  document.getElementById("info-created").textContent = created;
  document.getElementById("info-uid").textContent = user.uid;

  nameInput.value = fullName;
  emailInput.value = user.email;

  // 2. Thống kê nhanh
  const cartQty = getCart().reduce((sum, item) => sum + Number(item.qty || 0), 0);
  document.getElementById("stat-cart").textContent = cartQty;

  try {
    const prodSnap = await getDocs(query(collection(db, "products"), where("userId", "==", user.uid)));
    document.getElementById("stat-products").textContent = prodSnap.size;
  } catch (err) {
    console.error("Lỗi đếm sản phẩm:", err);
  }

  try {
    const orderSnap = await getDocs(query(collection(db, "orders"), where("userId", "==", user.uid)));
    let totalSpent = 0;
    orderSnap.forEach((d) => {
      totalSpent += Number(d.data().total || 0);
    });
    document.getElementById("stat-orders").textContent = orderSnap.size;
    document.getElementById("stat-spent").textContent = formatVND(totalSpent);
  } catch (err) {
    console.error("Lỗi thống kê đơn hàng:", err);
  }
});

// 3. Cập nhật họ tên
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorEl.textContent = "";

  const newName = nameInput.value.trim();
  if (!newName) {
    errorEl.textContent = "Vui lòng nhập họ tên.";
    return;
  }

  try {
    await updateProfile(currentUser, { displayName: newName });
    await updateDoc(doc(db, "users", currentUser.uid), { fullName: newName });
    document.getElementById("info-fullname").textContent = newName;
    showToast("Đã cập nhật hồ sơ!");
  } catch (err) {
    console.error("Lỗi cập nhật hồ sơ:", err);
    errorEl.textContent = "Không thể cập nhật hồ sơ, vui lòng thử lại.";
  }
});
