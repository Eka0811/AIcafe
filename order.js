const CART_KEY = "oneandonly-cafe-cart";
const CART_VERSION_KEY = "oneandonly-cafe-cart-version";
const GST_RATE = 0.05;
const roundToFive = amount => Math.round(amount / 5) * 5;
const cartRoot = document.querySelector("#cartItems");
const form = document.querySelector("#customerForm");
const serviceRadios = [...document.querySelectorAll('input[name="service"]')];
const customerFields = document.querySelector("#customerFields");
const deliveryFields = document.querySelector("#deliveryFields");
const errorBox = document.querySelector("#formError");
const confirmButton = document.querySelector("#confirmOrder");
const money = amount => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount);
const readCart = () => {
  try {
    const cart = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
    const version = localStorage.getItem(CART_VERSION_KEY);
    if (version !== "4") {
      Object.values(cart).forEach(item => {
        if (version === "3") item.price = Math.max(20, item.price - 20);
        else if (version === "2") item.price = Math.max(20, roundToFive(item.price * 0.85) - 20);
        else item.price = Math.max(20, roundToFive(roundToFive(item.price * 0.95) * 0.85) - 20);
      });
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      localStorage.setItem(CART_VERSION_KEY, "4");
    }
    return cart;
  }
  catch { return {}; }
};
const writeCart = cart => { localStorage.setItem(CART_KEY, JSON.stringify(cart)); localStorage.setItem(CART_VERSION_KEY, "4"); };
const currentService = () => serviceRadios.find(radio => radio.checked)?.value || "";
const cartValues = () => Object.values(readCart()).filter(item => item.quantity > 0);
const subtotalOf = items => items.reduce((sum, item) => sum + item.price * item.quantity, 0);

function renderCart() {
  const items = cartValues();
  if (!items.length) {
    cartRoot.innerHTML = `<div class="empty-cart"><p>Your order is empty so far.</p><a class="button button-gold" href="categories.html">Browse the menu <span aria-hidden="true">→</span></a></div>`;
  } else {
    cartRoot.innerHTML = items.map(item => `<article class="cart-row"><div class="cart-copy"><strong>${item.name}</strong><small>${money(item.price)} each</small></div><div class="quantity-control" aria-label="Quantity for ${item.name}"><button type="button" data-action="decrease" data-item="${item.name}" aria-label="Remove one ${item.name}">−</button><span>${item.quantity}</span><button type="button" data-action="increase" data-item="${item.name}" aria-label="Add one ${item.name}">+</button></div><strong class="cart-line-total">${money(item.price * item.quantity)}</strong></article>`).join("");
    cartRoot.querySelectorAll("button[data-action]").forEach(button => button.addEventListener("click", () => {
      const cart = readCart();
      const item = cart[button.dataset.item];
      if (!item) return;
      item.quantity += button.dataset.action === "increase" ? 1 : -1;
      if (item.quantity <= 0) delete cart[button.dataset.item];
      writeCart(cart);
      renderCart();
    }));
  }
  const subtotal = subtotalOf(items);
  const gst = subtotal * GST_RATE;
  document.querySelector("#subtotal").textContent = money(subtotal);
  document.querySelector("#gst").textContent = money(gst);
  document.querySelector("#grandTotal").textContent = money(subtotal + gst);
  confirmButton.disabled = !items.length || !currentService();
}

function updateServiceFields() {
  const service = currentService();
  customerFields.hidden = !service;
  deliveryFields.hidden = service !== "delivery";
  const address = form.elements.address;
  const landmark = form.elements.landmark;
  address.required = service === "delivery";
  landmark.required = service === "delivery";
  errorBox.hidden = true;
  renderCart();
}

let celebrationAudio = null;
let celebrationSoundEnabled = true;

function prepareCelebrationAudio() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass && !celebrationAudio) celebrationAudio = new AudioContextClass();
    if (celebrationAudio?.state === "suspended") celebrationAudio.resume().catch(() => {});
  } catch { /* Audio is optional; the visual celebration still works. */ }
}

function playSoftCrackle() {
  if (!celebrationSoundEnabled || !celebrationAudio) return;
  const context = celebrationAudio;
  for (let index = 0; index < 3; index += 1) {
    const buffer = context.createBuffer(1, Math.floor(context.sampleRate * 0.09), context.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let sample = 0; sample < samples.length; sample += 1) samples[sample] = (Math.random() * 2 - 1) * Math.exp(-sample / (context.sampleRate * 0.012));
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const volume = context.createGain();
    source.buffer = buffer;
    filter.type = "highpass";
    filter.frequency.value = 900;
    volume.gain.value = 0.018;
    source.connect(filter);
    filter.connect(volume);
    volume.connect(context.destination);
    const startAt = context.currentTime + index * 0.16;
    source.start(startAt);
    source.stop(startAt + 0.09);
  }
}

