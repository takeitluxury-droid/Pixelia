// js/carrito.js

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarAlCarrito(idProducto) {
  const producto = getProductoPorId(idProducto);
  if (!producto) return;
  carrito.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio });
  guardarCarrito();
  alert("Añadido al carrito");
}

function renderCarrito() {
  const lista = document.getElementById("lista-carrito");
  const totalEl = document.getElementById("total-carrito");
  if (!lista || !totalEl) return;

  lista.innerHTML = "";
  let total = 0;

  carrito.forEach(item => {
    total += item.precio;
    const li = document.createElement("li");
    li.textContent = `${item.nombre} — ${item.precio}€`;
    lista.appendChild(li);
  });

  totalEl.textContent = `${total.toFixed(2)}€`;
}
