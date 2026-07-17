let PRODUCTS = [];
let _productsPromise = null;

async function fetchProducts() {
  if (!_productsPromise) {
    _productsPromise = (async () => {
      try {
        const res = await fetch('data/products.json');
        if (!res.ok) throw new Error('HTTP ' + res.status);
        PRODUCTS = await res.json();
       
        localStorage.setItem('adidas_products_v2', JSON.stringify(PRODUCTS));
      } catch (err) {
       
        const cached = localStorage.getItem('adidas_products_v2');
        if (cached) {
          PRODUCTS = JSON.parse(cached);
        } else if (typeof FALLBACK_PRODUCTS !== 'undefined') {
          PRODUCTS = FALLBACK_PRODUCTS;
        } else {
          PRODUCTS = [];
        }
        console.warn('Using fallback products (fetch failed):', err);
      }
      return PRODUCTS;
    })();
  }
  return _productsPromise;
}

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}

//
function galleryFor(product) {
  return { images: product.images, thumbs: product.images };
}



const CART_KEY = 'adidas_cart';

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(id, qty) {
  if (qty <= 0) return;
  const cart = getCart();
  const line = cart.find((l) => l.id === id);
  if (line) {
    line.qty += qty;
  } else {
    cart.push({ id, qty });
  }
  saveCart(cart);
}

function removeFromCart(id) {
  saveCart(getCart().filter((l) => l.id !== id));
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
}

function cartCount() {
  return getCart().reduce((sum, l) => sum + l.qty, 0);
}

function cartTotal() {
  return getCart().reduce((sum, l) => {
    const p = getProduct(l.id);
    return sum + (p ? p.price * l.qty : 0);
  }, 0);
}
