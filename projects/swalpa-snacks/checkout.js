/**
 * ============================================================================
 * SWALPA SNACKS — STREAMLINED CHECKOUT ENGINE (ZERO EMOJIS, 1-TAP PRESETS)
 * ============================================================================
 */
(function () {
  const { ASSET_BASE, Store } = window.SWALPA_DATA;
  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById('swpToast');
    const txt = document.getElementById('swpToastText');
    if (!el || !txt) return;
    txt.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
  }

  const PRESETS = {
    indiranagar: {
      name: 'Pratham Gowda',
      phone: '9845022819',
      email: 'pratham@swalpasnacks.in',
      address: '#42, 100 Feet Road, HAL 2nd Stage, Indiranagar',
      pin: '560038',
      city: 'Bengaluru',
      state: 'Karnataka',
      landmark: 'Near Indiranagar Metro Station'
    },
    koramangala: {
      name: 'Ananya Rao',
      phone: '9900144512',
      email: 'ananya.rao@bengaluru.in',
      address: '18, 80 Feet Road, 4th Block, Koramangala',
      pin: '560034',
      city: 'Bengaluru',
      state: 'Karnataka',
      landmark: 'Opposite Sony World Junction'
    }
  };

  const PIN_MAP = [
    { prefix: '560', city: 'Bengaluru', state: 'Karnataka', note: 'Bengaluru Metro · Same-Day Fresh Batch eligible' },
    { prefix: '570', city: 'Mysuru', state: 'Karnataka', note: 'Mysuru · 2-Day Fresh Delivery' },
    { prefix: '575', city: 'Mangaluru', state: 'Karnataka', note: 'Coastal Karnataka · 2–3 Day Delivery' },
    { prefix: '580', city: 'Hubballi-Dharwad', state: 'Karnataka', note: 'North Karnataka · 3-Day Delivery' },
    { prefix: '600', city: 'Chennai', state: 'Tamil Nadu', note: 'South India Express · 3-Day Delivery' },
    { prefix: '500', city: 'Hyderabad', state: 'Telangana', note: 'South India Express · 3-Day Delivery' }
  ];

  const getSelectedDelivery = () => document.querySelector('input[name="deliverySpeed"]:checked')?.value || 'standard';
  const isGiftSelected = () => Boolean(document.getElementById('chkGiftTote')?.checked);

  function fillPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    document.getElementById('chkName').value = p.name;
    document.getElementById('chkPhone').value = p.phone;
    document.getElementById('chkEmail').value = p.email;
    document.getElementById('chkAddress').value = p.address;
    document.getElementById('chkPin').value = p.pin;
    document.getElementById('chkCity').value = p.city;
    document.getElementById('chkState').value = p.state;
    document.getElementById('chkLandmark').value = p.landmark;
    document.getElementById('pinHint').textContent = 'Bengaluru Metro · Same-Day Fresh Batch eligible';
    document.querySelectorAll('#addressPresets .swp-preset-btn').forEach((b) => b.classList.toggle('is-selected', b.dataset.preset === key));
    showToast(`Address filled (${p.city} ${p.pin})`);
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

    const totals = Store.calcTotals({ deliverySpeed: getSelectedDelivery(), giftTote: isGiftSelected() });
    document.getElementById('sumItemCount').textContent = `${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'}`;

    const list = document.getElementById('chkSummaryItems');
    list.innerHTML = cart.map((item) => `
      <div style="display:flex;gap:11px;align-items:center;padding:9px 10px;border-radius:10px;background:var(--cream);border:1px solid var(--border);">
        <img src="${item.img}" alt="${item.name}" style="width:52px;height:62px;object-fit:cover;border-radius:7px;flex-shrink:0;" />
        <div style="flex:1;min-width:0;">
          <div style="font-size:0.84rem;font-weight:700;color:var(--ink);">${item.name}</div>
          <div style="font-size:0.72rem;color:var(--ink-muted);">${item.variant}</div>
          <div style="display:flex;align-items:center;gap:8px;margin-top:5px;">
            <button type="button" data-cdelta="-1" data-ckey="${item.key}" style="width:22px;height:22px;border-radius:5px;border:1px solid var(--border-strong);background:#fff;cursor:pointer;font-weight:700;color:var(--vermilion);">&minus;</button>
            <span class="font-mono" style="font-size:0.76rem;font-weight:700;">${item.qty}</span>
            <button type="button" data-cdelta="1" data-ckey="${item.key}" style="width:22px;height:22px;border-radius:5px;border:1px solid var(--border-strong);background:#fff;cursor:pointer;font-weight:700;color:var(--vermilion);">+</button>
          </div>
        </div>
        <strong class="font-mono" style="font-size:0.86rem;">${Store.formatINR(item.price * item.qty)}</strong>
      </div>
    `).join('');

    list.querySelectorAll('[data-cdelta]').forEach((b) => {
      b.addEventListener('click', () => { Store.updateQty(b.dataset.ckey, Number(b.dataset.cdelta)); renderSummary(); });
    });

    const upsellWrap = document.getElementById('chkUpsellWrap');
    const hasSticker = cart.some((c) => c.id === 'stickers');
    if (upsellWrap) {
      upsellWrap.innerHTML = hasSticker ? '' : `
        <div style="display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:10px;border:1px dashed var(--border-strong);background:var(--cream);">
          <img src="${ASSET_BASE}/products/stickers-1.jpg" alt="Bengaluru Sticker Sheet" style="width:42px;height:42px;border-radius:6px;object-fit:cover;" />
          <div style="flex:1;">
            <div style="font-size:0.77rem;font-weight:700;">Bengaluru Sticker Sheet</div>
            <div style="font-size:0.7rem;color:var(--ink-muted);">10 vinyl stickers · <strong class="font-mono" style="color:var(--vermilion);">₹39</strong></div>
          </div>
          <button type="button" id="chkAddStickerBtn" class="swp-btn swp-btn-dark" style="padding:6px 11px;font-size:0.72rem;">Add</button>
        </div>
      `;
      upsellWrap.querySelector('#chkAddStickerBtn')?.addEventListener('click', () => {
        Store.addItem('stickers', 0, 1);
        showToast('Bengaluru Sticker Sheet added');
        renderSummary();
      });
    }

    const stdFee = totals.subtotal - totals.discount >= 299 || totals.promoCode === 'FREESHIP' ? 0 : 29;
    const stdLabel = document.getElementById('stdShipPriceLabel');
    if (stdLabel) {
      stdLabel.textContent = stdFee === 0 ? 'FREE' : '₹29';
      stdLabel.style.color = stdFee === 0 ? 'var(--forest)' : 'var(--ink)';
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
      promoStatus.textContent = totals.promoCode ? `Promo ${totals.promoCode} applied (-${Store.formatINR(totals.discount)})` : '';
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
      document.getElementById('chkGiftTote').checked = true;
      document.getElementById('giftNoteWrap').style.display = 'flex';
    }
    syncHighlights();
  }

  function syncHighlights() {
    const speed = getSelectedDelivery();
    document.getElementById('delCardStandard')?.classList.toggle('is-selected', speed === 'standard');
    document.getElementById('delCardExpress')?.classList.toggle('is-selected', speed === 'express');
    document.getElementById('giftToteCard')?.classList.toggle('is-selected', isGiftSelected());
  }

  function initEvents() {
    document.getElementById('quickAddComboBtn')?.addEventListener('click', () => {
      Store.addItem('combo-all5', 0, 1);
      renderSummary();
      showToast('All 5 Snacks Combo added');
    });

    document.querySelectorAll('#addressPresets .swp-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => fillPreset(btn.dataset.preset));
    });

    document.getElementById('chkPin')?.addEventListener('input', (e) => {
      const digits = e.target.value.replace(/\D/g, '').slice(0, 6);
      e.target.value = digits;
      const hint = document.getElementById('pinHint');
      if (digits.length >= 3) {
        const match = PIN_MAP.find((m) => digits.startsWith(m.prefix));
        if (match) {
          document.getElementById('chkCity').value = match.city;
          document.getElementById('chkState').value = match.state;
          hint.textContent = match.note;
          return;
        }
      }
      hint.textContent = digits.length === 6 ? 'Serviceable across India (2–4 Days)' : '';
    });

    document.querySelectorAll('input[name="deliverySpeed"]').forEach((r) => {
      r.addEventListener('change', () => { syncHighlights(); renderSummary(); });
    });

    document.getElementById('chkGiftTote')?.addEventListener('change', () => {
      document.getElementById('giftNoteWrap').style.display = isGiftSelected() ? 'flex' : 'none';
      syncHighlights();
      renderSummary();
    });

    function applyPromo(code) {
      const res = Store.setPromo(code);
      showToast(res.message);
      renderSummary();
    }

    document.getElementById('chkPromoApplyBtn')?.addEventListener('click', () => {
      const inp = document.getElementById('chkPromoInput');
      applyPromo(inp?.value || '');
      if (inp) inp.value = '';
    });

    document.querySelectorAll('[data-quick-promo]').forEach((b) => {
      b.addEventListener('click', () => applyPromo(b.dataset.quickPromo));
    });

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
        err.textContent = 'Complete Name, 10-digit Phone, Email, Address, City, and 6-digit PIN — or tap a saved Bengaluru address above.';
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
