/**
 * ============================================================================
 * SWALPA SNACKS — VERIFIED PAYMENT & PRINTABLE GST INVOICE ENGINE
 * ============================================================================
 */
(function () {
  const { Store } = window.SWALPA_DATA;

  let activePayMethod = 'upi';
  let selectedUpiApp = 'Google Pay';
  let selectedBank = 'HDFC Bank';
  let toastTimer = null;
  let qrSeconds = 300;

  const CHECK_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';

  function showToast(msg) {
    const el = document.getElementById('swToast');
    const txt = document.getElementById('swToastText');
    if (!el || !txt) return;
    txt.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
  }

  function renderDynamicQr(amount) {
    const container = document.getElementById('liveQrContainer');
    if (!container) return;
    const size = 21;
    let seed = (amount * 2654435761) >>> 0;
    const nextBit = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return (seed >>> 24) & 1;
    };

    const rects = [];
    const inFinder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);
    const drawFinder = (r0, c0) => {
      rects.push(`<rect x="${c0}" y="${r0}" width="7" height="7" fill="#101012"/>`);
      rects.push(`<rect x="${c0 + 1}" y="${r0 + 1}" width="5" height="5" fill="#FFFFFF"/>`);
      rects.push(`<rect x="${c0 + 2}" y="${r0 + 2}" width="3" height="3" fill="#C91622"/>`);
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (inFinder(r, c) || (r >= 8 && r <= 12 && c >= 8 && c <= 12)) continue;
        if (nextBit()) rects.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="#101012"/>`);
      }
    }

    container.innerHTML = `
      <svg viewBox="0 0 ${size} ${size}" width="100%" height="100%" shape-rendering="crispEdges" aria-label="UPI QR Code for ${Store.formatINR(amount)}">
        <rect width="${size}" height="${size}" fill="#FFFFFF"/>
        ${rects.join('')}
        <rect x="8.3" y="8.3" width="4.4" height="4.4" rx="0.8" fill="#C91622"/>
        <text x="10.5" y="11.3" text-anchor="middle" fill="#FFFFFF" font-size="2.2" font-weight="800" font-family="sans-serif">SW</text>
      </svg>
    `;
  }

  function startQrTimer() {
    const el = document.getElementById('qrCountdown');
    if (!el) return;
    setInterval(() => {
      qrSeconds = qrSeconds > 0 ? qrSeconds - 1 : 300;
      el.textContent = `${String(Math.floor(qrSeconds / 60)).padStart(2, '0')}:${String(qrSeconds % 60).padStart(2, '0')}`;
    }, 1000);
  }

  function getCheckoutData() {
    const saved = Store.getCheckout();
    return {
      name: saved.name || 'Pratham Gowda',
      phone: saved.phone || '9845022819',
      email: saved.email || 'pratham@swalpasnacks.in',
      address: saved.address || '#42, 100 Feet Road, Indiranagar',
      city: saved.city || 'Bengaluru',
      state: saved.state || 'Karnataka',
      pin: saved.pin || '560038',
      deliverySpeed: saved.deliverySpeed || 'standard',
      giftTote: Boolean(saved.giftTote)
    };
  }

  function renderBill() {
    const cart = Store.getCart();
    const emptyEl = document.getElementById('emptyPaymentState');
    const wsEl = document.getElementById('paymentWorkspace');

    if (!cart.length) {
      if (emptyEl) emptyEl.style.display = 'block';
      if (wsEl) wsEl.style.display = 'none';
      return;
    }

    if (emptyEl) emptyEl.style.display = 'none';
    if (wsEl) wsEl.style.display = 'grid';

    const chk = getCheckoutData();
    const totals = Store.calcTotals({
      deliverySpeed: chk.deliverySpeed,
      giftTote: chk.giftTote,
      paymentMethod: activePayMethod
    });

    document.getElementById('payShipLine').textContent = `${chk.name} · ${chk.address}, ${chk.city} ${chk.pin}`;
    document.getElementById('payShipSub').textContent =
      (chk.deliverySpeed === 'express' ? 'Bengaluru Same-Day Fresh Batch' : 'Standard Karnataka Delivery (2–4 Days)') +
      (chk.giftTote ? ' · Natural Jute Gift Tote' : '');

    document.getElementById('paySummaryItems').innerHTML = cart.map((item) => `
      <div style="display:flex;gap:10px;align-items:center;padding:9px;border-radius:11px;background:var(--cream-soft);border:1px solid var(--border);">
        <img src="${item.img}" alt="${item.name}" decoding="sync" style="width:44px;height:52px;object-fit:contain;flex-shrink:0;background:#FFFFFF;border-radius:7px;padding:2px;" />
        <div style="flex:1;min-width:0;">
          <div style="font-size:0.82rem;font-weight:800;color:var(--ink);">${item.name}</div>
          <div style="font-size:0.71rem;color:var(--ink-muted);">${item.qty} × ${item.variant}</div>
        </div>
        <strong class="font-mono" style="font-size:0.84rem;">${Store.formatINR(item.price * item.qty)}</strong>
      </div>
    `).join('');

    document.getElementById('pSub').textContent = Store.formatINR(totals.subtotal);
    document.getElementById('pDiscRow').style.display = totals.discount > 0 ? 'flex' : 'none';
    document.getElementById('pDisc').textContent = `-${Store.formatINR(totals.discount)}`;
    document.getElementById('pGiftRow').style.display = totals.giftFee > 0 ? 'flex' : 'none';
    document.getElementById('pShip').textContent = totals.shipping === 0 ? 'FREE' : Store.formatINR(totals.shipping);
    document.getElementById('pCodRow').style.display = totals.codFee > 0 ? 'flex' : 'none';
    document.getElementById('pGst').textContent = Store.formatINR(totals.gst);
    document.getElementById('pTotal').textContent = Store.formatINR(totals.total);

    document.getElementById('qrAmountTag').textContent = Store.formatINR(totals.total);
    renderDynamicQr(totals.total);

    document.getElementById('payNowBtnText').textContent = activePayMethod === 'cod'
      ? `Confirm COD Order · ${Store.formatINR(totals.total)}`
      : `Pay Securely ${Store.formatINR(totals.total)}`;
  }

  function showOrderConfirmation(order) {
    document.getElementById('paymentWorkspace').style.display = 'none';
    document.getElementById('emptyPaymentState').style.display = 'none';
    document.getElementById('orderSuccessView').style.display = 'block';

    const s3 = document.getElementById('step3Bc');
    if (s3) {
      s3.classList.remove('is-active');
      s3.classList.add('is-done');
      s3.querySelector('.sw-bc-dot').innerHTML = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    }

    document.getElementById('recOrderId').textContent = order.id;
    document.getElementById('recPayRef').textContent = order.payRef;
    document.getElementById('recCustomer').textContent = order.customer;
    document.getElementById('recAddress').textContent = `${order.address}, ${order.city}, ${order.state} ${order.pin}`;
    document.getElementById('recContact').textContent = `${order.phone} · ${order.email}`;
    document.getElementById('recPayment').textContent = order.paymentMethod;
    document.getElementById('recDelivery').textContent = order.deliveryType + (order.giftTote ? ' (+ Natural Jute Tote)' : '');
    document.getElementById('recDate').textContent = order.date;

    document.getElementById('recItems').innerHTML = order.items.map((it) => `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="${it.img}" alt="${it.name}" style="width:40px;height:48px;object-fit:contain;" />
          <div>
            <div style="font-size:0.86rem;font-weight:800;color:var(--ink);">${it.name}</div>
            <div style="font-size:0.73rem;color:var(--ink-muted);">${it.qty} × ${it.variant}</div>
          </div>
        </div>
        <strong class="font-mono" style="font-size:0.88rem;">${Store.formatINR(it.price * it.qty)}</strong>
      </div>
    `).join('');

    document.getElementById('recTotals').innerHTML = `
      <div class="sw-totals-row"><span>Subtotal</span><strong class="font-mono">${Store.formatINR(order.subtotal)}</strong></div>
      ${order.discount > 0 ? `<div class="sw-totals-row" style="color:var(--forest);"><span>Promo Discount</span><strong class="font-mono">-${Store.formatINR(order.discount)}</strong></div>` : ''}
      ${order.giftFee > 0 ? `<div class="sw-totals-row"><span>Natural Jute Tote</span><strong class="font-mono">${Store.formatINR(order.giftFee)}</strong></div>` : ''}
      <div class="sw-totals-row"><span>Delivery</span><strong class="font-mono">${order.shipping === 0 ? 'FREE' : Store.formatINR(order.shipping)}</strong></div>
      ${order.codFee > 0 ? `<div class="sw-totals-row"><span>COD Handling</span><strong class="font-mono">${Store.formatINR(order.codFee)}</strong></div>` : ''}
      <div class="sw-totals-row" style="font-size:0.75rem;color:var(--ink-muted);"><span>Incl. 5% Food GST</span><span class="font-mono">${Store.formatINR(order.gst)}</span></div>
      <div class="sw-totals-row is-grand"><span>Total Paid</span><strong class="font-mono" style="color:var(--crimson);">${Store.formatINR(order.total)}</strong></div>
    `;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function markStep(id, state) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-active', 'is-done');
    if (state) el.classList.add(state);
    if (state === 'is-done') {
      const svg = el.querySelector('svg');
      if (svg) svg.outerHTML = CHECK_SVG;
    }
  }

  function initPaymentInteractions() {
    document.getElementById('payMethodTabs')?.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-pay-tab]');
      if (!tab) return;
      activePayMethod = tab.dataset.payTab;
      document.querySelectorAll('#payMethodTabs .sw-pay-tab').forEach((b) => b.classList.toggle('is-active', b === tab));
      ['upi', 'card', 'netbanking', 'cod'].forEach((k) => {
        document.getElementById(`payPanel${k[0].toUpperCase() + k.slice(1)}`)?.classList.toggle('is-active', k === activePayMethod);
      });
      document.getElementById('payErrorMsg').textContent = '';
      renderBill();
    });

    document.getElementById('upiAppChips')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-upi-app]');
      if (!chip) return;
      selectedUpiApp = chip.dataset.upiApp;
      document.querySelectorAll('#upiAppChips .sw-filter-pill').forEach((c) => c.classList.toggle('is-active', c === chip));
    });

    document.getElementById('verifyUpiBtn')?.addEventListener('click', () => {
      const val = document.getElementById('upiIdInput').value.trim();
      const msg = document.getElementById('upiVerifyMsg');
      if (!val.includes('@') || val.length < 5) {
        msg.style.color = 'var(--crimson)';
        msg.textContent = 'Enter a valid UPI ID such as name@okhdfcbank';
        return;
      }
      msg.style.color = 'var(--forest)';
      msg.textContent = `Verified VPA (${val}) via ${selectedUpiApp}`;
      showToast('UPI handle verified');
    });

    const card3d = document.getElementById('virtualCard3d');
    const numInp = document.getElementById('cardNumInput');
    const holdInp = document.getElementById('cardHolderInput');
    const expInp = document.getElementById('cardExpInput');
    const cvvInp = document.getElementById('cardCvvInput');

    function syncCardVisuals() {
      const raw = (numInp.value || '').replace(/\D/g, '').slice(0, 16);
      numInp.value = raw.replace(/(\d{4})(?=\d)/g, '$1 ');
      document.getElementById('cardPreviewNumber').textContent = numInp.value || '4532 •••• •••• 8914';
      document.getElementById('cardPreviewHolder').textContent = (holdInp.value.trim() || 'SWALPA MEMBER').toUpperCase();
      document.getElementById('cardPreviewExp').textContent = expInp.value.trim() || '09/29';
      document.getElementById('cardPreviewCvv').textContent = cvvInp.value.trim() ? '•'.repeat(cvvInp.value.length) : '•••';
      const net = document.getElementById('cardNetworkBadge');
      net.textContent = raw.startsWith('5') ? 'MASTERCARD' : raw.startsWith('6') ? 'RUPAY' : 'VISA';
    }

    numInp?.addEventListener('input', syncCardVisuals);
    holdInp?.addEventListener('input', syncCardVisuals);
    expInp?.addEventListener('input', () => {
      let v = expInp.value.replace(/\D/g, '').slice(0, 4);
      if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
      expInp.value = v;
      syncCardVisuals();
    });
    cvvInp?.addEventListener('input', () => { cvvInp.value = cvvInp.value.replace(/\D/g, '').slice(0, 4); syncCardVisuals(); });
    cvvInp?.addEventListener('focus', () => card3d?.classList.add('is-flipped'));
    cvvInp?.addEventListener('blur', () => card3d?.classList.remove('is-flipped'));

    document.getElementById('demoCardBtn')?.addEventListener('click', () => {
      numInp.value = '4532 8810 4421 8914';
      holdInp.value = 'PRATHAM GOWDA';
      expInp.value = '09/29';
      cvvInp.value = '742';
      syncCardVisuals();
      showToast('Demo test card filled');
    });

    document.getElementById('bankGrid')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-bank-name]');
      if (!b) return;
      selectedBank = b.dataset.bankName;
      document.querySelectorAll('#bankGrid [data-bank-name]').forEach((el) => el.classList.toggle('is-selected', el === b));
    });

    document.getElementById('payNowBtn')?.addEventListener('click', () => {
      const errEl = document.getElementById('payErrorMsg');
      errEl.textContent = '';

      let paymentMethodLabel = '';
      if (activePayMethod === 'upi') {
        const upi = document.getElementById('upiIdInput').value.trim();
        if (!upi.includes('@') || upi.length < 5) {
          errEl.textContent = 'Enter a valid UPI ID (e.g. name@okhdfcbank).';
          return;
        }
        paymentMethodLabel = `${selectedUpiApp} UPI (${upi})`;
      } else if (activePayMethod === 'card') {
        const num = numInp.value.replace(/\s/g, '');
        if (num.length < 15 || !expInp.value.includes('/') || cvvInp.value.length < 3) {
          errEl.textContent = 'Complete card number, MM/YY expiry, and CVV — or click Fill demo test card.';
          return;
        }
        paymentMethodLabel = `${document.getElementById('cardNetworkBadge').textContent} Card •••• ${num.slice(-4)}`;
      } else if (activePayMethod === 'netbanking') {
        paymentMethodLabel = `NetBanking (${selectedBank})`;
      } else {
        paymentMethodLabel = 'Cash on Delivery';
      }

      const overlay = document.getElementById('processingOverlay');
      document.getElementById('vStep2Label').textContent = activePayMethod === 'cod'
        ? 'Confirming doorstep COD dispatch'
        : `Authorizing ${paymentMethodLabel}`;
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');

      setTimeout(() => { markStep('vStep1', 'is-done'); markStep('vStep2', 'is-active'); }, 550);
      setTimeout(() => { markStep('vStep2', 'is-done'); markStep('vStep3', 'is-active'); }, 1150);
      setTimeout(() => { markStep('vStep3', 'is-done'); }, 1650);

      setTimeout(() => {
        const chk = getCheckoutData();
        const cart = Store.getCart();
        const totals = Store.calcTotals({
          deliverySpeed: chk.deliverySpeed,
          giftTote: chk.giftTote,
          paymentMethod: activePayMethod
        });

        const order = {
          id: `SWP-2026-${Math.floor(1000 + Math.random() * 8999)}`,
          payRef: `PAY-${activePayMethod.toUpperCase()}-${Math.floor(100000 + Math.random() * 899999)}`,
          date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ' · ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          customer: chk.name,
          phone: chk.phone,
          email: chk.email,
          address: chk.address,
          city: chk.city,
          state: chk.state,
          pin: chk.pin,
          paymentMethod: paymentMethodLabel,
          deliveryType: chk.deliverySpeed === 'express' ? 'Bengaluru Same-Day Fresh Batch' : 'Standard Karnataka Delivery (2–4 Days)',
          giftTote: chk.giftTote,
          stage: 1,
          subtotal: totals.subtotal,
          discount: totals.discount,
          shipping: totals.shipping,
          giftFee: totals.giftFee,
          codFee: totals.codFee,
          gst: totals.gst,
          total: totals.total,
          items: cart.map((c) => ({ id: c.id, name: c.name, variant: c.variant, qty: c.qty, price: c.price, img: c.img }))
        };

        Store.saveOrder(order);
        Store.clearCart();
        overlay.classList.remove('is-open');
        overlay.setAttribute('aria-hidden', 'true');
        showOrderConfirmation(order);
        showToast(`Order ${order.id} confirmed`);
      }, 1900);
    });

    document.getElementById('printInvoiceBtn')?.addEventListener('click', () => window.print());
  }

  function boot() {
    renderBill();
    initPaymentInteractions();
    startQrTimer();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
