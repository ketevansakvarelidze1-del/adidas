

document.addEventListener('DOMContentLoaded', async () => {
  const grid = document.getElementById('checkoutGrid');
  const itemsEl = document.getElementById('orderItems');
  const totalEl = document.getElementById('orderTotal');
  const form = document.getElementById('checkoutForm');
  const confirmation = document.getElementById('confirmation');
  if (!grid) return;

  await fetchProducts();
  renderSummary();

  function renderSummary() {
    const cart = getCart();

    if (cart.length === 0) {
      grid.innerHTML =
        '<p class="empty-checkout">Your cart is empty. <a href="index.html">Start shopping →</a></p>';
      return;
    }

    itemsEl.innerHTML = '';
    cart.forEach((line) => {
      const p = getProduct(line.id);
      if (!p) return;
      const lineTotal = (p.price * line.qty).toFixed(2);

      const row = document.createElement('div');
      row.className = 'order-item';
      row.innerHTML = `
        <img src="${p.images[0]}" alt="${p.name}">
        <div class="order-item-info">
          <p class="order-item-name">${p.name}</p>
          <p class="order-item-meta">$${p.price.toFixed(2)} × ${line.qty}</p>
        </div>
        <span class="order-item-total">$${lineTotal}</span>
      `;

      const del = document.createElement('button');
      del.className = 'delete-btn';
      del.innerHTML = '<img src="images/icon-delete.svg" alt="Remove">';
      del.addEventListener('click', () => {
        removeFromCart(p.id);
        renderCartWidget();
        renderSummary();
      });
      row.appendChild(del);

      itemsEl.appendChild(row);
    });

    totalEl.textContent = '$' + cartTotal().toFixed(2);
  }


  const rules = {
    name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your full name.'),
    email: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address.',
    address: (v) => (v.trim().length >= 5 ? '' : 'Please enter your address.'),
    city: (v) => (v.trim().length >= 2 ? '' : 'Please enter your city.'),
    zip: (v) => (/^\d{4,10}$/.test(v.trim()) ? '' : 'ZIP should be 4–10 digits.'),
    card: (v) =>
      /^\d{16}$/.test(v.replace(/\s/g, '')) ? '' : 'Card number must be 16 digits.',
  };

  function validateField(field) {
    const rule = rules[field.name];
    if (!rule) return true;
    const msg = rule(field.value);
    const errEl = field.parentElement.querySelector('.field-error');
    if (msg) {
      field.classList.add('invalid');
      if (errEl) errEl.textContent = msg;
      return false;
    }
    field.classList.remove('invalid');
    if (errEl) errEl.textContent = '';
    return true;
  }

  if (form) {
   
    form.querySelectorAll('input').forEach((input) => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) validateField(input);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (getCart().length === 0) {
        alert('Your cart is empty.');
        return;
      }

      let allValid = true;
      form.querySelectorAll('input').forEach((input) => {
        if (!validateField(input)) allValid = false;
      });
      if (!allValid) {
        form.querySelector('.invalid')?.focus();
        return;
      }

      const name = form.elements['name'].value.trim();
      const total = cartTotal().toFixed(2);

      clearCart();
      renderCartWidget();

      grid.classList.add('hidden');
      confirmation.classList.remove('hidden');
      document.getElementById('confirmationText').textContent =
        `Thanks ${name}, your order of $${total} is confirmed. A confirmation email is on its way.`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