function showSprinkles() {
  const layer = document.querySelector("#sprinkleLayer");
  const colors = ["#d7b84d", "#f07f62", "#94b98b", "#e8b9cc", "#fff1c2"];
  layer.innerHTML = Array.from({ length: 70 }, () => {
    const left = Math.random() * 100;
    const delay = Math.random() * 0.9;
    const spin = Math.round(Math.random() * 900 - 450);
    const drift = Math.round(Math.random() * 220 - 110);
    const color = colors[Math.floor(Math.random() * colors.length)];
    return `<i class="sprinkle" style="--left:${left}%;--delay:${delay}s;--spin:${spin}deg;--drift:${drift}px;--sprinkle-color:${color}"></i>`;
  }).join("");
  layer.hidden = false;
  window.setTimeout(() => { layer.hidden = true; layer.innerHTML = ""; }, 5500);
}

function startDeliverySimulation(prepMinutes, deliveryMinutes) {
  const stageText = document.querySelector("#deliveryStage");
  const progress = document.querySelector("#deliveryProgress");
  const steps = [...document.querySelectorAll(".delivery-step")];
  const eta = document.querySelector("#deliveryEta");
  const bikeMotion = document.querySelector("#bikeMotion");
  const start = Date.now();
  const totalMinutes = prepMinutes + deliveryMinutes;
  const duration = totalMinutes * 1000;
  let deliveryStarted = false;
  let finished = false;
  const update = () => {
    const elapsed = Math.min(duration, Date.now() - start);
    const elapsedSeconds = elapsed / 1000;
    progress.style.width = `${(elapsed / duration) * 100}%`;
    steps.forEach((step, index) => {
      const complete = index === 0 ? elapsedSeconds >= prepMinutes : index === 1 ? elapsedSeconds >= totalMinutes : elapsedSeconds >= totalMinutes;
      step.classList.toggle("is-complete", complete);
      step.classList.toggle("is-active", index === 0 ? elapsedSeconds < prepMinutes : index === 1 ? elapsedSeconds >= prepMinutes && elapsedSeconds < totalMinutes : elapsedSeconds >= totalMinutes);
    });
    if (elapsedSeconds < prepMinutes) {
      stageText.textContent = "Preparing your order";
      eta.textContent = `Estimated delivery in ${totalMinutes} minutes`;
    } else if (elapsedSeconds < totalMinutes) {
      stageText.textContent = "Your order is on the way";
      eta.textContent = `Delivery · ${deliveryMinutes} minutes`;
      if (!deliveryStarted) {
        deliveryStarted = true;
        try { bikeMotion?.beginElement(); } catch { /* The route remains visible if motion is unavailable. */ }
      }
    } else {
      stageText.textContent = "Delivered";
      eta.textContent = "Your order has arrived";
      if (!finished) {
        finished = true;
        window.clearInterval(timer);
        showSprinkles();
        playSoftCrackle();
        const popup = document.querySelector("#deliveryPopup");
        popup.hidden = false;
        popup.querySelector(".delivery-popup-close").focus();
      }
    }
  };
  update();
  const timer = window.setInterval(update, 200);
}

document.addEventListener("click", event => {
  if (event.target.closest("#toggleCelebrationSound")) {
    celebrationSoundEnabled = !celebrationSoundEnabled;
    const button = document.querySelector("#toggleCelebrationSound");
    button.setAttribute("aria-pressed", String(celebrationSoundEnabled));
    button.textContent = celebrationSoundEnabled ? "Sound on · mute" : "Sound off · unmute";
  }
  if (event.target.closest(".delivery-popup-close")) document.querySelector("#deliveryPopup").hidden = true;
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    const popup = document.querySelector("#deliveryPopup");
    if (popup && !popup.hidden) popup.hidden = true;
  }
});

serviceRadios.forEach(radio => radio.addEventListener("change", updateServiceFields));
form.addEventListener("input", () => {
  errorBox.hidden = true;
  renderCart();
});

