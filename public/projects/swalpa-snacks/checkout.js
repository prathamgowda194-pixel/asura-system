/**
 * ============================================================================
 * SWALPA SNACKS — DEDICATED CHECKOUT PAGE ENGINE
 * ============================================================================
 */
(function () {
  const { ASSET_BASE, Store } = window.SWALPA_DATA;
  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById('swpToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2800);
  }

  // Smart Karnataka & South India PIN lookup
  const PIN_MAP = [
    { prefix: '560', city: 'Bengaluru', state: 'Karnataka', note: 'Bengaluru Metro · Same-Day Fresh Batch Eligible!' },
    { prefix: '562', city: 'Bengaluru Rural', state: 'Karnataka', note: 'Bengaluru Region · 2-Day Delivery' },
    { prefix: '570', city: 'Mysuru', state: 'Karnataka', note: 'Mysuru Heritage Corridor · 2-Day Delivery' },
    { prefix: '575', city: 'Mangaluru', state: 'Karnataka', note: 'Coastal Karnataka · 2–3 Day Delivery' },
    { prefix: '576', city: 'Udupi', state: 'Karnataka', note: 'Coastal Karnataka · 2–3 Day Delivery' },
    { prefix: '580', city: 'Hubballi-Dharwad', state: 'Karnataka', note: 'North Karnataka · 3-Day Delivery' },
    { prefix: '590', city: 'Belagavi', state: 'Karnataka', note: 'Karnataka · 3–4 Day Delivery' },
    { prefix: '600', city: 'Chennai', state: 'Tamil Nadu', note: 'Express South India · 3-Day Delivery' },
    { prefix: '500', city: 'Hyderabad', state: 'Telangana', note: 'Express South India · 3-Day Delivery' },
    { prefix: '400', city: 'Mumbai', state: 'Maharashtra', note: 'Pan-India Air Fresh · 3–4 Day Delivery' }
  ];

  function getSelectedDelivery() {
    const checked = document.querySelector('input[name="deliverySpeed"]:checked');
    return checked ? checked.value : 'standard';
  }

  function isGiftSelected() {
    return Boolean(document.getElementById('chkGiftTote')?.checked);
  }

  function renderSummary() {
    const cart = Store.getCart();
    const emptyEl = document.getElementById('emptyCheckoutState');
    const formEl = document.getElementById('checkoutPageForm');

    if (!cart.length) {
      if (emptyEl) emptyEl.style.display = 'block';
      if (formEl) formEl.style.display = 'none';
      return;
    }

    if (emptyEl) emptyEl.style.display = 'none';
    if (formEl) formEl.style.display = 'grid';

    const deliverySpeed = getSelectedDelivery();
    const giftTote = isGiftSelected();
    const totals = Store.calcTotals({ deliverySpeed, giftTote });

    document.getElementById('sumItemCount').textContent = `${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'}`;

    const list = document.getElementById('chkSummaryItems');
    list.innerHTML = cart.map((item) => `
      <div style="display:flex;gap:12px;align-items:center;padding:10px;border-radius:12px;background:var(--cream);border:1px solid var(--border-light);">
        <img src="${item.img}" alt="${item.name}" style="width:56px;height:66px;object-fit:cover;border-radius:8px;flex-shrink:0;" />
        <div style="flex:1;min-width:0;">
          <div style="font-size:0.86rem;font-weight:700;color:var(--ink);">${item.name}</div>
          <div style="font-size:0.74rem;color:var(--ink-muted);">${item.variant}</div>
          <div style="display:flex;align-items:center;gap:8px;margin-top:6px;">
            <button type="button" data-cdelta="-1" data-ckey="${item.key}" style="width:22px;height:22px;border-radius:6px;border:1px solid var(--border-light);background:#fff;cursor:pointer;font-weight:700;color:var(--crimson);">&minus;</button>
            <span class="font-mono" style="font-size:0.78rem;font-weight:700;">${item.qty}</span>
            <button type="button" data-cdelta="1" data-ckey="${item.key}" style="width:22px;height:22px;border-radius:6px;border:1px solid var(--border-light);background:#fff;cursor:pointer;font-weight:700;color:var(--crimson);">+</button>
          </div>
        </div>
        <strong class="font-mono" style="font-size:0.88rem;">${Store.formatINR(item.price * item.qty)}</strong>
      </div>
    `).join('');

    list.querySelectorAll('[data-cdelta]').forEach((b) => {
      b.addEventListener('click', () => {
        Store.updateQty(b.dataset.ckey, Number(b.dataset.cdelta));
        renderSummary();
      });
    });

    // Impulse Sticker Upsell if not yet in cart
    const upsellWrap = document.getElementById('chkUpsellWrap');
    const hasSticker = cart.some((c) => c.id === 'stickers');
    if (upsellWrap) {
      upsellWrap.innerHTML = hasSticker ? '' : `
        <div style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;border:1.5px dashed rgba(217,32,39,0.28);background:#FFF8F5;">
          <img src="${ASSET_BASE}/products/stickers-1.jpg" alt="Bengaluru Sticker Sheet" style="width:44px;height:44px;border-radius:8px;object-fit:cover;" />
          <div style="flex:1;">
            <div style="font-size:0.78rem;font-weight:700;">Bengaluru Sticker Sheet</div>
            <div style="font-size:0.7rem;color:var(--ink-muted);">10 vinyl stickers · <strong class="font-mono" style="color:var(--crimson);">₹39</strong></div>
          </div>
          <button type="button" id="chkAddStickerBtn" class="swp-btn swp-btn-dark" style="padding:6px 12px;font-size:0.72rem;">+ Add</button>
        </div>
      `;
      upsellWrap.querySelector('#chkAddStickerBtn')?.addEventListener('click', () => {
        Store.addItem('stickers', 0, 1);
        showToast('Swalpa Bengaluru Sticker Sheet added!');
        renderSummary();
      });
    }

    const stdLabel = document.getElementById('stdShipPriceLabel');
    const stdFee = totals.subtotal - totals.discount >= 299 || totals.promoCode === 'FREESHIP' ? 0 : 29;
    if (stdLabel) {
      stdLabel.textContent = stdFee === 0 ? 'FREE' : '₹29';
      stdLabel.style.color = stdFee === 0 ? 'var(--emerald)' : 'var(--ink)';
    }

    document.getElementById('sumSub').textContent = Store.formatINR(totals.subtotal);
    document.getElementById('sumDiscRow').style.display = totals.discount > 0 ? 'flex' : 'none';
    document.getElementById('sumDisc').textContent = `-${Store.formatINR(totals.discount)}`;
    document.getElementById('sumGiftRow').style.display = totals.giftFee > 0 ? 'flex' : 'none';
    document.getElementById('sumShip').textContent = totals.shipping === 0 ? 'FREE' : Store.formatINR(totals.shipping);
    document.getElementById('sumGst').textContent = Store.formatINR(totals.gst);
    document.getElementById('sumTotal').textContent = Store.formatINR(totals.total);

    const promoStatus = document.getElementById('chkPromoStatus');
    if (promoStatus) {
      promoStatus.textContent = totals.promoCode
        ? `✓ Promo ${totals.promoCode} active (-${Store.formatINR(totals.discount)})`
        : 'Tip: Use SWALPA10 (10% OFF) or BENGALURU15 (15% OFF on ₹499+)';
      promoStatus.style.color = totals.promoCode ? 'var(--emerald)' : 'var(--ink-muted)';
    }
  }

  function hydrateSavedCheckout() {
    const saved = Store.getCheckout();
    const map = {
      chkName: saved.name,
      chkPhone: saved.phone,
      chkEmail: saved.email,
      chkAddress: saved.address,
      chkLandmark: saved.landmark,
      chkCity: saved.city || 'Bengaluru',
      chkState: saved.state || 'Karnataka',
      chkPin: saved.pin,
      chkGiftNote: saved.giftNote
    };
    Object.entries(map).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el && val) el.value = val;
    });

    if (saved.deliverySpeed === 'express') {
      const exp = document.querySelector('input[name="deliverySpeed"][value="express"]');
      if (exp) exp.checked = true;
    }
    if (saved.giftTote) {
      const gt = document.getElementById('chkGiftTote');
      if (gt) gt.checked = true;
      document.getElementById('giftNoteWrap').style.display = 'flex';
    }
    syncCardHighlights();
  }

  function syncCardHighlights() {
    const speed = getSelectedDelivery();
    document.getElementById('delCardStandard')?.classList.toggle('is-selected', speed === 'standard');
    document.getElementById('delCardExpress')?.classList.toggle('is-selected', speed === 'express');
    document.getElementById('giftToteCard')?.classList.toggle('is-selected', isGiftSelected());
  }

  function initEvents() {
    document.getElementById('quickAddComboBtn')?.addEventListener('click', () => {
      Store.addItem('combo-all5', 0, 1);
      renderSummary();
      showToast('Swalpa All 5 Snacks Combo added!');
    });

    document.getElementById('demoAddressBtn')?.addEventListener('click', () => {
      document.getElementById('chkName').value = 'Pratham Gowda';
      document.getElementById('chkPhone').value = '9845022819';
      document.getElementById('chkEmail').value = 'pratham@swalpasnacks.in';
      document.getElementById('chkAddress').value = '#42, 100 Feet Road, HAL 2nd Stage, Indiranagar';
      document.getElementById('chkPin').value = '560038';
      document.getElementById('chkCity').value = 'Bengaluru';
      document.getElementById('chkState').value = 'Karnataka';
      document.getElementById('chkLandmark').value = 'Near Indiranagar Metro Station';
      document.getElementById('pinHint').textContent = '✓ Bengaluru Metro · Same-Day Fresh Batch Eligible!';
      showToast('Sample Bengaluru address filled!');
    });

    // Smart PIN auto-fill
    document.getElementById('chkPin')?.addEventListener('input', (e) => {
      const digits = e.target.value.replace(/\D/g, '').slice(0, 6);
      e.target.value = digits;
      const hint = document.getElementById('pinHint');
      if (digits.length >= 3) {
        const match = PIN_MAP.find((m) => digits.startsWith(m.prefix));
        if (match) {
          document.getElementById('chkCity').value = match.city;
          document.getElementById('chkState').value = match.state;
          hint.textContent = `✓ ${match.note}`;
          return;
        }
      }
      hint.textContent = digits.length === 6 ? '✓ Serviceable across India (2–4 Days)' : '';
    });

    document.querySelectorAll('input[name="deliverySpeed"]').forEach((r) => {
      r.addEventListener('change', () => { syncCardHighlights(); renderSummary(); });
    });

    document.getElementById('chkGiftTote')?.addEventListener('change', () => {
      const checked = isGiftSelected();
      document.getElementById('giftNoteWrap').style.display = checked ? 'flex' : 'none';
      syncCardHighlights();
      renderSummary();
    });

    document.getElementById('chkPromoApplyBtn')?.addEventListener('click', () => {
      const inp = document.getElementById('chkPromoInput');
      const res = Store.setPromo(inp?.value || '');
      showToast(res.message);
      if (res.ok && inp) inp.value = '';
      renderSummary();
    });

    // Form submit -> Persist & Navigate to Payment Page
    document.getElementById('checkoutPageForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const err = document.getElementById('chkFormError');
      const data = {
        name: document.getElementById('chkName').value.trim(),
        phone: document.getElementById('chkPhone').value.trim(),
        email: document.getElementById('chkEmail').value.trim(),
        address: document.getElementById('chkAddress').value.trim(),
        landmark: document.getElementById('chkLandmark').value.trim(),
        city: document.getElementById('chkCity').value.trim(),
        state: document.getElementById('chkState').value,
        pin: document.getElementById('chkPin').value.trim(),
        deliverySpeed: getSelectedDelivery(),
        giftTote: isGiftSelected(),
        giftNote: document.getElementById('chkGiftNote').value.trim()
      };

      if (!data.name || data.phone.replace(/\D/g, '').length < 10 || !data.email.includes('@') || !data.address || !data.city || data.pin.length !== 6) {
        err.textContent = 'Please complete Name, 10-digit Phone, valid Email, Street Address, City, and 6-digit PIN code.';
        showToast('Please fill in all required delivery fields');
        return;
      }

      err.textContent = '';
      Store.saveCheckout(data);
      window.location.href = '/projects/swalpa-snacks/payment.html';
    });
  }

  function boot() {
    hydrateSavedCheckout();
    renderSummary();
    initEvents();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
