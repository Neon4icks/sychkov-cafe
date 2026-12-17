(() => {
  const MENU = [
    {
      id: "caesar",
      cat: "salads",
      emoji: "🥗",
      tag: "Хит гостей",
      name: "Салат «Цезарь» с курицей",
      desc: "Хрустящий айсберг, нежное куриное филе, черри, пармезан, гренки и фирменный соус.",
      weight: "240 г",
      price: 390,
    },
    {
      id: "eggplant",
      cat: "salads",
      emoji: "🍆",
      tag: "Хит гостей",
      name: "Хрустящие баклажаны",
      desc: "Тёплые баклажаны в хрустящей корочке со спелыми томатами, творожным сыром и соусом свит-чили.",
      weight: "230 г",
      price: 370,
    },
    {
      id: "blini",
      cat: "salads",
      emoji: "🥞",
      tag: "Завтрак",
      name: "Блины с сёмгой",
      desc: "Тонкие домашние блинчики со слабосолёной сёмгой и нежным сливочным сыром.",
      weight: "210 г",
      price: 420,
    },
    {
      id: "pelmeni",
      cat: "hot",
      emoji: "🥟",
      tag: "Домашнее",
      name: "Пельмени домашние",
      desc: "Сочные пельмени со сметаной, сливочным маслом и свежей зеленью.",
      weight: "260 г",
      price: 340,
    },
    {
      id: "vareniki",
      cat: "hot",
      emoji: "🥟",
      tag: "Домашнее",
      name: "Вареники ручной лепки",
      desc: "На выбор: с картофелем и жареным луком или с творогом и сметаной.",
      weight: "250 г",
      price: 290,
    },
    {
      id: "borsch",
      cat: "hot",
      emoji: "🍲",
      tag: "Классика",
      name: "Наваристый борщ",
      desc: "Традиционный борщ с говядиной, подаётся со сметаной и чесночными пампушками.",
      weight: "320 г",
      price: 320,
    },
    {
      id: "burger",
      cat: "hot",
      emoji: "🍔",
      tag: "Сытно",
      name: "Фирменный бургер + фри",
      desc: "Сочная котлета, сыр чеддер, свежие овощи, фирменный соус и порция картофеля фри.",
      weight: "350 г",
      price: 460,
    },
    {
      id: "lunch",
      cat: "hot",
      emoji: "🍽",
      tag: "Выгодно",
      name: "Бизнес-ланч",
      desc: "Комплексный обед: салат, суп, горячее с гарниром и напиток. Подаётся в дневное время.",
      weight: "Комплекс",
      price: 380,
    },
    {
      id: "cheesecake",
      cat: "desserts",
      emoji: "🍰",
      tag: "Хит гостей",
      name: "Нежный чизкейк",
      desc: "Классический сливочный чизкейк на песочной основе с ягодным топпингом.",
      weight: "140 г",
      price: 280,
    },
    {
      id: "trifle",
      cat: "desserts",
      emoji: "🍨",
      tag: "Десерт",
      name: "Пирожное в стакане",
      desc: "Воздушный слоёный трайфл с бисквитом, нежным кремом и шоколадом/ягодами.",
      weight: "160 г",
      price: 260,
    },
    {
      id: "flatwhite",
      cat: "drinks",
      emoji: "☕",
      tag: "Кофе",
      name: "Флэт уайт",
      desc: "Двойной эспрессо с бархатистым взбитым молоком — насыщенный кофейный вкус.",
      weight: "220 мл",
      price: 210,
    },
    {
      id: "milkshake",
      cat: "drinks",
      emoji: "🥤",
      tag: "Освежает",
      name: "Молочный коктейль",
      desc: "Густой коктейль на пломбире — ванильный, клубничный или шоколадный.",
      weight: "300 мл",
      price: 230,
    },
  ];

  const LEGAL_DOCS = {
    privacy: `
      <h3>Политика конфиденциальности (152-ФЗ)</h3>
      <p>Настоящая Политика разработана в соответствии с Федеральным законом РФ от 27.07.2006 № 152-ФЗ «О персональных данных» и описывает порядок работы с данными на информационном сайте кафе «Сычков» (г. Ковылкино, ул. Большевистская, 25А).</p>

      <h4>1. Сбор персональных данных</h4>
      <p>Сайт носит информационный характер и <strong>не собирает, не хранит и не передаёт</strong> персональные данные пользователей (ФИО, номера телефонов, адреса электронной почты). Все обращения и бронирования осуществляются напрямую по телефону или в официальном сообществе ВКонтакте по инициативе пользователя.</p>

      <h4>2. Технические файлы cookie и сторонние сервисы</h4>
      <ul>
        <li>Сайт сохраняет в локальном хранилище браузера только факт закрытия уведомления о cookie.</li>
        <li>Для отображения схемы проезда используется встроенный виджет Яндекс Карт, который может обрабатывать технические данные (IP-адрес, cookie) в соответствии с политикой конфиденциальности ООО «ЯНДЕКС».</li>
      </ul>

      <h4>3. Контакты для обращений</h4>
      <p>По любым вопросам вы можете связаться с администрацией кафе по телефону <strong>+7 (937) 675-00-05</strong> или через официальное сообщество ВКонтакте.</p>
    `,
    terms: `
      <h3>Пользовательское соглашение и правовая информация</h3>

      <h4>1. Информационный характер (не публичная оферта)</h4>
      <p>Все материалы, описания блюд, граммовки и ориентировочные цены, размещённые на данном сайте, носят исключительно справочный и информационный характер и ни при каких условиях не являются публичной офертой, определяемой положениями ст. 435 и п. 2 ст. 437 Гражданского кодекса РФ. Актуальный перечень блюд и цены уточняйте непосредственно в кафе или по телефону.</p>

      <h4>2. Иллюстративный характер изображений</h4>
      <p>Изображения блюд и интерьера носят иллюстративный характер и могут отличаться от фактической подачи.</p>

      <h4>3. Контактные данные заведения</h4>
      <ul>
        <li><strong>Наименование:</strong> Кафе «Сычков»</li>
        <li><strong>Адрес:</strong> Республика Мордовия, г. Ковылкино, ул. Большевистская, 25А</li>
        <li><strong>Телефон:</strong> +7 (937) 675-00-05</li>
        <li><strong>Реквизиты (ИП / ООО, ИНН, ОГРНИП):</strong> заполняются правообладателем при публикации официальной версии сайта.</li>
      </ul>
    `,
  };

  const cart = new Map();
  let currentCat = "all";

  const menuGrid = document.getElementById("menu-grid");
  const menuTabs = document.getElementById("menu-tabs");
  const cartCount = document.getElementById("cart-count");
  const cartItemsEl = document.getElementById("cart-items");
  const cartTotalEl = document.getElementById("cart-total");
  const toastEl = document.getElementById("toast");
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");

  const cartModal = document.getElementById("cart-modal");
  const legalModal = document.getElementById("legal-modal");
  const legalContent = document.getElementById("legal-content");
  const cookieBanner = document.getElementById("cookie-banner");
  const cookieAccept = document.getElementById("cookie-accept");

  let toastTimer = null;
  function showToast(text) {
    toastEl.textContent = text;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
  }

  function renderMenu() {
    const items = currentCat === "all" ? MENU : MENU.filter((d) => d.cat === currentCat);
    menuGrid.innerHTML = items
      .map(
        (d) => `
      <article class="dish-card">
        <div>
          <div class="dish-top">
            <span class="dish-emoji">${d.emoji}</span>
            <span class="dish-tag">${d.tag}</span>
          </div>
          <h3>${d.name}</h3>
          <p class="dish-desc">${d.desc}</p>
        </div>
        <div class="dish-bottom">
          <div class="dish-price">
            ${d.price} ₽
            <span class="dish-weight">${d.weight}</span>
          </div>
          <button class="add-btn" data-add="${d.id}">+ В предзаказ</button>
        </div>
      </article>`
      )
      .join("");
  }

  function updateCartUI() {
    let count = 0;
    let total = 0;
    const rows = [];

    cart.forEach((qty, id) => {
      const dish = MENU.find((m) => m.id === id);
      if (!dish) return;
      count += qty;
      total += dish.price * qty;
      rows.push(`
        <div class="cart-item">
          <div>
            <strong>${dish.name}</strong>
            <span>${dish.price} ₽ × ${qty} = ${dish.price * qty} ₽</span>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" data-dec="${id}">−</button>
            <span>${qty}</span>
            <button class="qty-btn" data-inc="${id}">+</button>
          </div>
        </div>
      `);
    });

    cartCount.textContent = count;
    cartTotalEl.textContent = `${total.toLocaleString("ru-RU")} ₽`;
    cartItemsEl.innerHTML = rows.length
      ? rows.join("")
      : '<div class="cart-empty">Пока пусто. Добавьте блюда из меню выше 🍽</div>';
  }

  menuTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (!btn) return;
    currentCat = btn.dataset.cat;
    menuTabs.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === btn));
    renderMenu();
  });

  menuGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const id = btn.dataset.add;
    cart.set(id, (cart.get(id) || 0) + 1);
    updateCartUI();
    showToast("Добавлено в предзаказ");
  });

  cartItemsEl.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    if (inc) {
      const id = inc.dataset.inc;
      cart.set(id, (cart.get(id) || 0) + 1);
      updateCartUI();
    } else if (dec) {
      const id = dec.dataset.dec;
      const next = (cart.get(id) || 1) - 1;
      if (next <= 0) cart.delete(id);
      else cart.set(id, next);
      updateCartUI();
    }
  });

  document.getElementById("copy-cart").addEventListener("click", async () => {
    if (!cart.size) {
      showToast("Сначала добавьте блюда в предзаказ");
      return;
    }
    const lines = ["Здравствуйте! Хочу оформить предзаказ в кафе «Сычков»:"];
    let total = 0;
    cart.forEach((qty, id) => {
      const d = MENU.find((m) => m.id === id);
      if (d) {
        total += d.price * qty;
        lines.push(`• ${d.name} × ${qty} (${d.price * qty} ₽)`);
      }
    });
    lines.push(`Итого (ориентировочно): ${total} ₽`);
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("Список скопирован! Вставьте в ВК");
    } catch {
      showToast("Не удалось скопировать");
    }
  });

  // Modals
  function openModal(el) {
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
  }

  function closeModal(el) {
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
  }

  document.getElementById("cart-open").addEventListener("click", () => openModal(cartModal));

  document.querySelectorAll("[data-open-legal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const docKey = btn.dataset.openLegal;
      legalContent.innerHTML = LEGAL_DOCS[docKey] || "";
      openModal(legalModal);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const backdrop = btn.closest(".modal-backdrop");
      if (backdrop) closeModal(backdrop);
    });
  });

  [cartModal, legalModal].forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      [legalModal, cartModal].forEach(closeModal);
    }
  });

  // Cookie banner
  if (!localStorage.getItem("sychkov_cookie_ok")) {
    cookieBanner.classList.remove("hidden");
  }
  cookieAccept.addEventListener("click", () => {
    localStorage.setItem("sychkov_cookie_ok", "1");
    cookieBanner.classList.add("hidden");
  });

  // Mobile nav
  burger.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => nav.classList.remove("open"));
  });

  renderMenu();
  updateCartUI();
})();
