const cart = new Map();
const summary = document.querySelector("#summary");
const total = document.querySelector("#total");

function renderCart() {
  let amount = 0;
  const items = [];
  for (const [name, item] of cart) {
    amount += item.price * item.quantity;
    items.push(item.quantity + " × " + name);
  }
  summary.textContent = items.length ? items.join(", ") : "Todavía no hay productos.";
  total.textContent = "S/ " + amount.toFixed(2);
}

document.querySelectorAll("[data-name]").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const item = cart.get(name) || { price: Number(button.dataset.price), quantity: 0 };
    item.quantity++;
    cart.set(name, item);
    renderCart();
  });
});

document.querySelector("#clear").addEventListener("click", () => {
  cart.clear();
  renderCart();
});

document.querySelector("#year").textContent = new Date().getFullYear();
