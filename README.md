# 🍽️ Carta Digital · Restaurante Deluxe

Carta digital interactiva para un restaurante: explora el menú, filtra por categoría y arma tu pedido con un carrito de compras. Hecha con HTML, CSS y JavaScript puro, sin dependencias ni paso de compilación.

## ✨ Características

- Catálogo de 20 platos en 5 categorías (entradas, platos fuertes, postres, bebidas y comida rápida).
- Filtros por categoría en un clic.
- Carrito con cantidades, eliminación de ítems y total en COP.
- Diseño responsive con estética elegante (dorado y tipografías Playfair Display + Inter).

## 🗂️ Estructura

```
carta-digital/
├── index.html   # Estructura de la página
├── style.css    # Estilos
├── app.js       # Datos del menú, filtros y lógica del carrito
├── README.md
├── LICENSE
└── .gitignore
```

## 🚀 Cómo usarlo

No necesita instalación. Clona el repositorio y abre `index.html` en el navegador:

```bash
git clone https://github.com/TU_USUARIO/carta-digital.git
cd carta-digital
```

O sírvelo con un servidor local:

```bash
python3 -m http.server 8000
# luego abre http://localhost:8000
```

## 🌐 Demo en línea (GitHub Pages)

Una vez activado Pages (Settings → Pages → rama `main`, carpeta `/ (root)`), estará disponible en:

`https://TU_USUARIO.github.io/carta-digital/`

## ✏️ Personalización

Los platos están definidos en el arreglo `platos` al inicio de `app.js`. Para agregar uno nuevo:

```js
{ id: 21, name: 'Nombre', desc: 'Descripción', price: 50000, category: 'fuerte' }
```

Categorías válidas: `entrada`, `fuerte`, `postre`, `bebida`, `rapida`.

## 📄 Licencia

Distribuido bajo licencia MIT. Consulta el archivo [LICENSE](LICENSE).
