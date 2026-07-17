

document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('productContainer');
  if (!container) return;

  await fetchProducts();

  const id = new URLSearchParams(location.search).get('id');
  const product = getProduct(id);

  if (!product) {
    container.innerHTML =
      '<p class="not-found">Product not found. <a href="index.html">Back to shop</a></p>';
    return;
  }

  document.title = 'adidas — ' + product.name;

  const gallery = galleryFor(product);
  let currentIdx = 0;
  let quantity = 1;


  document.getElementById('pCategory').textContent = product.category;
  document.getElementById('pName').textContent = product.name;
  document.getElementById('pDesc').textContent = product.desc;
  document.getElementById('pPrice').textContent = '$' + product.price.toFixed(2);
  document.getElementById('pOldPrice').textContent = '$' + product.oldPrice.toFixed(2);
  const off = Math.round((1 - product.price / product.oldPrice) * 100);
  document.getElementById('pDiscount').textContent = '-' + off + '%';

 
  const thumbs = document.getElementById('thumbs');
  const lbThumbs = document.getElementById('lbThumbs');
  gallery.thumbs.forEach((src, i) => {
    thumbs.appendChild(makeThumb(src, i, 'thumb'));
    lbThumbs.appendChild(makeThumb(src, i, 'lb-thumb'));
  });

  function makeThumb(src, i, cls) {
    const img = document.createElement('img');
    img.src = src;
    img.className = cls + (i === 0 ? ' active' : '');
    img.dataset.index = i;
    img.alt = product.name + ' view ' + (i + 1);
    img.addEventListener('click', () => showImage(i));
    return img;
  }


  const mainImg = document.getElementById('mainImg');
  const lbMainImg = document.getElementById('lbMainImg');

  function showImage(idx) {
    currentIdx = (idx + gallery.images.length) % gallery.images.length;
    mainImg.src = gallery.images[currentIdx];
    lbMainImg.src = gallery.images[currentIdx];
    document
      .querySelectorAll('.thumb, .lb-thumb')
      .forEach((t) => t.classList.toggle('active', Number(t.dataset.index) === currentIdx));
  }
  showImage(0);

  document.getElementById('nextBtn').addEventListener('click', () => showImage(currentIdx + 1));
  document.getElementById('prevBtn').addEventListener('click', () => showImage(currentIdx - 1));
  document.getElementById('lbNextBtn').addEventListener('click', () => showImage(currentIdx + 1));
  document.getElementById('lbPrevBtn').addEventListener('click', () => showImage(currentIdx - 1));

 
  const lightbox = document.getElementById('lightbox');
  mainImg.addEventListener('click', () => lightbox.classList.remove('hidden'));
  document.getElementById('closeLightboxBtn').addEventListener('click', () =>
    lightbox.classList.add('hidden')
  );
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.add('hidden');
  });
  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') lightbox.classList.add('hidden');
    if (e.key === 'ArrowRight') showImage(currentIdx + 1);
    if (e.key === 'ArrowLeft') showImage(currentIdx - 1);
  });


  const qtyDisplay = document.getElementById('quantityDisplay');
  document.getElementById('plusBtn').addEventListener('click', () => {
    quantity++;
    qtyDisplay.textContent = quantity;
  });
  document.getElementById('minusBtn').addEventListener('click', () => {
    if (quantity > 1) {
      quantity--;
      qtyDisplay.textContent = quantity;
    }
  });


  const addBtn = document.getElementById('addToCartBtn');
  addBtn.addEventListener('click', () => {
    addToCart(product.id, quantity);
    renderCartWidget();

    const original = addBtn.innerHTML;
    addBtn.classList.add('added');
    addBtn.textContent = '✓ Added to cart';
    setTimeout(() => {
      addBtn.classList.remove('added');
      addBtn.innerHTML = original;
    }, 1200);
  });
});
