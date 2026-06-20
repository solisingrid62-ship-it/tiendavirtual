document.addEventListener('DOMContentLoaded', () => {
    cargarCategorias();

    document.getElementById('categorias').addEventListener('change', (e) => {
        const categoriaSeleccionada = e.target.value;
        cargarProductos(categoriaSeleccionada);
    })
});


function cargarCategorias() {
    const listaCategorias =  document.getElementById('categorias')
    fetch('https://dummyjson.com/products/categories')
    .then(respuesta => respuesta.json())
    .then(categorias => {
        categorias.forEach(categoria => {
             listaCategorias.appendChild(new Option(categoria.name, categoria.slug));
        });
        cargarProductos(categoria[0].slug);
    })
}

function cargarProductos(categoria) {
    fetch(`https://dummyjson.com/products/category/${categoria}`)
    .then(respuesta => respuesta.json())
    .then(productos => {
        listaProductos.innerHTML = '';
        productos.products.forEach(productos => {
            const tarjetaProducto = document.createElement('div');
            tarjetaProducto.classList.add('card'); //agregamos la clase al elemento HTML
            tarjetaProducto.innerHTML = `
            <div class="img-container">
            <img src="${productos.thumbnail}" alt="${productos.title}" />
            </div>
            <div>
                 <h3 class="card-text-title">${productos.title}</h3
                 <p>${productos.description}</p>
                 <h4> Price:$${productos.price}</4>
               
                 <button class="btn-carrito">Agregar al carrito</button>
            </div>
            `;
            listaProductos.appendChild(tarjetaProducto);
        })
    })
}