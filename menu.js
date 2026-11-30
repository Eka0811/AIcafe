// All prices below are suggested INR prices and should be confirmed by the café.
const menus = {
  desserts: { title: "Desserts", kicker: "A little something sweet", icon: "✿", groups: [
    { title: "Cakes & pastries", items: [
      ["Classic Chocolate Fudge Cake", "Rich chocolate sponge layered with dark chocolate ganache.", 180],
      ["Blueberry Cheesecake", "Creamy baked cheesecake topped with tangy blueberry compote.", 220],
      ["Lotus Biscoff Cheesecake", "Smooth cream cheese filling over a spiced biscuit base with Biscoff spread.", 250],
      ["Matcha Strawberry Tart", "Crisp tart shell with vanilla sponge, airy mousse, strawberry, and matcha cream.", 250]
    ]},
    { title: "Warm & plated desserts", items: [
      ["Hot Brownie with Vanilla Ice Cream", "Warm fudge brownie paired with a scoop of cold vanilla ice cream.", 180],
      ["Choco Lava Cake", "Warm chocolate cake with a molten chocolate center.", 140],
      ["Classic Tiramisu", "Coffee-soaked savoiardi biscuits layered with mascarpone cream and cocoa.", 205]
    ]}
  ]},
  "ice-cream": { title: "Ice cream", kicker: "Scoop into the good stuff", icon: "❋", groups: [
    { title: "Scoops", items: [
      ["Chocolate", "Rich and creamy chocolate ice cream.", 60],
      ["Vanilla", "Classic smooth vanilla.", 50],
      ["Butterscotch", "Creamy butterscotch with a caramel crunch.", 60],
      ["Truffle", "Deep chocolate truffle flavour.", 80],
      ["Strawberry", "Sweet strawberry with a fruity finish.", 60],
      ["Pistachio", "Nutty pistachio ice cream.", 85],
      ["Butter pecan", "Buttery ice cream with toasted pecan.", 90],
      ["Almond praline", "Creamy almond with praline crunch.", 90],
      ["Macadamia nut", "Rich ice cream with buttery macadamia.", 100],
      ["Cookies & Cream", "Vanilla ice cream with chocolate cookie pieces.", 80]
    ]}
  ]},
  beverages: { title: "Beverages", kicker: "Something lovely to sip", icon: "♨", groups: [
    { title: "Hot beverages", items: [
      ["Espresso / Americano", "Rich single or double shot, served straight or topped with hot water.", 60],
      ["Cappuccino / Café Latte", "Steamed milk with rich foam or a smooth, creamy finish.", 100],
      ["Café Mocha", "Espresso blended with chocolate and steamed milk.", 125],
      ["Hot Chocolate", "Thick, velvety cocoa topped with steamed milk or whipped cream.", 115],
      ["Masala Chai / Adrak Chai", "Spiced or ginger-infused Indian milk tea.", 45],
      ["Honey Ginger Lemon Tea", "Soothing brew balancing warmth, ginger spice, citrus, and honey.", 70],
      ["Green Tea / Kashmiri Kahwa", "Light herbal or spiced green tea infusion.", 80]
    ]},
    { title: "Cold beverages", items: [
      ["Cold Brew (Black or With Milk)", "Smooth, low-acid coffee steeped cold for hours.", 115],
      ["Iced Latte / Iced Mocha", "Chilled espresso with cold milk, ice, and optional chocolate.", 125],
      ["Classic Cold Coffee", "Blended iced coffee with milk and sweetness for a frothy finish.", 110],
      ["Iced Tea (Peach or Lemon)", "Chilled tea served over ice with fruity or citrus notes.", 85],
      ["Virgin Mojito / Mint Lime Cooler", "Refreshing sparkling drink with fresh mint, lime, and ice.", 100],
      ["Frappe / Milkshakes", "Blended ice drinks or creamy shakes in chocolate, vanilla, or berry.", 135]
    ]},
    { title: "Juices & coolers", items: [
      ["Fresh Orange / Mosambi Juice", "Sweet and tangy freshly pressed citrus.", 100],
      ["Watermelon Mint Juice", "Crisp, hydrating melon juice with a cooling mint lift.", 90],
      ["Pineapple / Apple / Pomegranate Juice", "Fruity single-fruit juices served chilled.", 110],
      ["Fresh Lime Soda / Nimbu Pani", "Classic sweet, salted, or mixed lime refresher.", 60],
      ["Aam Panna / Kokum Sharbat", "Tangy, spiced seasonal coolers.", 80]
    ]}
  ]},
  "light-snacks": { title: "Light snacks", kicker: "A satisfying little bite", icon: "◒", groups: [
    { title: "Burgers & sides", items: [
      ["Burgers", "Ask us about today's veg and chicken burger options.", 140],
      ["Peri-peri French fries", "Crisp fries tossed with peri-peri seasoning.", 100],
      ["Potato wedges", "Golden seasoned potato wedges.", 100],
      ["Potato bites", "Bite-sized crisp potato snacks.", 90],
      ["Chilli potato / Honey chilli potato", "Crispy potato tossed in a spicy or sweet chilli glaze.", 125]
    ]},
    { title: "Sandwiches, paninis & wraps", items: [
      ["Grilled veg sandwich", "Grilled sandwich filled with vegetables.", 115],
      ["Grilled cheese sandwich", "Toasted sandwich with melted cheese.", 125],
      ["Paneer tikka sandwich", "Grilled sandwich with spiced paneer tikka.", 140],
      ["Paninis", "Pressed, toasted café-style sandwich.", 140],
      ["Garlic cheese toast", "Toasted bread with garlic and melted cheese.", 100],
      ["Wraps or rolls", "Ask us for today's filling options.", 135]
    ]},
    { title: "Indian & street-side favourites", items: [
      ["Samosas", "Crisp pastry with a savoury filling.", 20],
      ["Veg puffs", "Flaky pastry filled with vegetables.", 25],
      ["Egg puffs", "Flaky pastry with seasoned egg.", 35],
      ["Bread pakora", "Bread dipped in spiced batter and fried golden.", 50],
      ["Pakoras / fritters", "Crisp seasonal fritters.", 80],
      ["Spring rolls", "Crisp rolls with a savoury filling.", 100],
      ["Chaat", "Tangy, savoury Indian street-style snack.", 85]
    ]}
  ]},
  breakfast: { title: "Breakfast", kicker: "A brighter start to the day", icon: "☼", groups: [
    { title: "Eggs & toast", items: [
      ["Masala Omelette & Toast", "Fluffy spiced omelette with onions, tomatoes, green chilies, and cilantro; served with buttered toast and hash browns.", 165],
      ["Egg Bhurji with Pav", "Spiced scrambled eggs cooked with onions, tomatoes, and herbs; served with butter-toasted pav.", 140],
      ["Smashed Avocado Toast", "Toasted sourdough or multigrain bread topped with smashed avocado, poached or fried egg, chili flakes, and lemon.", 180]
    ]},
    { title: "Indian classics", items: [
      ["Stuffed Parathas", "Tawa or tandoori paratha (aloo, paneer, or mixed veg) brushed with ghee or butter; served with curd and pickle.", 125],
      ["Poha / Upma", "Light, seasoned flattened rice or semolina tempered with mustard seeds, curry leaves, peanuts, and fresh herbs.", 100]
    ]},
    { title: "Bowls & pancakes", items: [
      ["Breakfast bowls", "Ask us about today's bowl options.", 140],
      ["Pancakes", "Fluffy pancakes served café style.", 140]
    ]},
    { title: "Bakery favourites", items: [
      ["Croissants", "Buttery, flaky bakery favourite.", 85],
      ["Cinnamon rolls", "Soft roll with warming cinnamon.", 100],
      ["Baguette", "Fresh bakery baguette.", 60]
    ]}
  ]}
};

