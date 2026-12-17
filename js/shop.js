/**
 * INDOFRENCH Sleep Products - Cart, Variant Selector & Checkout Enquiry Engine
 */
(function (global) {
  'use strict';

  var CART_STORAGE_KEY = 'indofrench_cart_v1';
  var BUY_NOW_STORAGE_KEY = 'indofrench_buy_now_v1';

  /* ================= CART STORAGE HELPERS ================= */
  function readCart() {
    try {
      var raw = global.localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writeCart(items) {
    try {
      global.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      // Ignore storage quota / privacy errors
    }
    syncCartBadges();
    renderCartDrawerBody();
    renderCartPage();
  }

  function buildVariantKey(productId, size, height) {
    return [productId || '', size || 'Standard', height || 'Standard'].join('||');
  }

  function addToCart(item) {
    if (!item || !item.productId) return [];
    var items = readCart();
    var qty = Math.max(1, Math.min(99, parseInt(item.quantity, 10) || 1));
    var key = item.variantKey || buildVariantKey(item.productId, item.size, item.height);
    var found = false;

    for (var i = 0; i < items.length; i++) {
      if (items[i].variantKey === key) {
        items[i].quantity = Math.min(99, (parseInt(items[i].quantity, 10) || 1) + qty);
        found = true;
        break;
      }
    }

    if (!found) {
      items.push({
        variantKey: key,
        productId: item.productId,
        slug: item.slug || '',
        name: item.name,
        category: item.category || '',
        image: item.image || '',
        size: item.size || 'Standard',
        height: item.height || 'Standard',
        price: typeof item.price === 'number' && !isNaN(item.price) ? item.price : 0,
        compareAtPrice: typeof item.compareAtPrice === 'number' && !isNaN(item.compareAtPrice) ? item.compareAtPrice : null,
        isCustomQuote: Boolean(item.isCustomQuote),
        quantity: qty,
        url: item.url || 'products.html'
      });
    }

    writeCart(items);
    return items;
  }

  function updateCartItemQty(variantKey, newQty) {
    var items = readCart();
    var qty = parseInt(newQty, 10);
    if (isNaN(qty) || qty < 1) {
      items = items.filter(function (it) { return it.variantKey !== variantKey; });
    } else {
      qty = Math.min(99, qty);
      for (var i = 0; i < items.length; i++) {
        if (items[i].variantKey === variantKey) {
          items[i].quantity = qty;
          break;
        }
      }
    }
    writeCart(items);
    return items;
  }

  function removeCartItem(variantKey) {
    var items = readCart().filter(function (it) { return it.variantKey !== variantKey; });
    writeCart(items);
    return items;
  }

  function clearCart() {
    writeCart([]);
  }

  function getCartTotals() {
    var items = readCart();
    var itemCount = 0;
    var subtotal = 0;
    var hasCustomQuote = false;

    items.forEach(function (it) {
      var q = Math.max(1, parseInt(it.quantity, 10) || 1);
      itemCount += q;
      if (it.isCustomQuote || !it.price) {
        hasCustomQuote = true;
      } else {
        subtotal += it.price * q;
      }
    });

    return {
      items: items,
      itemCount: itemCount,
      subtotal: subtotal,
      total: subtotal,
      hasCustomQuote: hasCustomQuote
    };
  }

  function formatMoney(amount, isCustomQuote) {
    if (isCustomQuote || typeof amount !== 'number' || isNaN(amount) || amount <= 0) {
      return 'Custom Quote';
    }
    return '₹ ' + amount.toLocaleString('en-IN') + '/-';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ================= HEADER CART BUTTON & BADGE ================= */
  function syncCartBadges() {
    var totals = getCartTotals();
    var badges = document.querySelectorAll('[data-cart-count]');
    badges.forEach(function (badge) {
      badge.textContent = String(totals.itemCount);
      badge.classList.toggle('has-items', totals.itemCount > 0);
    });
    var triggers = document.querySelectorAll('#headerCartBtn');
    triggers.forEach(function (btn) {
      btn.setAttribute('aria-label', 'Shopping Cart (' + totals.itemCount + ' items)');
    });
  }

  function injectHeaderCartButton() {
    var headerActions = document.querySelector('.header-actions');
    if (!headerActions || headerActions.querySelector('#headerCartBtn')) return;

    var cartBtn = document.createElement('button');
    cartBtn.type = 'button';
    cartBtn.id = 'headerCartBtn';
    cartBtn.className = 'header-cart-btn';
    cartBtn.setAttribute('aria-label', 'Shopping Cart (0 items)');
    cartBtn.setAttribute('title', 'View Cart');
    cartBtn.innerHTML =
      '<i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>' +
      '<span class="header-cart-badge" data-cart-count>0</span>';

    var hamburger = headerActions.querySelector('#hamburgerBtn');
    if (hamburger) {
      headerActions.insertBefore(cartBtn, hamburger);
    } else {
      headerActions.appendChild(cartBtn);
    }

    cartBtn.addEventListener('click', function () {
      openCartDrawer();
    });
  }

  /* ================= SLIDE-OVER CART DRAWER ================= */
  function ensureCartDrawer() {
    if (document.getElementById('cartDrawer')) return;

    var backdrop = document.createElement('div');
    backdrop.id = 'cartDrawerBackdrop';
    backdrop.className = 'cart-drawer-backdrop';

    var drawer = document.createElement('aside');
    drawer.id = 'cartDrawer';
    drawer.className = 'cart-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'Shopping Cart');
    drawer.innerHTML =
      '<div class="cart-drawer-header">' +
        '<div class="cart-drawer-title-wrap">' +
          '<i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>' +
          '<h2>Your Cart (<span data-cart-count>0</span>)</h2>' +
        '</div>' +
        '<button type="button" class="cart-drawer-close" id="cartDrawerClose" aria-label="Close cart">&times;</button>' +
      '</div>' +
      '<div class="cart-drawer-body" id="cartDrawerBody"></div>' +
      '<div class="cart-drawer-footer" id="cartDrawerFooter"></div>';

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    backdrop.addEventListener('click', closeCartDrawer);
    drawer.querySelector('#cartDrawerClose').addEventListener('click', closeCartDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeCartDrawer();
      }
    });

    // Event delegation inside drawer body for qty & remove
    drawer.querySelector('#cartDrawerBody').addEventListener('click', function (e) {
      var decBtn = e.target.closest('[data-cart-dec]');
      var incBtn = e.target.closest('[data-cart-inc]');
      var remBtn = e.target.closest('[data-cart-rem]');
      if (decBtn) {
        var key = decBtn.getAttribute('data-cart-dec');
        var item = readCart().find(function (x) { return x.variantKey === key; });
        if (item) updateCartItemQty(key, item.quantity - 1);
      } else if (incBtn) {
        var keyInc = incBtn.getAttribute('data-cart-inc');
        var itemInc = readCart().find(function (x) { return x.variantKey === keyInc; });
        if (itemInc) updateCartItemQty(keyInc, itemInc.quantity + 1);
      } else if (remBtn) {
        removeCartItem(remBtn.getAttribute('data-cart-rem'));
      }
    });
  }

  function openCartDrawer() {
    ensureCartDrawer();
    renderCartDrawerBody();
    var drawer = document.getElementById('cartDrawer');
    var backdrop = document.getElementById('cartDrawerBackdrop');
    if (drawer && backdrop) {
      backdrop.classList.add('open');
      drawer.classList.add('open');
      document.body.style.overflow = 'hidden';
      var closeBtn = document.getElementById('cartDrawerClose');
      if (closeBtn) closeBtn.focus();
    }
  }

  function closeCartDrawer() {
    var drawer = document.getElementById('cartDrawer');
    var backdrop = document.getElementById('cartDrawerBackdrop');
    if (drawer) drawer.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderCartDrawerBody() {
    var body = document.getElementById('cartDrawerBody');
    var footer = document.getElementById('cartDrawerFooter');
    if (!body || !footer) return;

    var totals = getCartTotals();
    if (totals.items.length === 0) {
      body.innerHTML =
        '<div class="cart-empty-state">' +
          '<div class="cart-empty-icon"><i class="fa-solid fa-bag-shopping" aria-hidden="true"></i></div>' +
          '<h3>Your cart is empty</h3>' +
          '<p>Explore our 100% Organic Natural Latex mattresses, pillows, cushions, and toppers.</p>' +
          '<a href="products.html" class="btn-cart-primary">Browse Products</a>' +
        '</div>';
      footer.innerHTML =
        '<a href="cart.html" class="btn-cart-secondary" style="width:100%; justify-content:center;">Open Cart Page</a>';
      return;
    }

    body.innerHTML = totals.items.map(function (it) {
      var lineTotal = it.isCustomQuote || !it.price ? 'Custom Quote' : formatMoney(it.price * it.quantity, false);
      var unitLabel = it.isCustomQuote || !it.price ? 'Custom Quote' : formatMoney(it.price, false);
      return (
        '<div class="cart-drawer-item">' +
          '<a href="' + escapeHtml(it.url) + '" class="cart-item-thumb-link">' +
            '<img src="' + escapeHtml(it.image) + '" alt="' + escapeHtml(it.name) + '" class="cart-item-thumb">' +
          '</a>' +
          '<div class="cart-item-info">' +
            '<a href="' + escapeHtml(it.url) + '" class="cart-item-name">' + escapeHtml(it.name) + '</a>' +
            '<div class="cart-item-meta">' +
              '<span>Size: <strong>' + escapeHtml(it.size) + '</strong></span>' +
              '<span>Height: <strong>' + escapeHtml(it.height) + '</strong></span>' +
            '</div>' +
            '<div class="cart-item-price-row">' +
              '<span class="cart-item-unit">' + escapeHtml(unitLabel) + '</span>' +
              '<span class="cart-item-line-total">' + escapeHtml(lineTotal) + '</span>' +
            '</div>' +
            '<div class="cart-item-controls">' +
              '<div class="cart-qty-mini">' +
                '<button type="button" data-cart-dec="' + escapeHtml(it.variantKey) + '" aria-label="Decrease quantity of ' + escapeHtml(it.name) + '">-</button>' +
                '<span>' + it.quantity + '</span>' +
                '<button type="button" data-cart-inc="' + escapeHtml(it.variantKey) + '" aria-label="Increase quantity of ' + escapeHtml(it.name) + '">+</button>' +
              '</div>' +
              '<button type="button" class="cart-item-remove" data-cart-rem="' + escapeHtml(it.variantKey) + '" aria-label="Remove ' + escapeHtml(it.name) + ' from cart">' +
                '<i class="fa-solid fa-trash-can" aria-hidden="true"></i> Remove' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var subtotalDisplay = totals.subtotal > 0 ? formatMoney(totals.subtotal, false) : (totals.hasCustomQuote ? 'Custom Quote' : '₹ 0/-');
    footer.innerHTML =
      '<div class="cart-summary-rows">' +
        '<div class="cart-summary-line"><span>Subtotal</span><strong>' + escapeHtml(subtotalDisplay) + '</strong></div>' +
        '<div class="cart-summary-line total"><span>Total (Incl. GST)</span><strong>' + escapeHtml(subtotalDisplay) + (totals.hasCustomQuote && totals.subtotal > 0 ? ' + Quote' : '') + '</strong></div>' +
      '</div>' +
      '<div class="cart-drawer-actions">' +
        '<a href="cart.html" class="btn-cart-secondary">View Cart</a>' +
        '<a href="contact-us.html?source=cart" class="btn-cart-primary">Proceed to Order <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' +
      '</div>';
  }

  /* ================= FULL CART PAGE (cart.html) ================= */
  function renderCartPage() {
    var root = document.getElementById('cartPageRoot');
    if (!root) return;

    var totals = getCartTotals();
    if (totals.items.length === 0) {
      root.innerHTML =
        '<div class="cart-page-empty">' +
          '<div class="cart-empty-icon"><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i></div>' +
          '<h2>Your Shopping Cart is Empty</h2>' +
          '<p>Looks like you haven\'t added any natural latex sleep products yet.</p>' +
          '<div class="cart-empty-links">' +
            '<a href="mattresses.html" class="btn-cart-primary">Browse Mattresses</a>' +
            '<a href="pillows.html" class="btn-cart-secondary">Browse Pillows</a>' +
            '<a href="cushions.html" class="btn-cart-secondary">Browse Cushions</a>' +
            '<a href="mattress-topper.html" class="btn-cart-secondary">Browse Toppers</a>' +
          '</div>' +
        '</div>';
      return;
    }

    var subtotalText = totals.subtotal > 0 ? formatMoney(totals.subtotal, false) : (totals.hasCustomQuote ? 'Custom Quote' : '₹ 0/-');
    var itemsHtml = totals.items.map(function (it) {
      var unitText = it.isCustomQuote || !it.price ? 'Custom Quote' : formatMoney(it.price, false);
      var lineText = it.isCustomQuote || !it.price ? 'Custom Quote' : formatMoney(it.price * it.quantity, false);
      return (
        '<article class="cart-page-item" data-variant-key="' + escapeHtml(it.variantKey) + '">' +
          '<a href="' + escapeHtml(it.url) + '" class="cart-page-thumb-wrap">' +
            '<img src="' + escapeHtml(it.image) + '" alt="' + escapeHtml(it.name) + '">' +
          '</a>' +
          '<div class="cart-page-item-details">' +
            '<span class="cart-page-cat">' + escapeHtml(it.category) + '</span>' +
            '<h3><a href="' + escapeHtml(it.url) + '">' + escapeHtml(it.name) + '</a></h3>' +
            '<div class="cart-page-specs">' +
              '<span><strong>Length * Breath:</strong> ' + escapeHtml(it.size) + '</span>' +
              '<span><strong>Height:</strong> ' + escapeHtml(it.height) + '</span>' +
              '<span><strong>Unit Price:</strong> ' + escapeHtml(unitText) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="cart-page-item-actions">' +
            '<div class="qty-stepper" role="group" aria-label="Quantity for ' + escapeHtml(it.name) + '">' +
              '<button type="button" class="qty-btn" data-page-dec="' + escapeHtml(it.variantKey) + '" aria-label="Decrease quantity of ' + escapeHtml(it.name) + '"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>' +
              '<input type="number" class="qty-input" value="' + it.quantity + '" min="1" max="99" data-page-qty="' + escapeHtml(it.variantKey) + '" aria-label="Quantity for ' + escapeHtml(it.name) + '">' +
              '<button type="button" class="qty-btn" data-page-inc="' + escapeHtml(it.variantKey) + '" aria-label="Increase quantity of ' + escapeHtml(it.name) + '"><i class="fa-solid fa-plus" aria-hidden="true"></i></button>' +
            '</div>' +
            '<div class="cart-page-line-price">' + escapeHtml(lineText) + '</div>' +
            '<button type="button" class="cart-item-remove" data-page-rem="' + escapeHtml(it.variantKey) + '" aria-label="Remove ' + escapeHtml(it.name) + '">' +
              '<i class="fa-solid fa-trash-can" aria-hidden="true"></i> Remove' +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    root.innerHTML =
      '<div class="cart-page-layout">' +
        '<div class="cart-page-items">' +
          '<div class="cart-page-toolbar">' +
            '<span>' + totals.itemCount + ' item' + (totals.itemCount === 1 ? '' : 's') + ' in cart</span>' +
            '<button type="button" class="cart-clear-btn" id="clearCartBtn">Clear Cart</button>' +
          '</div>' +
          itemsHtml +
        '</div>' +
        '<aside class="cart-page-summary">' +
          '<h2>Order Summary</h2>' +
          '<div class="cart-summary-rows">' +
            '<div class="cart-summary-line"><span>Items (' + totals.itemCount + ')</span><strong>' + escapeHtml(subtotalText) + '</strong></div>' +
            '<div class="cart-summary-line"><span>GST</span><strong>Included (18%)</strong></div>' +
            '<div class="cart-summary-line total"><span>Estimated Total</span><strong>' + escapeHtml(subtotalText) + (totals.hasCustomQuote && totals.subtotal > 0 ? ' + Quote' : '') + '</strong></div>' +
          '</div>' +
          (totals.hasCustomQuote ? '<p class="cart-quote-note">Items marked "Custom Quote" will be quoted by our sleep specialist on the order enquiry step.</p>' : '') +
          '<a href="contact-us.html?source=cart" class="btn-cart-primary cart-checkout-btn">Proceed to Order / Enquire <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' +
          '<a href="products.html" class="btn-cart-secondary cart-continue-btn">Continue Shopping</a>' +
        '</aside>' +
      '</div>';
  }

  function bindCartPageEvents() {
    var root = document.getElementById('cartPageRoot');
    if (!root || root.dataset.bound === '1') return;
    root.dataset.bound = '1';

    root.addEventListener('click', function (e) {
      var dec = e.target.closest('[data-page-dec]');
      var inc = e.target.closest('[data-page-inc]');
      var rem = e.target.closest('[data-page-rem]');
      var clearBtn = e.target.closest('#clearCartBtn');

      if (dec) {
        var k1 = dec.getAttribute('data-page-dec');
        var it1 = readCart().find(function (x) { return x.variantKey === k1; });
        if (it1) updateCartItemQty(k1, it1.quantity - 1);
      } else if (inc) {
        var k2 = inc.getAttribute('data-page-inc');
        var it2 = readCart().find(function (x) { return x.variantKey === k2; });
        if (it2) updateCartItemQty(k2, it2.quantity + 1);
      } else if (rem) {
        removeCartItem(rem.getAttribute('data-page-rem'));
      } else if (clearBtn) {
        clearCart();
      }
    });

    root.addEventListener('change', function (e) {
      var qtyInput = e.target.closest('[data-page-qty]');
      if (qtyInput) {
        var key = qtyInput.getAttribute('data-page-qty');
        var val = parseInt(qtyInput.value, 10);
        if (isNaN(val) || val < 1) val = 1;
        updateCartItemQty(key, val);
      }
    });
  }

  /* ================= TOAST NOTIFICATION ================= */
  function showShopToast(message) {
    var existing = document.getElementById('shopToast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.id = 'shopToast';
    toast.className = 'shop-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML =
      '<div class="shop-toast-msg"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> <span>' + escapeHtml(message) + '</span></div>' +
      '<div class="shop-toast-actions">' +
        '<button type="button" class="shop-toast-btn" id="toastOpenCartBtn">View Cart</button>' +
        '<button type="button" class="shop-toast-close" aria-label="Dismiss notification">&times;</button>' +
      '</div>';

    document.body.appendChild(toast);
    requestAnimationFrame(function () {
      toast.classList.add('visible');
    });

    toast.querySelector('#toastOpenCartBtn').addEventListener('click', function () {
      toast.remove();
      openCartDrawer();
    });
    toast.querySelector('.shop-toast-close').addEventListener('click', function () {
      toast.remove();
    });

    setTimeout(function () {
      if (toast.parentNode) {
        toast.classList.remove('visible');
        setTimeout(function () {
          if (toast.parentNode) toast.remove();
        }, 250);
      }
    }, 4500);
  }

  /* ================= PRODUCT DETAIL PAGE ENGINE ================= */
  function initProductDetailPage() {
    var detailRoot = document.querySelector('[data-product-slug]');
    if (!detailRoot || detailRoot.dataset.initialized === '1') return;
    if (!global.INDOFRENCH_CATALOG) return;
    detailRoot.dataset.initialized = '1';

    var slug = detailRoot.getAttribute('data-product-slug');
    var product = global.INDOFRENCH_CATALOG.getProductBySlug(slug);
    if (!product) return;

    // Elements
    var mainImg = document.getElementById('mainImg');
    var thumbsWrap = document.getElementById('pdetailThumbs');
    var priceEl = document.getElementById('productPrice');
    var compareEl = document.getElementById('productComparePrice');
    var saveBadgeEl = document.getElementById('productSaveBadge');
    var gstEl = document.getElementById('productGstNote');
    var specCodeEl = document.getElementById('specProductCode');
    var specSizeEl = document.getElementById('specSelectedSize');
    var specHeightEl = document.getElementById('specSelectedHeight');
    var availEl = document.getElementById('productAvailabilityBadge');

    var sizeBox = document.getElementById('sizeSelectorBox');
    var sizeSelect = document.getElementById('selectLengthBreadth');
    var heightSelect = document.getElementById('selectHeight');
    var summaryPill = document.getElementById('selectedSizeSummary');
    var validationMsg = document.getElementById('variantValidationMsg');
    var customWrap = document.getElementById('customDimensionWrap');
    var customInput = document.getElementById('customDimensionInput');

    var qtyInput = document.getElementById('productQtyInput');
    var qtyDec = document.getElementById('qtyDecreaseBtn');
    var qtyInc = document.getElementById('qtyIncreaseBtn');

    var addToCartBtn = document.getElementById('addToCartBtn');
    var buyNowBtn = document.getElementById('buyNowBtn');
    var enquireBtn = document.getElementById('enquireNowBtn');

    // 1. Show only the 1st (main) product image as a selected thumbnail
    if (thumbsWrap && mainImg) {
      var primaryImg = (Array.isArray(product.gallery) && product.gallery[0]) || product.image || mainImg.getAttribute('src');
      thumbsWrap.style.display = '';
      thumbsWrap.innerHTML =
        '<button type="button" class="pdetail-thumb-btn active" data-thumb-src="' + escapeHtml(primaryImg) + '" aria-label="Selected product image" aria-pressed="true">' +
          '<img src="' + escapeHtml(primaryImg) + '" alt="' + escapeHtml(product.name) + '" class="pdetail-thumb active">' +
        '</button>';
    }

    // 2. Setup size & height dropdowns if applicable
    if (product.requiresSizeSelection && sizeSelect) {
      var sizePlaceholder = product.pairedDropdowns ? 'Select Size' : (product.singleDropdown ? 'Select Size' : 'Select Length * Breath');
      var sizeSuffix = (product.pairedDropdowns || product.singleDropdown) ? '' : ' inches';
      sizeSelect.innerHTML = '<option value="">' + sizePlaceholder + '</option>' +
        product.sizes.map(function (sz) {
          return '<option value="' + escapeHtml(sz) + '">' + escapeHtml(sz) + (sz === 'Custom Size' ? '' : sizeSuffix) + '</option>';
        }).join('');

      if (heightSelect) {
        if (product.singleDropdown) {
          var hField = heightSelect.closest('.variant-field');
          if (hField) hField.hidden = true;
        } else {
          var heightPlaceholder = product.pairedDropdowns ? 'Select Height' : 'Select Height';
          heightSelect.innerHTML = '<option value="">' + heightPlaceholder + '</option>' +
            product.heights.map(function (ht) {
              return '<option value="' + escapeHtml(ht) + '">' + escapeHtml(ht) + '</option>';
            }).join('');
        }
      }
    } else if (sizeBox && !product.requiresSizeSelection) {
      sizeBox.hidden = true;
    }

    function getActiveSelection() {
      if (!product.requiresSizeSelection) {
        var stdVariant = global.INDOFRENCH_CATALOG.getVariant(product, null, null);
        return {
          size: stdVariant ? stdVariant.size : (product.defaultSize || 'Standard'),
          height: stdVariant ? stdVariant.height : (product.defaultHeight || 'Standard'),
          variant: stdVariant,
          isCustom: false
        };
      }
      var selectedSize = sizeSelect ? sizeSelect.value : '';
      var selectedHeight = product.singleDropdown ? 'Standard' : (heightSelect ? heightSelect.value : '');
      var isCustom = selectedSize === 'Custom Size';
      var customText = customInput ? customInput.value.trim() : '';
      var effectiveSize = isCustom && customText ? ('Custom (' + customText + ')') : selectedSize;
      var variant = (selectedSize && (product.singleDropdown || selectedHeight))
        ? global.INDOFRENCH_CATALOG.getVariant(product, effectiveSize, selectedHeight)
        : null;

      return {
        rawSize: selectedSize,
        size: effectiveSize,
        height: selectedHeight,
        customText: customText,
        isCustom: isCustom,
        variant: variant
      };
    }

    function clearValidation() {
      if (validationMsg) {
        validationMsg.textContent = '';
        validationMsg.classList.remove('visible');
      }
      if (sizeSelect) {
        sizeSelect.classList.remove('is-invalid');
        sizeSelect.removeAttribute('aria-invalid');
      }
      if (heightSelect) {
        heightSelect.classList.remove('is-invalid');
        heightSelect.removeAttribute('aria-invalid');
      }
      if (customInput) {
        customInput.classList.remove('is-invalid');
        customInput.removeAttribute('aria-invalid');
      }
    }

    function showValidation(msg, focusEl) {
      if (validationMsg) {
        validationMsg.textContent = msg;
        validationMsg.classList.add('visible');
      }
      if (focusEl) {
        focusEl.classList.add('is-invalid');
        focusEl.setAttribute('aria-invalid', 'true');
        focusEl.focus();
      }
    }

    function updateProductUI() {
      var sel = getActiveSelection();

      if (customWrap) {
        customWrap.hidden = !(product.requiresSizeSelection && sel.isCustom);
      }

      if (product.requiresSizeSelection && summaryPill) {
        if (product.singleDropdown) {
          if (sel.size) {
            summaryPill.textContent = 'Selected: ' + sel.size;
            summaryPill.classList.add('is-selected');
          } else {
            summaryPill.textContent = 'Select Size';
            summaryPill.classList.remove('is-selected');
          }
        } else if (sel.size && sel.height) {
          summaryPill.textContent = 'Selected: ' + sel.size + ' • ' + sel.height;
          summaryPill.classList.add('is-selected');
        } else if (sel.size) {
          summaryPill.textContent = 'Size: ' + sel.size + ' — Select Height';
          summaryPill.classList.remove('is-selected');
        } else if (sel.height) {
          summaryPill.textContent = 'Height: ' + sel.height + ' — Select Size';
          summaryPill.classList.remove('is-selected');
        } else {
          summaryPill.textContent = 'Select Size & Height';
          summaryPill.classList.remove('is-selected');
        }
      }

      var displayPrice = null;
      var displayCompare = null;
      var displaySku = product.id;
      var displayAvail = product.availability || 'In Stock';

      if (sel.variant) {
        displayPrice = sel.variant.price;
        displayCompare = sel.variant.compareAtPrice;
        displaySku = sel.variant.sku || product.id;
        displayAvail = sel.variant.availability || product.availability;
      } else {
        displayPrice = product.basePrice;
        displayCompare = product.compareAtPrice;
      }

      if (priceEl) {
        if (typeof displayPrice === 'number' && displayPrice > 0) {
          priceEl.textContent = (!sel.variant && product.requiresSizeSelection)
            ? 'From ' + formatMoney(displayPrice, false)
            : formatMoney(displayPrice, false);
        } else {
          priceEl.textContent = 'Custom Quote';
        }
      }

      if (compareEl) {
        if (typeof displayCompare === 'number' && typeof displayPrice === 'number' && displayCompare > displayPrice) {
          compareEl.textContent = formatMoney(displayCompare, false);
          compareEl.hidden = false;
          if (saveBadgeEl) {
            var pct = Math.round(((displayCompare - displayPrice) / displayCompare) * 100);
            saveBadgeEl.textContent = 'Save ' + pct + '%';
            saveBadgeEl.hidden = false;
          }
        } else {
          compareEl.hidden = true;
          if (saveBadgeEl) saveBadgeEl.hidden = true;
        }
      }

      if (gstEl) {
        gstEl.textContent = (typeof displayPrice === 'number' && displayPrice > 0)
          ? '(Inclusive of 18% GST)'
          : '(Based on dimensions & thickness)';
      }

      if (specCodeEl) specCodeEl.textContent = displaySku;
      if (specSizeEl) specSizeEl.textContent = sel.size || 'Select Length * Breath';
      if (specHeightEl) specHeightEl.textContent = sel.height || 'Select Height';
      if (availEl) {
        availEl.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> ' + escapeHtml(displayAvail);
      }

      // Keep Enquire Now link synced with selected variant
      if (enquireBtn) {
        var eqParams = new URLSearchParams();
        eqParams.set('productId', displaySku);
        eqParams.set('name', product.name);
        eqParams.set('category', product.category);
        if (sel.size) eqParams.set('size', sel.size);
        if (sel.height) eqParams.set('height', sel.height);
        eqParams.set('qty', String(getQty()));
        enquireBtn.href = 'contact-us.html?' + eqParams.toString();
      }
    }

    function getQty() {
      if (!qtyInput) return 1;
      var val = parseInt(qtyInput.value, 10);
      if (isNaN(val) || val < 1) return 1;
      return Math.min(99, val);
    }

    function setQty(val) {
      if (!qtyInput) return;
      var clamped = Math.max(1, Math.min(99, parseInt(val, 10) || 1));
      qtyInput.value = String(clamped);
      updateProductUI();
    }

    if (sizeSelect) {
      sizeSelect.addEventListener('change', function () {
        if (product.pairedDropdowns && heightSelect) {
          var idx = product.sizes.indexOf(sizeSelect.value);
          heightSelect.value = idx >= 0 && product.heights[idx] ? product.heights[idx] : '';
        }
        clearValidation();
        updateProductUI();
      });
    }
    if (heightSelect) {
      heightSelect.addEventListener('change', function () {
        if (product.pairedDropdowns && sizeSelect) {
          var idx = product.heights.indexOf(heightSelect.value);
          sizeSelect.value = idx >= 0 && product.sizes[idx] ? product.sizes[idx] : '';
        }
        clearValidation();
        updateProductUI();
      });
    }
    if (customInput) {
      customInput.addEventListener('input', function () {
        clearValidation();
        updateProductUI();
      });
    }

    if (qtyDec) {
      qtyDec.addEventListener('click', function () {
        setQty(getQty() - 1);
      });
    }
    if (qtyInc) {
      qtyInc.addEventListener('click', function () {
        setQty(getQty() + 1);
      });
    }
    if (qtyInput) {
      qtyInput.addEventListener('change', function () {
        setQty(qtyInput.value);
      });
    }

    function validateBeforeCartAction() {
      clearValidation();
      var sel = getActiveSelection();

      if (product.requiresSizeSelection) {
        if (product.singleDropdown) {
          if (!sel.rawSize) {
            showValidation('Please select a Size before continuing.', sizeSelect);
            return null;
          }
        } else {
          if (!sel.rawSize && !sel.height) {
            if (heightSelect) {
              heightSelect.classList.add('is-invalid');
              heightSelect.setAttribute('aria-invalid', 'true');
            }
            showValidation('Please select Size and Height before continuing.', sizeSelect);
            return null;
          }
          if (!sel.rawSize) {
            showValidation('Please select Size before continuing.', sizeSelect);
            return null;
          }
          if (!sel.height) {
            showValidation('Please select Height before continuing.', heightSelect);
            return null;
          }
          if (sel.isCustom && !sel.customText) {
            showValidation('Please enter your custom Length * Breath dimensions (e.g. 80 x 66).', customInput);
            return null;
          }
        }
      }

      var qty = getQty();
      var variant = sel.variant;
      var price = variant && typeof variant.price === 'number' ? variant.price : 0;
      var isCustomQuote = !price || price <= 0;
      var resolvedMydenUrl = (variant && variant.mydenUrl) || product.mydenUrl || 'https://myden.in/collections/indofrench';

      return {
        variantKey: buildVariantKey(product.slug || product.id, sel.size, sel.height),
        productId: variant && variant.sku ? variant.sku : product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        image: product.image,
        size: sel.size,
        height: sel.height,
        price: price,
        compareAtPrice: variant ? variant.compareAtPrice : product.compareAtPrice,
        isCustomQuote: isCustomQuote,
        quantity: qty,
        url: product.url,
        mydenUrl: resolvedMydenUrl
      };
    }

    function openMydenProductLink(targetUrl) {
      var dest = targetUrl || 'https://myden.in/collections/indofrench';
      var popup = global.open(dest, '_blank', 'noopener,noreferrer');
      if (!popup) {
        global.location.href = dest;
      }
    }

    if (addToCartBtn) {
      addToCartBtn.setAttribute('data-myden-url', product.mydenUrl || 'https://myden.in/collections/indofrench');
      addToCartBtn.addEventListener('click', function () {
        var payload = validateBeforeCartAction();
        if (!payload) return;
        addToCart(payload);
        showShopToast(payload.name + ' (' + payload.size + ', ' + payload.height + ') added to cart — opening Myden');
        openMydenProductLink(payload.mydenUrl);
      });
    }

    if (buyNowBtn) {
      buyNowBtn.setAttribute('data-myden-url', product.mydenUrl || 'https://myden.in/collections/indofrench');
      buyNowBtn.addEventListener('click', function () {
        var payload = validateBeforeCartAction();
        if (!payload) return;

        // Add only the currently selected variant to cart
        addToCart(payload);

        try {
          global.localStorage.setItem(BUY_NOW_STORAGE_KEY, JSON.stringify(payload));
        } catch (e) {
          // Ignore storage error
        }

        openMydenProductLink(payload.mydenUrl);
      });
    }

    updateProductUI();
    renderProductExtraSections(detailRoot, product);
  }

  function renderProductExtraSections(detailRoot, product) {
    if (!global.INDOFRENCH_CONTENT || !detailRoot || !product) return;
    var content = global.INDOFRENCH_CONTENT.products && global.INDOFRENCH_CONTENT.products[product.slug];
    var addInfo = global.INDOFRENCH_CONTENT.additionalInfo;
    if (!content) return;

    // 1. Sync full exact description from live indofrench.in
    var descEl = detailRoot.querySelector('.pdetail-desc');
    if (descEl && content.fullDescription) {
      descEl.textContent = content.fullDescription;
    }

    // 2. Render "Also available in MYDEN" + "Why Choose / Additional Info" Tabs below .pdetail-grid
    var container = detailRoot.parentElement;
    if (!container || container.querySelector('#pdetailExtraWrap')) return;

    var tabLabel = 'Why Choose this Mattress?';
    if (product.category === 'Pillows') tabLabel = 'Why Choose this Pillow?';
    else if (product.category === 'Cushions') tabLabel = 'Why Choose this Cushion?';
    else if (product.category === 'Mattress Toppers') tabLabel = 'Why Choose this Topper?';

    var whyHtml = (content.whyChoose || []).map(function (item) {
      return (
        '<div class="pdetail-why-row">' +
          '<div class="pdetail-why-img-box">' +
            '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.title) + '" loading="lazy">' +
          '</div>' +
          '<div class="pdetail-why-text">' +
            '<h3>' + escapeHtml(item.title) + '</h3>' +
            '<p>' + escapeHtml(item.text) + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var addHtml = (addInfo && addInfo.sections ? addInfo.sections : []).map(function (sec) {
      var bullets = (sec.bullets || []).map(function (b) {
        return '<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>' + escapeHtml(b) + '</span></li>';
      }).join('');
      return (
        '<div class="pdetail-add-card">' +
          '<h3>' + escapeHtml(sec.heading) + '</h3>' +
          '<p>' + escapeHtml(sec.intro) + '</p>' +
          '<ul class="pdetail-add-list">' + bullets + '</ul>' +
        '</div>'
      );
    }).join('');

    var extraWrap = document.createElement('div');
    extraWrap.id = 'pdetailExtraWrap';
    extraWrap.className = 'pdetail-extra-wrap';
    extraWrap.innerHTML =
      '<div class="pdetail-myden-banner">' +
        '<span class="pdetail-myden-label">Also available in</span>' +
        '<a href="' + escapeHtml(product.mydenUrl || 'https://myden.in/collections/indofrench') + '" target="_blank" rel="noopener noreferrer" class="pdetail-myden-link" aria-label="Buy on MYDEN">' +
          '<img src="assets/myden-removebg-preview.png" alt="MYDEN" class="pdetail-myden-img">' +
        '</a>' +
      '</div>' +
      '<div class="pdetail-tabs-section">' +
        '<div class="pdetail-tabs-bar" role="tablist" aria-label="Product Information Tabs">' +
          '<button type="button" class="pdetail-tab-btn active" role="tab" aria-selected="true" aria-controls="tabPanelWhy" id="tabBtnWhy">' + escapeHtml(tabLabel) + '</button>' +
          '<button type="button" class="pdetail-tab-btn" role="tab" aria-selected="false" aria-controls="tabPanelAdd" id="tabBtnAdd">Additional Info</button>' +
        '</div>' +
        '<div class="pdetail-tab-panel active" role="tabpanel" id="tabPanelWhy" aria-labelledby="tabBtnWhy">' +
          whyHtml +
        '</div>' +
        '<div class="pdetail-tab-panel" role="tabpanel" id="tabPanelAdd" aria-labelledby="tabBtnAdd" hidden>' +
          addHtml +
        '</div>' +
      '</div>';

    container.appendChild(extraWrap);

    var tabBtns = extraWrap.querySelectorAll('.pdetail-tab-btn');
    var tabPanels = extraWrap.querySelectorAll('.pdetail-tab-panel');
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('aria-controls');
        tabBtns.forEach(function (b) {
          var isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
        tabPanels.forEach(function (panel) {
          var show = panel.id === targetId;
          panel.classList.toggle('active', show);
          panel.hidden = !show;
        });
      });
    });
  }

  /* ================= CONTACT / ORDER ENQUIRY PAGE INTEGRATION ================= */
  function initContactOrderSummary() {
    var enquiryForm = document.getElementById('contactEnquiryForm');
    if (!enquiryForm || enquiryForm.dataset.orderSummaryInit === '1') return;
    enquiryForm.dataset.orderSummaryInit = '1';

    var params = new URLSearchParams(global.location.search);
    var isBuyNow = params.get('buyNow') === '1';
    var isCartCheckout = params.get('source') === 'cart';
    var hasProductParam = params.has('name') || params.has('productId');

    var itemsToShow = [];
    var modeTitle = '';

    if (isCartCheckout) {
      itemsToShow = readCart();
      modeTitle = 'Cart Order Summary';
    } else if (isBuyNow || hasProductParam) {
      var storedBuyNow = null;
      try {
        var rawBn = global.localStorage.getItem(BUY_NOW_STORAGE_KEY);
        if (rawBn) storedBuyNow = JSON.parse(rawBn);
      } catch (e) {
        storedBuyNow = null;
      }

      var rawPrice = params.get('price');
      var parsedPrice = rawPrice && rawPrice !== 'Custom Quote' ? parseFloat(rawPrice) : 0;
      var item = {
        productId: params.get('productId') || (storedBuyNow && storedBuyNow.productId) || '',
        name: params.get('name') || (storedBuyNow && storedBuyNow.name) || '',
        category: params.get('category') || (storedBuyNow && storedBuyNow.category) || '',
        size: params.get('size') || (storedBuyNow && storedBuyNow.size) || 'Standard',
        height: params.get('height') || (storedBuyNow && storedBuyNow.height) || 'Standard',
        price: !isNaN(parsedPrice) && parsedPrice > 0 ? parsedPrice : (storedBuyNow && storedBuyNow.price ? storedBuyNow.price : 0),
        isCustomQuote: rawPrice === 'Custom Quote' || (!parsedPrice && !(storedBuyNow && storedBuyNow.price)),
        quantity: Math.max(1, parseInt(params.get('qty'), 10) || (storedBuyNow && storedBuyNow.quantity) || 1),
        image: params.get('image') || (storedBuyNow && storedBuyNow.image) || '',
        url: params.get('url') || (storedBuyNow && storedBuyNow.url) || ''
      };

      if (item.name) {
        itemsToShow = [item];
        modeTitle = isBuyNow ? 'Selected Order Summary' : 'Product Enquiry Summary';
      }
    }

    if (itemsToShow.length === 0) return;

    // Pre-select product category in #chooseProduct dropdown
    var chooseSelect = document.getElementById('chooseProduct');
    if (chooseSelect) {
      var firstCat = (itemsToShow[0].category || '').toLowerCase();
      var targetVal = 'Natural Latex Mattress';
      if (firstCat.indexOf('pillow') !== -1) targetVal = 'Natural Latex Pillow';
      else if (firstCat.indexOf('cushion') !== -1) targetVal = 'Natural Latex Cushion';
      else if (firstCat.indexOf('topper') !== -1) targetVal = 'Natural Latex Mattress Topper';
      chooseSelect.value = targetVal;
    }

    // Build Order Summary box above the form
    var totalAmount = 0;
    var hasCustom = false;
    var listHtml = itemsToShow.map(function (it) {
      var qty = Math.max(1, parseInt(it.quantity, 10) || 1);
      var lineText = 'Custom Quote';
      if (!it.isCustomQuote && it.price > 0) {
        totalAmount += it.price * qty;
        lineText = formatMoney(it.price * qty, false);
      } else {
        hasCustom = true;
      }
      return (
        '<div class="order-summary-item">' +
          (it.image ? '<img src="' + escapeHtml(it.image) + '" alt="' + escapeHtml(it.name) + '" class="order-summary-thumb">' : '') +
          '<div class="order-summary-meta">' +
            '<strong>' + escapeHtml(it.name) + '</strong>' +
            '<span>Size: ' + escapeHtml(it.size) + ' &bull; Height: ' + escapeHtml(it.height) + ' &bull; Qty: ' + qty + '</span>' +
          '</div>' +
          '<div class="order-summary-price">' + escapeHtml(lineText) + '</div>' +
        '</div>'
      );
    }).join('');

    var totalText = totalAmount > 0 ? formatMoney(totalAmount, false) + (hasCustom ? ' + Quote' : '') : 'Custom Quote';
    var summaryCard = document.createElement('div');
    summaryCard.className = 'order-summary-card';
    summaryCard.id = 'orderSummaryCard';
    summaryCard.innerHTML =
      '<div class="order-summary-head">' +
        '<span><i class="fa-solid fa-bag-shopping" aria-hidden="true"></i> ' + escapeHtml(modeTitle) + '</span>' +
        '<strong>Total: ' + escapeHtml(totalText) + '</strong>' +
      '</div>' +
      '<div class="order-summary-list">' + listHtml + '</div>' +
      '<p class="order-summary-note">Complete your details below and our IndoFrench specialist will confirm your order &amp; delivery schedule.</p>';

    enquiryForm.parentNode.insertBefore(summaryCard, enquiryForm);

    // Inject hidden/readonly summary field for form context
    var hiddenSummary = document.createElement('input');
    hiddenSummary.type = 'hidden';
    hiddenSummary.id = 'orderVariantSummary';
    hiddenSummary.value = itemsToShow.map(function (it) {
      return it.name + ' (' + it.size + ', ' + it.height + ', Qty ' + it.quantity + ')';
    }).join('; ');
    enquiryForm.appendChild(hiddenSummary);
  }

  /* ================= INIT ================= */
  function initShop() {
    ensureCartDrawer();
    syncCartBadges();
    initProductDetailPage();
    renderCartPage();
    bindCartPageEvents();
    initContactOrderSummary();
  }

  global.addEventListener('storage', function (e) {
    if (e.key === CART_STORAGE_KEY) {
      syncCartBadges();
      renderCartDrawerBody();
      renderCartPage();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShop);
  } else {
    initShop();
  }

  global.INDOFRENCH_SHOP = {
    readCart: readCart,
    addToCart: addToCart,
    updateCartItemQty: updateCartItemQty,
    removeCartItem: removeCartItem,
    clearCart: clearCart,
    getCartTotals: getCartTotals,
    openCartDrawer: openCartDrawer,
    closeCartDrawer: closeCartDrawer
  };
})(window);
