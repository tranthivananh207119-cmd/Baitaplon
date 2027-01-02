import { db } from "./firebase-config.js";
import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  DEFAULT_PRODUCTS,
  FALLBACK_IMG,
  formatVND,
  getCategoryLabel,
  getProducts
} from "./store.js";

function renderProductCards(container, items) {
  if (!container) return;
  if (!items.length) {
    container.innerHTML = `<p style="color:var(--muted);">Chưa có sản phẩm nào.</p>`;
    return;
  }

  container.innerHTML = items.map((p) => `
    <article class="product-card">
      <a href="detail.html?id=${encodeURIComponent(p.id)}" class="product-thumb">
        <img src="${p.image || FALLBACK_IMG}" alt="${p.name}" onerror="this.src='${FALLBACK_IMG}'" />
      </a>
      <div class="product-body">
        <span class="tag">${getCategoryLabel(p.category)}</span>
        <h3 class="product-title">
          <a href="detail.html?id=${encodeURIComponent(p.id)}">${p.name}</a>
        </h3>
        <p class="price">${formatVND(p.price)}</p>
        <a href="detail.html?id=${encodeURIComponent(p.id)}" class="btn btn-sm" style="width:100%;text-align:center;">Xem chi tiết</a>
      </div>
    </article>
  `).join("");
}

function getLocalFallback() {
  const local = getProducts();
  return local.length ? local : DEFAULT_PRODUCTS;
}

async function loadFeaturedProducts() {
  const box = document.getElementById("featured-products");
  if (!box) return;
  box.innerHTML = `<p style="color:var(--muted);">Đang tải sản phẩm nổi bật...</p>`;

  try {
    const q = query(collection(db, "products"), where("featured", "==", true), limit(4));
    const snap = await getDocs(q);
    let items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));

    if (!items.length) {
      const anySnap = await getDocs(query(collection(db, "products"), limit(4)));
      items = anySnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    }

    if (!items.length) {
      items = getLocalFallback().slice(0, 4);
    }

    renderProductCards(box, items);
  } catch {
    renderProductCards(box, getLocalFallback().slice(0, 4));
  }
}

async function loadLatestProducts() {
  const box = document.getElementById("latest-products");
  if (!box) return;
  box.innerHTML = `<p style="color:var(--muted);">Đang tải sản phẩm mới nhất...</p>`;

  try {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"), limit(4));
    const snap = await getDocs(q);
    let items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));

    if (!items.length) {
      items = [...getLocalFallback()]
        .sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0))
        .slice(0, 4);
    }

    renderProductCards(box, items);
  } catch {
    const fallback = [...getLocalFallback()]
      .sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0))
      .slice(0, 4);
    renderProductCards(box, fallback);
  }
}

document.getElementById("quick-search-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const kw = document.getElementById("quick-search-input")?.value.trim() || "";
  window.location.href = kw
    ? `products.html?q=${encodeURIComponent(kw)}`
    : "products.html";
});

loadFeaturedProducts();
loadLatestProducts();