confirmButton.addEventListener("click", () => {
  const items = cartValues();
  const service = currentService();
  if (!items.length) return;
  if (!service) {
    errorBox.textContent = "Choose eat in or delivery to continue.";
    errorBox.hidden = false;
    return;
  }
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subtotal = subtotalOf(items);
  const gst = subtotal * GST_RATE;
  const quantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const prepMinutes = service === "delivery" ? [10, 15, 20][Math.floor(Math.random() * 3)] : Math.ceil((15 + 4 * quantity) / 5) * 5;
  const deliveryMinutes = service === "delivery" ? [5, 10, 15][Math.floor(Math.random() * 3)] : 0;
  const name = String(data.get("name")).trim();
  const safeName = name.replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const serviceLabel = service === "dine-in" ? "Eat in" : "Delivery";
  const orderLines = items.map(item => `<li><span>${item.quantity} × ${item.name}</span><strong>${money(item.quantity * item.price)}</strong></li>`).join("");
  const timeBlock = service === "delivery"
    ? `<section class="delivery-tracker" aria-label="Delivery tracking preview"><div class="delivery-tracker-head"><div><p class="eyebrow">Delivery tracking</p><h2 id="deliveryEta">Estimated delivery in ${prepMinutes + deliveryMinutes} minutes</h2></div><button id="toggleCelebrationSound" class="sound-toggle" type="button" aria-pressed="true">Sound on · mute</button></div><p id="deliveryStage" class="tracker-stage" aria-live="polite">Preparing your order</p><div class="tracker-progress" aria-hidden="true"><span id="deliveryProgress"></span></div><div class="delivery-steps"><div class="delivery-step is-active"><span>01</span><b>Preparing</b><small>${prepMinutes} min</small></div><div class="delivery-step"><span>02</span><b>On the way</b><small>${deliveryMinutes} min</small></div><div class="delivery-step"><span>03</span><b>Delivered</b><small>${prepMinutes + deliveryMinutes} min</small></div></div><div class="route-map"><svg viewBox="0 0 520 230" role="img" aria-label="Illustrative map with a rider route from the café to the delivery destination"><rect width="520" height="230" rx="8" fill="#e8efe7"/><path class="map-road" d="M-20 46 L540 46 M-20 120 L540 120 M-20 194 L540 194 M82 -20 L82 250 M220 -20 L220 250 M368 -20 L368 250 M474 -20 L474 250"/><path class="map-road map-road-diagonal" d="M-20 214 L540 5 M-20 0 L540 222"/><path class="map-route" d="M58 178 C112 158 124 92 205 102 S312 173 440 64"/><circle cx="58" cy="178" r="9" class="map-cafe-pin"/><text x="22" y="208" class="map-label">1&Only Café</text><circle cx="440" cy="64" r="10" class="map-destination-pin"/><text x="392" y="39" class="map-label">Your address</text><g id="deliveryBike"><animateMotion id="bikeMotion" dur="${deliveryMinutes}s" begin="indefinite" fill="freeze" rotate="auto" path="M58 178 C112 158 124 92 205 102 S312 173 440 64"/><g transform="translate(-15 -14)" class="bike-icon"><circle cx="8" cy="26" r="6"/><circle cx="32" cy="26" r="6"/><path d="M8 26 L15 16 L23 26 L32 26 L25 12 L19 12"/><circle cx="21" cy="6" r="4"/><path d="M20 11 L15 19 L25 19 L29 25"/><path d="M15 19 L9 20"/></g></g></svg><span class="map-legend"><i></i> Route preview · not live GPS</span></div><p class="simulation-note">This is a visual tracking preview only. The website does not send the order to the café or receive live driver updates; call to place a real order.</p></section>`
    : `<div class="prep-time"><span class="clock-icon" aria-hidden="true">◷</span><div><small>Estimated preparation time</small><strong>About ${prepMinutes} minutes</strong></div></div>`;
  const deliveryPopup = service === "delivery"
    ? `<div id="deliveryPopup" class="delivery-popup-layer" hidden><section class="delivery-popup" role="dialog" aria-modal="true" aria-labelledby="deliveryPopupTitle" tabindex="-1"><button class="delivery-popup-close" type="button" aria-label="Close delivery message">×</button><div class="popup-check" aria-hidden="true">✓</div><p class="eyebrow">Delivered</p><h2 id="deliveryPopupTitle">Congratulations, ${safeName}!<br>Your order is delivered.</h2><p>Your order tracking preview is complete.</p><button class="button button-dark delivery-popup-close" type="button">Continue</button></section></div><div id="sprinkleLayer" class="sprinkle-layer" aria-hidden="true" hidden></div>`
    : "";
  document.querySelector("#checkoutLayout").hidden = true;
  const thankYou = document.querySelector("#thankYou");
  thankYou.innerHTML = `<div class="thank-you-icon" aria-hidden="true">✦</div><p class="eyebrow">Order preview complete</p><h1>Thank you, <em>${safeName}.</em></h1><p class="thank-you-lead">Your ${serviceLabel.toLowerCase()} order is ready to confirm.</p>${timeBlock}<div class="thank-you-summary"><h2>Order summary</h2><ul>${orderLines}</ul><div class="summary-line"><span>Subtotal</span><strong>${money(subtotal)}</strong></div><div class="summary-line"><span>GST (5%)</span><strong>${money(gst)}</strong></div><div class="summary-line summary-total"><span>Grand total</span><strong>${money(subtotal + gst)}</strong></div></div><p class="payment-note">This is a website preview: the café has not received this order and no payment was taken. Call to confirm your order and payment.</p><a class="button button-dark" href="tel:+918961408208">Call 8961408208 to confirm <span aria-hidden="true">↗</span></a><p class="thank-you-back"><a href="categories.html">Return to the menu</a></p>${deliveryPopup}`;
  thankYou.hidden = false;
  if (service === "delivery") {
    prepareCelebrationAudio();
    startDeliverySimulation(prepMinutes, deliveryMinutes);
  }
  localStorage.removeItem(CART_KEY);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

renderCart();
