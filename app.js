const business = {
  name: 'Ремонт квартир та будинків Renovation',
  city: 'Київ',
  address: 'вул. Микільсько-Слобідська, 8, Київ, 03164',
  phone: '+380 68 525 50 29',
  tel: '+380685255029',
  introPhoto: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',
  photo: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
  projects: [
    {title:'Тепла вітальня',type:'КВАРТИРА · ВІТАЛЬНЯ',photo:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85'},
    {title:'Світла кухня',type:'КВАРТИРА · КУХНЯ',photo:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'},
    {title:'Спокійна спальня',type:'БУДИНОК · СПАЛЬНЯ',photo:'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85'},
    {title:'Ванна кімната',type:'КВАРТИРА · ВАННА',photo:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85'}
  ],
  services: [
    ['01', 'Оздоблення стін', 'Штукатурка, шпаклювання та фарбування — від рівної основи до чистого фінішу.', '01 / Поверхні'],
    ['02', 'Гіпсокартон', 'Монтаж конструкцій для зонування, ніш, стель і акуратної геометрії простору.', '02 / Геометрія'],
    ['03', 'Сантехнічні роботи', 'Монтаж та оновлення сантехніки під час ремонту ванної кімнати й кухні.', '03 / Інженерія'],
    ['04', 'Ремонт оселі', 'Послідовне виконання погоджених ремонтних робіт у квартирі чи будинку.', '04 / Простір']
  ]
};
const services = business.services.map(([n, title, text, tag]) => `
  <article class="service-card"><span class="service-no">${n}</span><span class="service-tag">${tag}</span><h3>${title}</h3><p>${text}</p><span class="service-arrow">↗</span><div class="service-art art-${n}"><span></span><span></span><span></span></div></article>`).join('');
const projects = business.projects.map((project, i) => `<article class="project-card project-${i+1}"><img src="${project.photo}" alt="${project.title} — демонстраційний приклад інтер'єру" loading="lazy"><div class="project-overlay"><span>${project.type}</span><h3>${project.title}</h3><small>ДЕМОНСТРАЦІЙНЕ ФОТО · ЗАМІНИТИ НА РОБОТУ КОМПАНІЇ</small></div></article>`).join('');

document.querySelector('#app').innerHTML = `
  <header class="topbar"><a class="wordmark" href="#top"><span class="mark">R<span>.</span></span><span>RENOVATION<small>РЕМОНТ КВАРТИР ТА БУДИНКІВ</small></span></a><nav><a href="#portfolio">Проєкти</a><a href="#services">Напрями</a><a href="#contact">Контакти</a></nav><a class="top-link" href="tel:${business.tel}">${business.phone} <b>↗</b></a></header>
  <main id="top">
    <section class="intro"><div class="intro-copy"><div class="eyebrow">РЕМОНТ І БУДІВНИЦТВО <span>·</span> КИЇВ</div><h1>Оновлюємо<br>простір.<br><em>Змінюємо відчуття.</em></h1><p>Ремонт квартир і будинків із увагою до кожного етапу — від підготовки основи до останньої деталі оздоблення.</p><a href="#portfolio" class="intro-button">ПЕРЕГЛЯНУТИ ПРОЄКТИ <b>↓</b></a><div class="intro-contact"><a href="tel:${business.tel}"><small>ТЕЛЕФОН</small><strong>${business.phone}</strong></a><div><small>АДРЕСА</small><strong>${business.address}</strong></div></div><span class="intro-company">${business.name}</span></div><div class="intro-photo"><img src="${business.introPhoto}" alt="Демонстраційне фото сучасного інтер’єру" loading="eager"><div class="intro-photo-shade"></div><span>ПРОСТІР ДЛЯ НОВОГО ПОЧАТКУ</span><b>RENOVATION <i>01 / KYIV</i></b><div class="photo-count">01 <span>—</span> 04</div></div></section>
    <section class="portfolio" id="portfolio"><div class="section-heading"><div><span class="eyebrow">02 / ГАЛЕРЕЯ ПРИКЛАДІВ</span><h2>Простір<br><i>у деталях.</i></h2></div><p>Демонстраційні фото для макета. Замініть зображення та підписи на реальні проєкти компанії у масиві <code>projects</code> у файлі app.js.</p></div><div class="project-grid">${projects}</div><div class="portfolio-foot"><span>ПРИКЛАДИ ДИЗАЙНУ ІНТЕР'ЄРІВ</span><span>ФОТО МОЖНА ЗАМІНИТИ У ФАЙЛІ app.js</span></div></section>
    <section class="services" id="services"><div class="services-head"><span class="eyebrow">03 / ЩО РОБИМО</span><h2>Основа. Форма.<br><i>Фініш.</i></h2><p>Основні напрямки ремонту й внутрішнього оздоблення.</p></div><div class="service-grid">${services}</div></section>
    <section class="contact" id="contact"><div class="contact-top"><span class="eyebrow">05 / ВАШ ПРОСТІР — НАСТУПНИЙ</span><span>RENOVATION / KYIV</span></div><h2>Є що<br><i>оновити?</i></h2><div class="contact-bottom"><p>Розкажіть про свій задум — обговоріть ремонт телефоном або завітайте до нас у Києві.</p><div class="contact-actions"><a href="tel:${business.tel}">ЗАТЕЛЕФОНУВАТИ <b>↗</b></a><a href="#top" class="back-link">НА ПОЧАТОК ↑</a></div></div><div class="contact-watermark">ЗМІНИ<br>ПОЧИНАЮТЬСЯ<br>З ПРОСТОРУ</div></section>
  </main><footer><a class="wordmark" href="#top"><span class="mark">R<span>.</span></span><span>RENOVATION<small>РЕМОНТ КВАРТИР ТА БУДИНКІВ</small></span></a><span>КИЇВ · УКРАЇНА</span><a href="tel:${business.tel}">${business.phone} ↗</a></footer><a class="mobile-map" href="tel:${business.tel}">Зателефонувати ${business.phone} <b>↗</b></a>`;
