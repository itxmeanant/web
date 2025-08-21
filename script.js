// Save product to localStorage
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(product.name + " added to cart!");
}

// Render cart
function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartTable = document.getElementById("cart-table");
  let total = 0;

  // Clear old rows except header
  cartTable.innerHTML = `
    <tr>
      <th>Product</th>
      <th>Price</th>
      <th>Quantity</th>
      <th>Total</th>
      <th>Action</th>
    </tr>
  `;

  cart.forEach((item, index) => {
    let row = cartTable.insertRow();
    row.innerHTML = `
      <td>${item.name}</td>
      <td>₹${item.price}</td>
      <td>
        <button onclick="updateQuantity(${index}, -1)">-</button>
        ${item.quantity}
        <button onclick="updateQuantity(${index}, 1)">+</button>
      </td>
      <td>₹${item.price * item.quantity}</td>
      <td><button onclick="removeItem(${index})">Remove</button></td>
    `;
    total += item.price * item.quantity;
  });

  document.getElementById("cart-total").textContent = "Total: ₹" + total;

  // Save order details for checkout
  let orderDetails = cart.map(i => `${i.name} (x${i.quantity}) - ₹${i.price * i.quantity}`).join("\n");
  document.getElementById("order-details").value = orderDetails + `\nTotal: ₹${total}`;
}

// Update quantity
function updateQuantity(index, change) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

// Remove item
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

// Setup
document.addEventListener("DOMContentLoaded", () => {
  let addButtons = document.querySelectorAll(".add-to-cart");
  addButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      let productCard = btn.parentElement;
      let product = {
        id: productCard.getAttribute("data-id"),
        name: productCard.getAttribute("data-name"),
        price: parseInt(productCard.getAttribute("data-price"))
      };
      addToCart(product);
    });
  });

  if (document.getElementById("cart-table")) {
    loadCart();
  }
});