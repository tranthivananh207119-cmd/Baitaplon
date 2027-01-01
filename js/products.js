import { db } from "./firebase-config.js";
import { collection, getDocs, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { updateCartBadge } from "./auth.js";

function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem("minio_cart") || "[]");
  const idx = cart.findIndex((i) => i.id === product.id);
  if (idx > -1) cart[idx].qty += 1;
  else cart.push({ id: product.id, name: product.name, price: Number(product.price), image: product.image, qty: 1 });
  localStorage.setItem("minio_cart", JSON.stringify(cart));
  updateCartBadge();
  alert("Đã thêm vào giỏ hàng!");
}


const listEl = document.getElementById("products-list");
if (listEl) {
  let allProducts = [];

  const render = () => {
    const keyword = document.getElementById("search-input").value.toLowerCase().trim();
    const cat = document.getElementById("category-filter").value;
    const sort = document.getElementById("sort-select").value;

    let filtered = allProducts.filter((p) => {
      const matchName = p.name.toLowerCase().includes(keyword);
      const matchCat = !cat || p.category === cat;
      return matchName && matchCat;
    });

    if (sort === "asc") filtered.sort((a, b) => a.price - b.price);
    if (sort === "desc") filtered.sort((a, b) => b.price - a.price);

    if (filtered.length === 0) {
      listEl.innerHTML = <div class="state-box">Không tìm thấy sản phẩm phù hợp.</div>;
      return;
    }

    listEl.innerHTML = filtered.map((p) => `
      <div class="product-card">
        <a href="detail.html?id=${p.id}">
          <img src="${p.image || 'assets/images/placeholder.png'}" alt="${p.name}" />
        </a>
        <strong>${p.name}</strong>
        <span>${Number(p.price).toLocaleString("vi-VN")}₫</span>
        <button class="btn add-btn" data-id="${p.id}">Thêm vào giỏ</button>
      </div>
    `).join("");

    listEl.querySelectorAll(".add-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = allProducts.find((x) => x.id === btn.dataset.id);
        if (prod) addToCart(prod);
      });
    });
  };

  (async () => {
    try {
      const snap = await getDocs(collection(db, "products"));
      allProducts = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      render();
    } catch {
      listEl.innerHTML = <div class="state-box">Lỗi tải danh sách sản phẩm.</div>;
    }
  })();

  document.getElementById("search-input")?.addEventListener("input", render);
  document.getElementById("category-filter")?.addEventListener("change", render);
  document.getElementById("sort-select")?.addEventListener("change", render);
}


const detailEl = document.getElementById("product-detail");
if (detailEl) {
  const id = new URLSearchParams(window.location.search).get("id");
  (async () => {
    if (!id) {
      detailEl.innerHTML = <div class="state-box">Thiếu mã sản phẩm.</div>;
      return;
    }
    try {
      const snap = await getDoc(doc(db, "products", id));
      if (!snap.exists()) {
        detailEl.innerHTML = <div class="state-box">Sản phẩm không tồn tại.</div>;
        return;
      }
      const p = { id: snap.id, ...snap.data() };
      detailEl.innerHTML = `
        <div class="detail-wrap">
          <img src="${p.image || 'assets/images/placeholder.png'}" alt="${p.name}" />
          <div>
            <h1>${p.name}</h1>
            <p style="font-size:1.3rem; color:var(--accent); margin:12px 0;">
              ${Number(p.price).toLocaleString("vi-VN")}₫
            </p>
            <p style="margin-bottom:20px; color:var(--muted);">${p.description || "Đang cập nhật mô tả."}</p>
            <button id="detail-add-btn" class="btn">Thêm vào giỏ hàng</button>
          </div>
        </div>
      `;
      document.getElementById("detail-add-btn").addEventListener("click", () => addToCart(p));
    } catch {
      detailEl.innerHTML = <div class="state-box">Không tải được chi tiết sản phẩm.</div>;
    }
  })();
}