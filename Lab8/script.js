// 1
const STORAGE_KEY = "ford_merch_cart";
let cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

const navbar = document.getElementById("navbar");
const drawer = document.getElementById("drawer");
const overlay = document.getElementById("overlay");
const cartList = document.getElementById("cartList");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const toTop = document.getElementById("toTop");
const toastBox = document.getElementById("toastBox");

function showToast(text, isErr) {
  const el = document.createElement("div");
  el.className = isErr ? "toast err" : "toast";
  el.textContent = text;
  toastBox.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

// 2
document.getElementById("burger").addEventListener("click", () => {
  navbar.classList.toggle("open");
});

document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => navbar.classList.remove("open"));
});

window.addEventListener("scroll", () => {
  toTop.classList.toggle("show", window.scrollY > 360);
});

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 3
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".card").forEach((card) => {
      card.hidden = type !== "all" && card.dataset.cat !== type;
    });
  });
});

// 4
function toggleCart(open) {
  drawer.classList.toggle("open", open);
  overlay.hidden = !open;
}

function renderCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const sum = cart.reduce((s, i) => s + i.price * i.qty, 0);
  cartCount.textContent = count;
  cartTotal.textContent = sum.toLocaleString("uk-UA") + " ₴";

  if (!cart.length) {
    cartList.innerHTML = '<p class="muted">Кошик порожній</p>';
    return;
  }

  cartList.innerHTML = "";
  cart.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `<span>${item.name} × ${item.qty}</span><strong>${(item.price * item.qty).toLocaleString("uk-UA")} ₴</strong>`;
    const del = document.createElement("button");
    del.textContent = "×";
    del.addEventListener("click", () => {
      cart.splice(index, 1);
      renderCart();
    });
    row.appendChild(del);
    cartList.appendChild(row);
  });
}

document.querySelectorAll(".add-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = Number(btn.dataset.price);
    const found = cart.find((i) => i.name === name);
    found ? found.qty++ : cart.push({ name, price, qty: 1 });
    renderCart();
    showToast("Додано: " + name, false);
  });
});

document.getElementById("cartOpen").addEventListener("click", () => toggleCart(true));
document.getElementById("cartClose").addEventListener("click", () => toggleCart(false));
overlay.addEventListener("click", () => toggleCart(false));

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) return showToast("Спочатку додайте товар", true);
  cart = [];
  renderCart();
  toggleCart(false);
  showToast("Замовлення успішно оформлено!", false);
});

renderCart();

// 5
document.getElementById("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = ["uName", "uPhone", "uItem", "uSize"].map((id) => document.getElementById(id));
  fields.forEach((f) => f.closest(".field").classList.remove("invalid"));

  const cleanPhone = fields[1].value.replace(/[\s()-]/g, "");
  let bad = false;

  if (fields[0].value.trim().length < 2) { fields[0].closest(".field").classList.add("invalid"); bad = true; }
  if (!/^\+?380\d{9}$/.test(cleanPhone)) { fields[1].closest(".field").classList.add("invalid"); bad = true; }
  if (!fields[2].value) { fields[2].closest(".field").classList.add("invalid"); bad = true; }
  if (!fields[3].value) { fields[3].closest(".field").classList.add("invalid"); bad = true; }

  if (bad) return showToast("Перевірте форму (телефон: +380XXXXXXXXX)", true);
  showToast("Заявку на «" + fields[2].value + "» надіслано!", false);
  e.target.reset();
});

// 6
const statsBox = document.getElementById("statsBox");
let counted = false;

const observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !counted) {
    counted = true;
    document.querySelectorAll(".counter").forEach((el) => {
      const target = Number(el.dataset.target);
      let current = 0;
      const step = Math.ceil(target / 40);
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current.toLocaleString("uk-UA");
        if (current >= target) clearInterval(timer);
      }, 25);
    });
  }
}, { threshold: 0.4 });

observer.observe(statsBox);