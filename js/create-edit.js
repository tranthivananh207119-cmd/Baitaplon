import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { addDoc, collection, doc, getDoc, serverTimestamp, updateDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { FALLBACK_IMG, showToast } from "./store.js";

const form = document.getElementById("product-form");
const titleEl = document.getElementById("form-title");
const saveBtn = document.getElementById("save-btn");
const errorEl = document.getElementById("form-error");

const editId = new URLSearchParams(window.location.search).get("id");
let currentUser = null;

async function loadProduct(id) {
  titleEl.textContent = "Cập nhật sản phẩm";
  saveBtn.textContent = "Cập nhật";

  try {
    const snap = await getDoc(doc(db, "products", id));
    if (!snap.exists()) {
      showToast("Không tìm thấy sản phẩm!", true);
      window.location.href = "manage.html";
      return;
    }

    const p = snap.data();
    if (p.userId !== currentUser.uid) {
      showToast("Bạn không có quyền sửa sản phẩm này!", true);
      window.location.href = "manage.html";
      return;
    }

    document.getElementById("p-name").value = p.name || "";
    document.getElementById("p-price").value = p.price || "";
    document.getElementById("p-category").value = p.category || "sach";
    document.getElementById("p-image").value = p.image || "";
    document.getElementById("p-desc").value = p.description || "";
    document.getElementById("p-featured").checked = Boolean(p.featured);
  } catch (err) {
    console.log(err);
    errorEl.textContent = "Lỗi tải dữ liệu sản phẩm.";
  }
}

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }
  currentUser = user;
  if (editId) {
    loadProduct(editId);
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorEl.textContent = "";

  const name = document.getElementById("p-name").value.trim();
  const price = Number(document.getElementById("p-price").value);
  const category = document.getElementById("p-category").value;
  const image = document.getElementById("p-image").value.trim() || FALLBACK_IMG;
  const description = document.getElementById("p-desc").value.trim();
  const featured = document.getElementById("p-featured").checked;

  // Kiểm tra dữ liệu đầu vào
  if (!name) {
    errorEl.textContent = "Vui lòng nhập tên sản phẩm.";
    return;
  }
  if (!price || price < 1000) {
    errorEl.textContent = "Giá sản phẩm phải từ 1.000₫ trở lên.";
    return;
  }
  if (category !== "sach" && category !== "phu-kien") {
    errorEl.textContent = "Danh mục không hợp lệ.";
    return;
  }

  saveBtn.disabled = true;
  try {
    if (editId) {
      await updateDoc(doc(db, "products", editId), {
        name,
        price,
        category,
        image,
        description,
        featured
      });
      showToast("Đã cập nhật sản phẩm!");
    } else {
      await addDoc(collection(db, "products"), {
        userId: currentUser.uid,
        name,
        price,
        category,
        image,
        description,
        featured,
        createdAt: serverTimestamp()
      });
      showToast("Đã thêm sản phẩm mới!");
    }
    setTimeout(() => {
      window.location.href = "manage.html";
    }, 500);
  } catch (err) {
    console.log(err);
    errorEl.textContent = "Lưu thất bại, vui lòng thử lại.";
    saveBtn.disabled = false;
  }
});
