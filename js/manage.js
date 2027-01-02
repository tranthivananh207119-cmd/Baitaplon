import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { collection, deleteDoc, doc, getDocs, query, where } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { formatVND, getCategoryLabel, openConfirmModal, showToast } from "./store.js";

const bodyEl = document.getElementById("manage-body");
let currentUser = null;

async function loadMyProducts() {
  bodyEl.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:24px;">Đang tải...</td></tr>`;
  try {
    const q = query(collection(db, "products"), where("userId", "==", currentUser.uid));
    const snap = await getDocs(q);

    if (snap.empty) {
      bodyEl.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:24px;">Bạn chưa có sản phẩm nào.</td></tr>`;
      return;
    }

    let html = "";
    snap.forEach((d) => {
      const p = d.data();
      html += `
        <tr>
          <td>${p.name}</td>
          <td>${formatVND(p.price)}</td>
          <td>${getCategoryLabel(p.category)}</td>
          <td>
            <a href="create-edit.html?id=${d.id}" class="btn btn-outline btn-sm">Sửa</a>
            <button class="btn btn-danger btn-sm btn-delete" data-id="${d.id}">Xóa</button>
          </td>
        </tr>
      `;
    });
    bodyEl.innerHTML = html;

    const delBtns = bodyEl.querySelectorAll(".btn-delete");
    delBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        openConfirmModal("Xác nhận xóa", "Bạn có chắc muốn xóa sản phẩm này không?", async () => {
          try {
            await deleteDoc(doc(db, "products", id));
            showToast("Đã xóa sản phẩm!");
            loadMyProducts();
          } catch (err) {
            console.log(err);
            showToast("Xóa thất bại!", true);
          }
        });
      });
    });
  } catch (err) {
    console.log(err);
    bodyEl.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:24px;color:var(--accent);">Lỗi tải dữ liệu.</td></tr>`;
  }
}

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }
  currentUser = user;
  loadMyProducts();
});