const category = new URLSearchParams(location.search).get("category");
const menu = menus[category];
const root = document.querySelector("#menuContent");
const CART_KEY = "oneandonly-cafe-cart";
const CART_VERSION_KEY = "oneandonly-cafe-cart-version";
const roundToFive = amount => Math.round(amount / 5) * 5;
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
const renderOrderBar = () => {
  const cart = readCart();
  const count = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = Object.values(cart).reduce((sum, item) => sum + item.quantity * item.price, 0);
  let bar = document.querySelector("#orderBar");
  if (!bar) {
    bar = document.createElement("aside");
    bar.id = "orderBar";
    bar.className = "order-bar";
    document.body.appendChild(bar);
  }
  bar.innerHTML = count ? `<span><strong>${count}</strong> ${count === 1 ? "item" : "items"} · ₹${subtotal.toFixed(2)} before GST</span><a class="button button-gold" href="order.html">Review order <span aria-hidden="true">→</span></a>` : "";
  bar.hidden = !count;
};
if (!menu) {
  root.innerHTML = `<div class="empty-menu"><p class="eyebrow">Choose a craving</p><h1>Let’s find<br><em>your favourite.</em></h1><a class="button button-gold" href="categories.html">Browse the menu <span aria-hidden="true">→</span></a></div>`;
} else {
  document.title = `${menu.title} — 1&Only Café`;
  root.innerHTML = `<div class="menu-title"><span class="menu-title-icon" aria-hidden="true">${menu.icon}</span><div><p class="eyebrow">${menu.kicker}</p><h1>${menu.title}</h1></div></div><div class="menu-groups">${menu.groups.map(group => `<section class="menu-group"><h2>${group.title}</h2><ul>${group.items.map(([item, description, price]) => `<li><div class="menu-item-copy"><span class="menu-item-name">${item}</span><span class="menu-item-description">${description}</span></div><span class="menu-dots" aria-hidden="true"></span><strong class="menu-price">₹${price}</strong><button class="add-item" type="button" data-item="${item}" data-price="${price}" aria-label="Add ${item} to order">Add</button></li>`).join("")}</ul></section>`).join("")}</div><aside class="order-panel"><div><p class="eyebrow">Found your pick?</p><h2>Ready when you are.</h2><p>Add items above, then review your order and choose dine-in or delivery.</p></div><a class="button button-dark" href="order.html">Call to order <span aria-hidden="true">↗</span></a></aside><p class="menu-disclaimer">Student-friendly draft prices in INR. Please confirm the café's final prices and availability before publishing.</p>`;
  root.querySelectorAll(".add-item").forEach(button => button.addEventListener("click", () => {
    const cart = readCart();
    const key = button.dataset.item;
    if (cart[key]) cart[key].quantity += 1;
    else cart[key] = { name: key, price: Number(button.dataset.price), quantity: 1 };
    writeCart(cart);
    button.textContent = "Added ✓";
    window.setTimeout(() => { button.textContent = "Add"; }, 900);
    renderOrderBar();
  }));
  renderOrderBar();
}
