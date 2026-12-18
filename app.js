(function() {
  const platos = [
    { id: 1, name: 'Carpaccio de res', desc: 'Láminas de res con parmesano, rúcula y reducción de balsámico.', price: 68000, category: 'entrada' },
    { id: 2, name: 'Bruschetta de tomate', desc: 'Pan tostado con tomate cherry, albahaca y aceite de oliva.', price: 42000, category: 'entrada' },
    { id: 3, name: 'Gamba al ajillo', desc: 'Gambas salteadas con ajo, perejil y un toque de limón.', price: 107000, category: 'entrada' },
    { id: 4, name: 'Empanadas de carne', desc: 'Empanadas horneadas con carne, huevo y aceitunas.', price: 28000, category: 'entrada' },
    { id: 5, name: 'Risotto de hongos', desc: 'Arroz cremoso, hongos silvestres y parmesano.', price: 132000, category: 'fuerte' },
    { id: 6, name: 'Solomillo Wellington', desc: 'Solomillo, duxelles de champiñones, hojaldre y salsa de vino tinto.', price: 239000, category: 'fuerte' },
    { id: 7, name: 'Salmón a la plancha', desc: 'Salmón con costra de hierbas, acompañado de puré de papa y espárragos.', price: 158000, category: 'fuerte' },
    { id: 8, name: 'Pasta al pesto', desc: 'Fettuccine con pesto casero, piñones y queso pecorino.', price: 94000, category: 'fuerte' },
    { id: 9, name: 'Pechuga de pollo gratinada', desc: 'Pechuga con queso gratinado, champiñones y puré de papa.', price: 82000, category: 'fuerte' },
    { id: 10, name: 'Tarta de queso', desc: 'Tarta cremosa con coulis de frutos rojos y textura sedosa.', price: 58000, category: 'postre' },
    { id: 11, name: 'Brownie con helado', desc: 'Brownie de chocolate intenso con helado de vainilla y caramelo.', price: 49000, category: 'postre' },
    { id: 12, name: 'Flan de caramelo', desc: 'Flan casero con caramelo y un toque de vainilla.', price: 32000, category: 'postre' },
    { id: 13, name: 'Vino tinto reserva', desc: 'Copa de vino tinto chileno, cuerpo medio y taninos suaves.', price: 35000, category: 'bebida' },
    { id: 14, name: 'Limonada de hierbabuena', desc: 'Limonada natural con hierbabuena y un toque de jengibre.', price: 28000, category: 'bebida' },
    { id: 15, name: 'Café expreso', desc: 'Café expreso 100% arábica, con aroma a chocolate.', price: 18000, category: 'bebida' },
    { id: 16, name: 'Jugo natural de frutas', desc: 'Jugo fresco de frutas de temporada (naranja, lulo o mora).', price: 22000, category: 'bebida' },
    { id: 17, name: 'Hamburguesa Deluxe', desc: 'Hamburguesa doble con queso cheddar, lechuga, tomate y salsa especial.', price: 45000, category: 'rapida' },
    { id: 18, name: 'Perro caliente especial', desc: 'Perro caliente con salchicha, papitas, queso y salsas.', price: 32000, category: 'rapida' },
    { id: 19, name: 'Nachos con queso', desc: 'Totopos con queso fundido, jalapeños y guacamole.', price: 38000, category: 'rapida' },
    { id: 20, name: 'Alitas BBQ', desc: 'Alitas de pollo con salsa BBQ, acompañadas de zanahoria y apio.', price: 52000, category: 'rapida' }
  ];

  let cart = [];
  let currentFilter = 'all';

  const cartaGrid = document.getElementById('cartaGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cartItemsEl = document.getElementById('cartItems');
  const cartTotalPrice = document.getElementById('cartTotalPrice');
  const cartCount = document.getElementById('cartCount');
  const openCartBtn = document.getElementById('openCartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartOverlay = document.getElementById('cartOverlay');
  const checkoutBtn = document.getElementById('checkoutBtn');

  function renderPlatos(filter = 'all') {
    const filtered = filter === 'all' ? platos : platos.filter(p => p.category === filter);
    if (filtered.length === 0) {
      cartaGrid.innerHTML =
        `<p style="grid-column:1/-1; text-align:center; color:rgba(255,255,255,0.2); padding:30px;">No hay platos en esta categoría.</p>`;
      return;
    }
    cartaGrid.innerHTML = filtered.map(p => `
      <div class="plate-card" data-id="${p.id}">
        <span class="category-tag">${p.category}</span>
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <div class="bottom-row">
          <span class="price">$${p.price.toLocaleString('es-CO')} COP</span>
          <button class="btn-add" data-id="${p.id}">➕ Agregar</button>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('.btn-add').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const id = parseInt(this.dataset.id);
        const item = platos.find(p => p.id === id);
        if (item) addToCart(item, this);
      });
    });
  }

  function addToCart(item, btnElement) {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }
    updateCartUI();
    if (btnElement) {
      btnElement.textContent = '✓ Agregado';
      btnElement.classList.add('added');
      setTimeout(() => {
        btnElement.textContent = '➕ Agregar';
        btnElement.classList.remove('added');
      }, 700);
    }
  }

  function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    updateCartUI();
  }

  function updateQuantity(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    const newQty = item.quantity + delta;
    if (newQty <= 0) {
      removeFromCart(id);
    } else {
      item.quantity = newQty;
      updateCartUI();
    }
  }

  function getTotalItems() {
    return cart.reduce((acc, c) => acc + c.quantity, 0);
  }

  function getTotalPrice() {
    return cart.reduce((acc, c) => acc + c.price * c.quantity, 0);
  }

  function updateCartUI() {
    const totalItems = getTotalItems();
    cartCount.textContent = totalItems;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `<div class="cart-empty">🛒 Aún no has agregado nada.</div>`;
    } else {
      cartItemsEl.innerHTML = cart.map(c => `
        <div class="cart-item" data-id="${c.id}">
          <div class="item-info">
            <span class="item-name">${c.name}</span>
            <span class="item-price">$${c.price.toLocaleString('es-CO')} COP</span>
          </div>
          <div class="item-actions">
            <button class="qty-dec" data-id="${c.id}">−</button>
            <span class="qty">${c.quantity}</span>
            <button class="qty-inc" data-id="${c.id}">+</button>
            <button class="remove-item" data-id="${c.id}">✕</button>
          </div>
        </div>
      `).join('');

      document.querySelectorAll('.qty-dec').forEach(btn => {
        btn.addEventListener('click', function() {
          const id = parseInt(this.dataset.id);
          updateQuantity(id, -1);
        });
      });
      document.querySelectorAll('.qty-inc').forEach(btn => {
        btn.addEventListener('click', function() {
          const id = parseInt(this.dataset.id);
          updateQuantity(id, 1);
        });
      });
      document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
          const id = parseInt(this.dataset.id);
          removeFromCart(id);
        });
      });
    }

    const total = getTotalPrice();
    cartTotalPrice.textContent = `$${total.toLocaleString('es-CO')} COP`;
  }

  function openCart() {
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  openCartBtn.addEventListener('click', openCart);
  closeCartBtn.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', function(e) {
    if (e.target === this) closeCart();
  });

  checkoutBtn.addEventListener('click', function() {
    if (cart.length === 0) {
      alert('Tu carrito está vacío. Agrega algunos platos.');
      return;
    }
    const total = getTotalPrice();
    alert(`✅ Pedido confirmado. Total: $${total.toLocaleString('es-CO')} COP. ¡Gracias por tu compra!`);
    cart = [];
    updateCartUI();
    closeCart();
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentFilter = this.dataset.filter;
      renderPlatos(currentFilter);
    });
  });

  renderPlatos('all');
  updateCartUI();
})();
