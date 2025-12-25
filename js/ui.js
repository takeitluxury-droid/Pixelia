// js/ui.js

function crearCardProducto(producto) {
  const article = document.createElement("article");
  article.className = "card-producto";

  article.innerHTML = `
    <div class="card-img-wrapper">
      <img src="${producto.imagen}" alt="${producto.nombre}" class="card-img" />
      <div class="card-badge">${producto.tipo}</div>
    </div>
    <div class="card-body">
      <div class="card-titulo">${producto.nombre}</div>
      <div class="card-meta">${producto.formato} · ${producto.estilo}</div>
      <div class="card-precio">${producto.precio}€</div>
      <div class="card-actions">
        <a href="pages/producto.html?id=${producto.id}" class="btn-link">Ver detalles</a>
        <button class="btn-secondary" onclick="agregarAlCarrito('${producto.id}')">
          Añadir
        </button>
      </div>
    </div>
  `;

  return article;
}

function renderDestacados(contenedorId) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;
  const destacados = PRODUCTOS.filter(p => p.destacado);
  destacados.forEach(p => contenedor.appendChild(crearCardProducto(p)));
}

function renderCatalogo(contenedorId) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;
  contenedor.innerHTML = "";
  PRODUCTOS.forEach(p => contenedor.appendChild(crearCardProducto(p)));
}

function getProductoPorId(id) {
  return PRODUCTOS.find(p => p.id === id);
}

function getParametroUrl(nombre) {
  const params = new URLSearchParams(window.location.search);
  return params.get(nombre);
}
