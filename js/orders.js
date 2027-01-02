import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  // 1. Trang checkout.html
  const checkoutForm = document.getElementById("checkout-form");
  if (checkoutForm) {
    const cart = JSON.parse(localStorage.getItem("minio_cart") || "[]");
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById("checkout-total").textContent = total.toLocaleString("vi-VN") + "₫";

    checkoutForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (cart.length === 0) {
        alert("Giỏ hàng trống!");
        return;
      }
      await addDoc(collection(db, "orders"), {
        userId: user.uid,
        customerName: document.getElementById("co-name").value.trim(),
        phone: document.getElementById("co-phone").value.trim(),
        address: document.getElementById("co-address").value.trim(),
        items: cart,
        total,
        createdAt: new Date().toISOString()
      });
      localStorage.removeItem("minio_cart");
      alert("Đặt hàng thành công!");
      window.location.href = "orders.html";
    });
  }

  // 2. Trang orders.html
  const ordersBody = document.getElementById("orders-body");
  if (ordersBody) {
    const q = query(collection(db, "orders"), where("userId", "==", user.uid));
    const snap = await getDocs(q);
    if (snap.empty) {
      ordersBody.innerHTML = <tr><td colspan="4" class="state-box">Bạn chưa có đơn hàng nào.</td></tr>;
    } else {
      ordersBody.innerHTML = snap.docs.map((d) => {
        const o = d.data();
        return `
          <tr>
            <td>${o.customerName}</td>
            <td>${Number(o.total).toLocaleString("vi-VN")}₫</td>
            <td>${new Date(o.createdAt).toLocaleDateString("vi-VN")}</td>
            <td><button class="btn btn-danger del-order" data-id="${d.id}">Xóa</button></td>
          </tr>
        `;
      }).join("");

      ordersBody.querySelectorAll(".del-order").forEach((btn) => {
        btn.onclick = async () => {
          if (confirm("Xác nhận xóa đơn hàng này?")) {
            await deleteDoc(doc(db, "orders", btn.dataset.id));
            location.reload();
          }
        };
      });
    }
  }

  // 3. Trang admin-products.html (Thêm / Sửa / Xóa sản phẩm của user)
  const adminForm = document.getElementById("admin-product-form");
  const adminBody = document.getElementById("admin-products-body");
  if (adminForm && adminBody) {
    let editingId = null;

    const loadMyProducts = async () => {
      const q = query(collection(db, "products"), where("userId", "==", user.uid));
      const snap = await getDocs(q);
      if (snap.empty) {
        adminBody.innerHTML = <tr><td colspan="4" class="state-box">Chưa có sản phẩm nào bạn tạo.</td></tr>;
        return;
      }
      adminBody.innerHTML = snap.docs.map((d) => {
        const p = d.data();
        return `
          <tr>
            <td>${p.name}</td>
            <td>${Number(p.price).toLocaleString("vi-VN")}₫</td>
            <td>${p.category}</td>
            <td>
              <button class="btn btn-outline edit-btn" data-id="${d.id}" data-json='${JSON.stringify(p).replace(/'/g, "&apos;")}'>Sửa</button>
              <button class="btn btn-danger del-btn" data-id="${d.id}">Xóa</button>
            </td>
          </tr>
        `;
      }).join("");

      adminBody.querySelectorAll(".edit-btn").forEach((b) => {
        b.onclick = () => {
          const p = JSON.parse(b.dataset.json);
          editingId = b.dataset.id;
          document.getElementById("p-name").value = p.name;
          document.getElementById("p-price").value = p.price;
          document.getElementById("p-category").value = p.category;
          document.getElementById("p-image").value = p.image || "";
          document.getElementById("p-desc").value = p.description || "";
        };
      });

      adminBody.querySelectorAll(".del-btn").forEach((b) => {
        b.onclick = async () => {
          if (confirm("Xóa sản phẩm này?")) {
            await deleteDoc(doc(db, "products", b.dataset.id));
            loadMyProducts();
          }
        };
      });
    };

    adminForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const payload = {
        userId: user.uid,
        name: document.getElementById("p-name").value.trim(),
        price: Number(document.getElementById("p-price").value),
        category: document.getElementById("p-category").value,
        image: document.getElementById("p-image").value.trim(),
        description: document.getElementById("p-desc").value.trim()
      };

      if (editingId) {
        await updateDoc(doc(db, "products", editingId), payload);
        editingId = null;
      } else {
        await addDoc(collection(db, "products"), payload);
      }
      adminForm.reset();
      loadMyProducts();
    });

    loadMyProducts();
  }
});