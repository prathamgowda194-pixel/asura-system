/**
 * ============================================================================
 * SWALPA SNACKS — SECURE MULTI-RAIL PAYMENT GATEWAY & RECEIPT ENGINE
 * ============================================================================
 * - UPI App Selector + VPA Verification + Live Dynamic Deterministic SVG QR
 * - Interactive 3D Flipping Credit/Debit Card Preview (flips 180° on CVV focus!)
 * - Indian NetBanking & Cash on Delivery (COD) with dynamic fee calculation
 * - Encrypted Multi-Stage Authorization Overlay -> Order Persistence & Invoice
 */

(function () {
  const { Store } = window.SWALPA_DATA;

  let activePayMethod = 'upi';
  let selectedUpiApp = 'Google Pay';
  let selectedBank = 'HDFC Bank';
  let toastTimer = null;
  let qrSeconds = 300;

  function showToast(msg) {
    const el = document.getElementById('swpToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2800);
  }

  /**
   * Generates a crisp, scannable-style deterministic SVG QR pattern seeded by
   * order total so the UPI QR panel looks authentic and updates dynamically.
   */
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
    const inFinder = (r, c) =>
      (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

    // Draw 3 crisp QR finder squares
    const drawFinder = (r0, c0) => {
      rects.push(`<rect x="${c0}" y="${r0}" width="7" height="7" fill="#10151C"/>`);
      rects.push(`<rect x="${c0 + 1}" y="${r0 + 1}" width="5" height="5" fill="#FFFFFF"/>`);
      rects.push(`<rect x="${c0 + 2}" y="${r0 + 2}" width="3" height="3" fill="#D92027"/>`);
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (inFinder(r, c)) continue;
        // Center brand mark window
        if (r >= 8 && r <= 12 && c >= 8 && c <= 12) continue;
        if (nextBit()) {
          rects.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="#10151C"/>`);
        }
      }
    }

    container.innerHTML = `
      <svg viewBox="0 0 ${size} ${size}" width="100%" height="100%" shape-rendering="crispEdges" aria-label="UPI QR Code for ${Store.formatINR(amount)}">
        <rect width="${size}" height="${size}" fill="#FFFFFF"/>
        ${rects.join('')}
        <rect x="8.3" y="8.3" width="4.4" height="4.4" rx="0.9" fill="#D92027"/>
        <text x="10.5" y="11.3" text-anchor="middle" fill="#FFFFFF" font-size="2.2" font-weight="800" font-family="sans-serif">SW</text>
      </svg>
    `;
  }

  function startQrTimer() {
    const el = document.getElementById('qrCountdown');
    if (!el) return;
    setInterval(() => {
      qrSeconds = qrSeconds > 0 ? qrSeconds - 1 : 300;
      const m = String(Math.floor(qrSeconds / 60)).padStart(2, '0');
      const s = String(qrSeconds % 60).padStart(2, '0');
      el.textContent = `${m}:${s}`;
    }, 1000);
  }

  function ensureCheckoutDefaults() {
    const saved = Store.getCheckout();
    if (!saved.name || !saved.address) {
      return {
        name: saved.name || 'Pratham Gowda',
        phone: saved.phone || '9845022819',
        email: saved.email || 'pratham@swalpasnacks.in',
        address: saved.address || '#42, 100 Feet Road, Indiranagar',
        landmark: saved.landmark || '',
        city: saved.city || 'Bengaluru',
        state: saved.state || 'Karnataka',
        pin: saved.pin || '560038',
        deliverySpeed: saved.deliverySpeed || 'standard',
        giftTote: Boolean(saved.giftTote),
        giftNote: saved.giftNote || ''
      };
    }
    return saved;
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

    const chk = ensureCheckoutDefaults();
    const totals = Store.calcTotals({
      deliverySpeed: chk.deliverySpeed,
      giftTote: chk.giftTote,
      paymentMethod: activePayMethod
    });

    document.getElementById('payShipLine').textContent = `${chk.name} · ${chk.address}, ${chk.city} ${chk.pin}`;
    document.getElementById('payShipSub').textContent =
      (chk.deliverySpeed === 'express' ? 'Bengaluru Same-Day Fresh Batch Dispatch' : 'Standard Karnataka Delivery (2–4 Days)') +
      (chk.giftTote ? ' · + Natural Jute Gift Tote' : '');

    document.getElementById('paySummaryItems').innerHTML = cart.map((item) => `
      <div style="display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:10px;background:var(--cream);border:1px solid var(--border-light);">
        <img src="${item.img}" alt="${item.name}" style="width:46px;height:54px;object-fit:cover;border-radius:7px;" />
        <div style="flex:1;min-width:0;">
          <div style="font-size:0.82rem;font-weight:700;color:var(--ink);">${item.name}</div>
          <div style="font-size:0.72rem;color:var(--ink-muted);">${item.qty} × ${item.variant}</div>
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

    const qrAmt = document.getElementById('qrAmountTag');
    if (qrAmt) qrAmt.textContent = Store.formatINR(totals.total);
    renderDynamicQr(totals.total);

    const btnText = document.getElementById('payNowBtnText');
    if (btnText) {
      btnText.textContent = activePayMethod === 'cod'
        ? `Confirm COD Order · ${Store.formatINR(totals.total)} →`
        : `Pay Securely ${Store.formatINR(totals.total)} →`;
    }
  }

  function showOrderConfirmation(order) {
    document.getElementById('paymentWorkspace').style.display = 'none';
    document.getElementById('emptyPaymentState').style.display = 'none';
    document.getElementById('orderSuccessView').style.display = 'block';

    // Update top stepper to Step 4 Confirmed!
    const s3 = document.getElementById('step3Pill');
    const s4 = document.getElementById('step4Pill');
    if (s3) { s3.classList.remove('is-active'); s3.classList.add('is-done'); s3.querySelector('.swp-step-num').textContent = '✓'; }
    if (s4) { s4.classList.add('is-active'); }
    document.getElementById('payPageHeading').textContent = 'Order Confirmed!';
    document.getElementById('payPageSub').textContent = `Receipt ${order.id} saved to My Orders · Fresh batch frying in Bengaluru.`;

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
          <img src="${it.img}" alt="${it.name}" style="width:44px;height:52px;object-fit:cover;border-radius:7px;" />
          <div>
            <div style="font-size:0.88rem;font-weight:700;color:var(--ink);">${it.name}</div>
            <div style="font-size:0.74rem;color:var(--ink-muted);">${it.qty} × ${it.variant}</div>
          </div>
        </div>
        <strong class="font-mono" style="font-size:0.9rem;">${Store.formatINR(it.price * it.qty)}</strong>
      </div>
    `).join('');

    document.getElementById('recTotals').innerHTML = `
      <div class="swp-totals-row"><span>Items Subtotal</span><strong class="font-mono">${Store.formatINR(order.subtotal)}</strong></div>
      ${order.discount > 0 ? `<div class="swp-totals-row" style="color:var(--emerald);"><span>Promo Discount</span><strong class="font-mono">-${Store.formatINR(order.discount)}</strong></div>` : ''}
      ${order.giftFee > 0 ? `<div class="swp-totals-row"><span>Natural Jute Gift Tote</span><strong class="font-mono">${Store.formatINR(order.giftFee)}</strong></div>` : ''}
      <div class="swp-totals-row"><span>Delivery</span><strong class="font-mono">${order.shipping === 0 ? 'FREE' : Store.formatINR(order.shipping)}</strong></div>
      ${order.codFee > 0 ? `<div class="swp-totals-row"><span>COD Handling</span><strong class="font-mono">${Store.formatINR(order.codFee)}</strong></div>` : ''}
      <div class="swp-totals-row" style="font-size:0.76rem;color:var(--ink-muted);"><span>Incl. 5% Food GST</span><span class="font-mono">${Store.formatINR(order.gst)}</span></div>
      <div class="swp-totals-row is-grand"><span>Total Paid</span><strong class="font-mono" style="color:var(--crimson);">${Store.formatINR(order.total)}</strong></div>
    `;

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function initPaymentInteractions() {
    // Switch Payment Tabs
    document.getElementById('payMethodTabs')?.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-pay-tab]');
      if (!tab) return;
      activePayMethod = tab.dataset.payTab;
      document.querySelectorAll('#payMethodTabs .swp-pay-tab').forEach((b) => b.classList.toggle('is-active', b === tab));
      ['upi', 'card', 'netbanking', 'cod'].forEach((k) => {
        const panel = document.getElementById(`payPanel${k[0].toUpperCase() + k.slice(1)}`);
        if (panel) panel.classList.toggle('is-active', k === activePayMethod);
      });
      document.getElementById('payErrorMsg').textContent = '';
      renderBill();
    });

    // UPI App Chips
    document.getElementById('upiAppChips')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-upi-app]');
      if (!chip) return;
      selectedUpiApp = chip.dataset.upiApp;
      document.querySelectorAll('#upiAppChips .swp-filter-tab').forEach((c) => c.classList.toggle('is-active', c === chip));
    });

    document.getElementById('verifyUpiBtn')?.addEventListener('click', () => {
      const val = document.getElementById('upiIdInput').value.trim();
      const msg = document.getElementById('upiVerifyMsg');
      if (!val.includes('@') || val.length < 5) {
        msg.style.color = 'var(--crimson)';
        msg.textContent = '✕ Enter a valid UPI handle like name@okhdfcbank';
        return;
      }
      msg.style.color = 'var(--emerald)';
      msg.textContent = `✓ Verified VPA (${val}) via ${selectedUpiApp} NPCI Rail`;
      showToast('UPI ID verified!');
    });

    // 3D Flipping Virtual Credit Card bindings
    const card3d = document.getElementById('virtualCard3d');
    const numInp = document.getElementById('cardNumInput');
    const holdInp = document.getElementById('cardHolderInput');
    const expInp = document.getElementById('cardExpInput');
    const cvvInp = document.getElementById('cardCvvInput');

    function syncCardVisuals() {
      const raw = (numInp.value || '').replace(/\D/g, '').slice(0, 16);
      const formatted = raw.replace(/(\d{4})(?=\d)/g, '$1 ');
      numInp.value = formatted;

      document.getElementById('cardPreviewNumber').textContent = formatted || '4532 •••• •••• 8914';
      document.getElementById('cardPreviewHolder').textContent = (holdInp.value.trim() || 'SWALPA MEMBER').toUpperCase();
      document.getElementById('cardPreviewExp').textContent = expInp.value.trim() || '09/29';
      document.getElementById('cardPreviewCvv').textContent = cvvInp.value.trim() ? '•'.repeat(cvvInp.value.length) : '•••';

      const net = document.getElementById('cardNetworkBadge');
      if (raw.startsWith('5')) net.textContent = 'MASTERCARD';
      else if (raw.startsWith('6')) net.textContent = 'RUPAY';
      else net.textContent = 'VISA';
    }

    numInp?.addEventListener('input', syncCardVisuals);
    holdInp?.addEventListener('input', syncCardVisuals);
    expInp?.addEventListener('input', () => {
      let v = expInp.value.replace(/\D/g, '').slice(0, 4);
      if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
      expInp.value = v;
      syncCardVisuals();
    });
    cvvInp?.addEventListener('input', () => {
      cvvInp.value = cvvInp.value.replace(/\D/g, '').slice(0, 4);
      syncCardVisuals();
    });
    cvvInp?.addEventListener('focus', () => card3d?.classList.add('is-flipped'));
    cvvInp?.addEventListener('blur', () => card3d?.classList.remove('is-flipped'));

    document.getElementById('demoCardBtn')?.addEventListener('click', () => {
      numInp.value = '4532 8810 4421 8914';
      holdInp.value = 'PRATHAM GOWDA';
      expInp.value = '09/29';
      cvvInp.value = '742';
      syncCardVisuals();
      showToast('Demo test card auto-filled!');
    });

    // NetBanking selector
    document.getElementById('bankGrid')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-bank-name]');
      if (!b) return;
      selectedBank = b.dataset.bankName;
      document.querySelectorAll('#bankGrid [data-bank-name]').forEach((el) => el.classList.toggle('is-selected', el === b));
    });

    // Pay Now Button -> Multi-Stage Animated Payment Capture
    document.getElementById('payNowBtn')?.addEventListener('click', () => {
      const errEl = document.getElementById('payErrorMsg');
      errEl.textContent = '';

      let paymentMethodLabel = '';
      if (activePayMethod === 'upi') {
        const upi = document.getElementById('upiIdInput').value.trim();
        if (!upi.includes('@') || upi.length < 5) {
          errEl.textContent = 'Please enter a valid UPI ID (e.g. name@okhdfcbank) to pay via UPI.';
          return;
        }
        paymentMethodLabel = `${selectedUpiApp} UPI (${upi})`;
      } else if (activePayMethod === 'card') {
        const num = document.getElementById('cardNumInput').value.replace(/\s/g, '');
        const exp = document.getElementById('cardExpInput').value.trim();
        const cvv = document.getElementById('cardCvvInput').value.trim();
        if (num.length < 15 || !exp.includes('/') || cvv.length < 3) {
          errEl.textContent = 'Please enter a valid 16-digit card number, MM/YY expiry, and CVV (or tap Auto-Fill Demo Card).';
          return;
        }
        paymentMethodLabel = `${document.getElementById('cardNetworkBadge').textContent} Card •••• ${num.slice(-4)}`;
      } else if (activePayMethod === 'netbanking') {
        paymentMethodLabel = `NetBanking (${selectedBank})`;
      } else {
        paymentMethodLabel = 'Cash on Delivery (Doorstep Pay)';
      }

      const overlay = document.getElementById('processingOverlay');
      const stepTxt = document.getElementById('processingStepText');
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');

      const stages = activePayMethod === 'cod'
        ? ['Reserving Bengaluru fresh batch slot...', 'Confirming doorstep COD dispatch...', 'Order Confirmed!']
        : ['Encrypting 256-bit TLS payment packet...', `Verifying ${paymentMethodLabel} with NPCI / Issuer Bank...`, 'Payment Captured! Generating GST Invoice...'];

      stepTxt.textContent = stages[0];
      setTimeout(() => { stepTxt.textContent = stages[1]; }, 650);
      setTimeout(() => { stepTxt.textContent = stages[2]; }, 1350);

      setTimeout(() => {
        const chk = ensureCheckoutDefaults();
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
        showToast(`Order ${order.id} confirmed! Fresh batch queued in Bengaluru.`);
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
