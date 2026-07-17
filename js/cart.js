

document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const overlay = document.getElementById('mobileOverlay');

  const cartBtn = document.getElementById('cartBtn');
  const cartDropdown = document.getElementById('cartDropdown');

 
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      mobileNav.classList.add('open');
      overlay.classList.remove('hidden');
    });
  }
  if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);
  function closeMenu() {
    mobileNav.classList.remove('open');
    overlay.classList.add('hidden');
  }

 
  if (cartBtn) {
    cartBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      cartDropdown.classList.toggle('hidden');
    });
    document.addEventListener('click', (e) => {
      if (!cartDropdown.contains(e.target) && !cartBtn.contains(e.target)) {
        cartDropdown.classList.add('hidden');
      }
    });
  }

  fetchProducts().then(renderCartWidget);
});


function renderCartWidget() {
  const badge = document.getElementById('cartBadge');
  const content = document.getElementById('cartContent');
  if (!badge || !content) return;

  const cart = getCart();
  const count = cartCount();

  if (count > 0) {
    badge.textContent = count;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

  if (cart.length === 0) {
    content.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
    return;
  }

  content.innerHTML = '';
  cart.forEach((line) => {
    const p = getProduct(line.id);
    if (!p) return;
    const total = (p.price * line.qty).toFixed(2);

    const item = document.createElement('div');
    item.className = 'cart-item-div';
    item.innerHTML = `
      <img src="${p.images[0]}" class="cart-thumb" alt="${p.name}">
      <div class="cart-text">
        <p>${p.name}</p>
        <p>$${p.price.toFixed(2)} x ${line.qty} <b>$${total}</b></p>
      </div>
    `;

    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.innerHTML = '<img src="images/icon-delete.svg" alt="Remove">';
    del.addEventListener('click', () => {
      removeFromCart(p.id);
      renderCartWidget();
    });

    item.appendChild(del);
    content.appendChild(item);
  });

  const checkout = document.createElement('a');
  checkout.href = 'checkout.html';
  checkout.className = 'checkout-btn';
  checkout.textContent = 'Checkout';
  content.appendChild(checkout);
}
