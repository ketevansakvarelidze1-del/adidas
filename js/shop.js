

const CATEGORIES = ['All', 'Running', 'Originals', 'Lifestyle'];

document.addEventListener('DOMContentLoaded', async () => {
  const filterBar = document.getElementById('filterBar');
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  grid.innerHTML = '<p class="loading">Loading products…</p>';

 
  await fetchProducts();

  const params = new URLSearchParams(location.search);
  let active = params.get('cat') || 'All';
  if (!CATEGORIES.includes(active)) active = 'All';

  
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn' + (cat === active ? ' active' : '');
    btn.textContent = cat === 'All' ? 'Shop All' : cat;
    btn.addEventListener('click', () => {
      active = cat;
      render();
      history.replaceState(null, '', '?cat=' + cat);
      document
        .querySelectorAll('.filter-btn')
        .forEach((b) => b.classList.toggle('active', b === btn));
    });
    filterBar.appendChild(btn);
  });

  
  function render() {
    const list =
      active === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);

    if (list.length === 0) {
      grid.innerHTML = '<p class="loading">No products found.</p>';
      return;
    }

    grid.innerHTML = '';
    list.forEach((p) => {
      const off = Math.round((1 - p.price / p.oldPrice) * 100);
      const card = document.createElement('a');
      card.className = 'product-card';
      card.href = 'product.html?id=' + p.id;
      card.innerHTML = `
        <div class="card-img">
          ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ''}
          <img src="${p.images[0]}" alt="${p.name}">
        </div>
        <span class="card-cat">${p.category}</span>
        <h3 class="card-name">${p.name}</h3>
        <p class="card-price">
          $${p.price.toFixed(2)}
          <span class="card-old">$${p.oldPrice.toFixed(2)}</span>
          <span class="card-off">-${off}%</span>
        </p>
      `;
      grid.appendChild(card);
    });
  }

  render();
});
