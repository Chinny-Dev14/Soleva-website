document.addEventListener("DOMContentLoaded", () => {
const cartModal = document.getElementById("cart-modal");
const cartItemsList = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const closeBtn = document.querySelector(".close-btn");
const checkoutBtn = document.querySelector(".checkout-btn");

/* CHECKOUT BUTTON */
checkoutBtn.addEventListener("click", () => {
  alert("Payment Successful! Thank you for shopping with Soleva.");
  cart = [];
  saveCart();
  updateCart();
  closeCart();
});


/* LOAD CART FROM STORAGE */
let cart = JSON.parse(localStorage.getItem("solevaCart")) || [];

/* OPEN CART */
document.querySelector(".cart").addEventListener("click", () => {
  updateCart(); 
  cartModal.classList.add("show");
});

//close modal//
closeBtn.addEventListener("click", () => {
  cartModal.classList.remove("show");
});


// REMOVE ITEM//
window.removeItem = function(index) {
  cart.splice(index, 1);
  saveCart();
  updateCart();
};

/* CLOSE CART */
function closeCart() {
  cartModal.classList.remove("show");
}

/* ADD TO CART */
document.querySelectorAll(".cart-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".product-card");
    const name = card.querySelector("h3").innerText;
    const price = parseFloat(
      card.querySelector(".price").innerText.replace("$", "")
    );
    const img = card.querySelector("img").src;

    cart.push({
      name,
      price,
      img,
      size: "38",
      qty: 1,
    });

    saveCart();
    updateCart();
    cartModal.classList.add("show");
  });
});

/* UPDATE CART UI */
function updateCart() {
  cartItemsList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${item.img}">
      <div>
        <strong>${item.name}</strong><br>
        $${item.price.toFixed(2)}<br>

        Size:
        <select onchange="updateSize(${index}, this.value)">
          ${[38,39,40,41,42].map(
            s => `<option ${item.size==s?'selected':''}>${s}</option>`
          ).join("")}
        </select><br>

        Qty:
        <input type="number" min="1" value="${item.qty}"
        onchange="updateQty(${index}, this.value)">

        <button class="remove-btn" onclick="removeItem(${index})">
          Remove
        </button>
      </div>
    `;
    cartItemsList.appendChild(li);
  });

  cartTotal.innerHTML = `
    Total: $${total.toFixed(2)}
    <div class="payment-box">
      <label><input type="radio" name="pay" checked> Card Payment</label>
      <label><input type="radio" name="pay"> Bank Transfer</label>
      <label><input type="radio" name="pay"> Pay on Delivery</label>
    </div>
  `;

  cartCount.innerText = cart.length;
}

/* CART HELPERS */
function updateQty(index, qty) {
  cart[index].qty = Number(qty);
  saveCart();
  updateCart();
}

function updateSize(index, size) {
  cart[index].size = size;
  saveCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  updateCart();
}

/* SAVE TO STORAGE */
function saveCart() {
  localStorage.setItem("solevaCart", JSON.stringify(cart));
}

/* CHECKOUT */
function checkout() {
  alert("Payment Successful! Thank you for shopping with Soleva.");
  cart = [];
  saveCart();
  updateCart();
  closeCart();
}

/* INIT */
updateCart();
});

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("mobile-menu");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
