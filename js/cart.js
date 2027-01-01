import { updateCartBadge } from "./auth.js";

const cartBody = document.getElementById("cart-body");
const totalEl = document.getElementById("cart-total");

function renderCart() {
  if (!cartBody || !totalEl) return;
  const cart = JSON.parse(localStorage.getItem("minio_cart") || "[]");
  updateCartBadge();

  if (cart.length === 0) {
    cartBody.innerHTML = <tr><td colspan="5" class="state-box">Giỏ hàng đang trống.</td></tr>;
    totalEl.textContent = "0₫";
    return;
  }

  let total = 0;
  cartBody.innerHTML = cart.map((item, idx) => {
    const sub = item.price * item.qty;
    total += sub;
    return `
      <tr>
        <td>${item.name}</td>
        <td>${item.price.toLocaleString("vi-VN")}₫</td>
        <td>
          <div class="qty-box">
            <button class="minus-btn" data-idx="${idx}">-</button>
            <span>${item.qty}</span>
            <button class="plus-btn" data-idx="${idx}">+</button>
          </div>
        </td>
        <td>${sub.toLocaleString("vi-VN")}₫</td>
        <td><button class="btn btn-danger remove-btn" data-idx="${idx}">Xóa</button></td>
      </tr>
    `;
  }).join("");

  totalEl.textContent = total.toLocaleString("vi-VN") + "₫";

  cartBody.querySelectorAll(".minus-btn").forEach((b) => {
    b.onclick = () => {
      const i = Number(b.dataset.idx);
      if (cart[i].qty > 1) cart[i].qty -= 1;
      else cart.splice(i, 1);
      localStorage.setItem("minio_cart", JSON.stringify(cart));
      renderCart();
    };
  });

  cartBody.querySelectorAll(".plus-btn").forEach((b) => {
    b.onclick = () => {
      const i = Number(b.dataset.idx);
      cart[i].qty += 1;
      localStorage.setItem("minio_cart", JSON.stringify(cart));
      renderCart();
    };
  });

  cartBody.querySelectorAll(".remove-btn").forEach((b) => {
    b.onclick = () => {
      cart.splice(Number(b.dataset.idx), 1);
      localStorage.setItem("minio_cart", JSON.stringify(cart));
      renderCart();
    };
  });
}

renderCart();