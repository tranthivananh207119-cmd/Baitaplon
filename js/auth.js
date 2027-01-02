import { auth, db } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { STORAGE_KEYS, writeJSON, updateCartBadge, showToast } from "./store.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let outsideClickBound = false;

function escapeHTML(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function setError(el, msg) {
  if (!el) return;
  el.textContent = msg || "";
  el.style.display = msg ? "block" : "none";
}

function mapAuthError(code) {
  switch (code) {
    case "auth/invalid-email":
      return "Email không đúng định dạng.";
    case "auth/email-already-in-use":
      return "Email này đã được đăng ký.";
    case "auth/weak-password":
      return "Mật khẩu quá yếu (tối thiểu 6 ký tự).";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Sai email hoặc mật khẩu.";
    case "auth/too-many-requests":
      return "Thử quá nhiều lần, vui lòng đợi rồi thử lại.";
    default:
      return "Có lỗi xác thực xảy ra, vui lòng thử lại.";
  }
}

function redirectAfterToast(url, delay = 600) {
  setTimeout(() => {
    window.location.href = url;
  }, delay);
}

export function initAuthHeader() {
  const authArea = document.getElementById("auth-area");
  if (!authArea) return;

  if (!outsideClickBound) {
    document.addEventListener("click", (e) => {
      const currentAuthArea = document.getElementById("auth-area");
      const dropdown = document.getElementById("account-dropdown");
      const toggleBtn = document.getElementById("btn-account-toggle");
      if (!currentAuthArea || !dropdown) return;
      if (!currentAuthArea.contains(e.target)) {
        dropdown.classList.remove("open");
        toggleBtn?.setAttribute("aria-expanded", "false");
      }
    });
    outsideClickBound = true;
  }

  onAuthStateChanged(auth, (user) => {
    if (user) {
      const displayName = user.displayName || user.email?.split("@")[0] || "Thành viên";
      writeJSON(STORAGE_KEYS.CURRENT_USER, {
        uid: user.uid,
        email: user.email,
        fullName: displayName
      });

      authArea.innerHTML = `
        <div class="account-menu">
          <button type="button" id="btn-account-toggle" class="btn btn-outline btn-sm account-trigger" aria-expanded="false">
            ${escapeHTML(displayName)} ▾
          </button>
          <div id="account-dropdown" class="account-dropdown" role="menu">
            <a href="profile.html" class="account-item" role="menuitem">Trang cá nhân</a>
            <a href="orders.html" class="account-item" role="menuitem">Quản lý đơn hàng</a>
            <button type="button" id="btn-logout" class="account-item account-logout" role="menuitem">Đăng xuất</button>
          </div>
        </div>
      `;

      const toggleBtn = document.getElementById("btn-account-toggle");
      const dropdown = document.getElementById("account-dropdown");

      toggleBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = dropdown?.classList.toggle("open");
        toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      document.getElementById("btn-logout")?.addEventListener("click", async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        try {
          await signOut(auth);
          localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
          showToast("Đã đăng xuất.");
          redirectAfterToast("index.html", 400);
        } catch {
          btn.disabled = false;
          showToast("Không thể đăng xuất, thử lại nhé.", true);
        }
      });
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      authArea.innerHTML = `
        <a href="login.html" class="btn btn-outline btn-sm">Đăng nhập</a>
      `;
    }
  });
}

function bindRegisterForm() {
  const form = document.getElementById("register-form");
  if (!form) return;
  const errEl = document.getElementById("reg-error");
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setError(errEl, "");

    const name = document.getElementById("reg-name")?.value.trim() || "";
    const email = document.getElementById("reg-email")?.value.trim() || "";
    const password = document.getElementById("reg-password")?.value || "";
    const confirm = document.getElementById("reg-confirm")?.value || "";

    if (!name) return setError(errEl, "Vui lòng nhập họ tên.");
    if (!EMAIL_REGEX.test(email)) return setError(errEl, "Email không hợp lệ.");
    if (password.length < 6) return setError(errEl, "Mật khẩu phải có ít nhất 6 ký tự.");
    if (password !== confirm) return setError(errEl, "Mật khẩu xác nhận không khớp.");

    if (submitBtn) submitBtn.disabled = true;
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: name });

      try {
        await setDoc(doc(db, "users", cred.user.uid), {
          uid: cred.user.uid,
          fullName: name,
          email,
          role: "customer",
          createdAt: serverTimestamp()
        });
      } catch (fsErr) {
        console.error("Firestore users write failed:", fsErr);
        showToast("Tạo tài khoản xong nhưng lưu hồ sơ Firestore lỗi.", true);
      }

      showToast("Đăng ký thành công!");
      redirectAfterToast("index.html");
    } catch (err) {
      setError(errEl, mapAuthError(err.code));
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

function bindLoginForm() {
  const form = document.getElementById("login-form");
  if (!form) return;
  const errEl = document.getElementById("login-error");
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setError(errEl, "");

    const email = document.getElementById("login-email")?.value.trim() || "";
    const password = document.getElementById("login-password")?.value || "";

    if (!EMAIL_REGEX.test(email)) return setError(errEl, "Email không hợp lệ.");
    if (!password) return setError(errEl, "Vui lòng nhập mật khẩu.");

    if (submitBtn) submitBtn.disabled = true;
    try {
      await signInWithEmailAndPassword(auth, email, password);
      showToast("Đăng nhập thành công!");
      redirectAfterToast("index.html");
    } catch (err) {
      setError(errEl, mapAuthError(err.code));
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

updateCartBadge();
initAuthHeader();
bindRegisterForm();
bindLoginForm();