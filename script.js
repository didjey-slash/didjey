// script.js - основной скрипт для сайта

// Данные о сумках с вашими фотографиями
const products = [
    {
        id: 1,
        name: "Синий сапфир",
        price: 2500,
        description: "Глубокий синий цвет с переливами, напоминающий драгоценный сапфир. Идеально подходит для вечерних мероприятий.",
        colors: ["navy", "crystal"],
        icon: "fas fa-gem",
        features: ["Синие бусины", "Серебряные вставки", "Прочная конструкция", "Длинная цепочка"],
        images: ["images/siniy_sapfir.png"],  // ОБНОВЛЁННЫЙ ПУТЬ
        inStock: true,
        popular: true
    },
    {
        id: 2,
        name: "Сиреневый рассвет",
        price: 3800,
        description: "Нежные сиреневые и кристальные бусины создают эффект утреннего рассвета. Легкая и воздушная.",
        colors: ["crystal", "lilac"],
        icon: "fas fa-cloud-sun",
        features: ["Сиреневые бусины", "Кристальные элементы", "Легкий вес", "Съемная цепочка"],
        images: ["images/krisstal.png"],  // ОБНОВЛЁННЫЙ ПУТЬ
        inStock: true,
        popular: true
    },
    {
        id: 3,
        name: "Кристальная россыпь",
        price: 3600,
        description: "Ослепительная сумка с множеством прозрачных и серебристых бусин. Переливается на свету.",
        colors: ["crystal", "white"],
        icon: "fas fa-snowflake",
        features: ["Кристальные бусины", "Серебристые элементы", "Игра света", "Элегантная цепочка"],
        images: ["images/IMG-20251124-WA0021.png"],  // ОБНОВЛЁННЫЙ ПУТЬ
        inStock: true,
        popular: true
    },
    {
        id: 4,
        name: "Элегантная миниатюра",
        price: 1000,
        description: "Маленькая, но вместительная сумочка из белых и жемчужных бусин. Идеальна для вечера.",
        colors: ["white", "pearl"],
        icon: "fas fa-star",
        features: ["Белые бусины", "Жемчужные элементы", "Компактный размер", "Кожаная подкладка"],
        images: ["images/mini.png"],  // ОБНОВЛЁННЫЙ ПУТЬ
        inStock: true,
        popular: false
    },
    {
        id: 5,
        name: "Морская жемчужина",
        price: 3800,
        description: "Классическая белая сумка из качественных жемчужных бусин. Вечная классика.",
        colors: ["pearl", "white"],
        icon: "fas fa-water",
        features: ["Жемчужные бусины", "Серебряная фурнитура", "Прочное плетение", "Двойная цепочка"],
        images: ["public/images/mini.png"], // Используем mini.png как временное изображение
        inStock: false,
        popular: true
    },
    {
        id: 6,
        name: "Розовый туман",
        price: 4200,
        description: "Нежно-розовая сумка с перламутровыми переливами. Романтичный образ.",
        colors: ["pink", "pearl"],
        icon: "fas fa-heart",
        features: ["Розовые бусины", "Перламутровые элементы", "Романтичный дизайн", "Изящная цепочка"],
        images: ["public/images/krisstal.png"], // Используем krisstal.png как временное изображение
        inStock: false,
        popular: true
    }
];

// DOM элементы
let currentFilter = 'all';
let cart = [];

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация
    initProducts();
    initEventListeners();
    initScrollEffects();
    
    console.log('Сайт загружен!');
});

// Инициализация товаров
function initProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    const filteredProducts = currentFilter === 'all' 
        ? products 
        : products.filter(product => product.colors.includes(currentFilter));
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Создание карточки товара
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = product.id;
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.images[0]}" alt="${product.name}" class="product-photo">
            ${!product.inStock ? '<div class="out-of-stock">Нет в наличии</div>' : ''}
            ${product.popular ? '<div class="popular-badge">Популярное</div>' : ''}
            <div class="product-overlay">
                <button class="btn-view" onclick="showProductDetails(${product.id})">
                    <i class="fas fa-eye"></i> Быстрый просмотр
                </button>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description.substring(0, 80)}...</p>
            <div class="product-colors">
                ${product.colors.map(color => `
                    <span class="color-dot ${color}" title="${getColorName(color)}"></span>
                `).join('')}
            </div>
            <div class="product-footer">
                <div class="product-price">${product.price.toLocaleString()} ₽</div>
                <div class="product-buttons">
                    <button class="btn-small btn-buy" onclick="addToCart(${product.id})" ${!product.inStock ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i> ${product.inStock ? 'В корзину' : 'Нет в наличии'}
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Получение русского названия цвета
function getColorName(color) {
    const colorNames = {
        'white': 'Белый',
        'pearl': 'Жемчужный',
        'navy': 'Темно-синий',
        'crystal': 'Кристальный',
        'pink': 'Розовый',
        'lilac': 'Сиреневый',
        'gold': 'Золотой',
        'multicolor': 'Разноцветный'
    };
    return colorNames[color] || color;
}

// Показать детали товара
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="product-details">
            <div class="details-header">
                <h2>${product.name}</h2>
                <div class="details-price">${product.price.toLocaleString()} ₽</div>
            </div>
            
            <div class="details-content">
                <div class="details-images">
                    <div class="main-image">
                        <img src="${product.images[0]}" alt="${product.name}" id="mainImage">
                    </div>
                    <div class="image-thumbnails">
                        ${product.images.map((img, index) => `
                            <div class="thumbnail ${index === 0 ? 'active' : ''}" data-image="${img}">
                                <img src="${img}" alt="${product.name}">
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="details-info">
                    <div class="details-description">
                        <h3>Описание</h3>
                        <p>${product.description}</p>
                    </div>
                    
                    <div class="details-features">
                        <h3>Особенности</h3>
                        <ul>
                            ${product.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="details-colors">
                        <h3>Цвета</h3>
                        <div class="color-chips">
                            ${product.colors.map(color => `
                                <span class="color-chip ${color}">${getColorName(color)}</span>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="details-stock">
                        <span class="stock-status ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                            <i class="fas ${product.inStock ? 'fa-check-circle' : 'fa-times-circle'}"></i>
                            ${product.inStock ? 'В наличии' : 'Нет в наличии'}
                        </span>
                    </div>
                    
                    <div class="details-actions">
                        <button class="btn-primary" onclick="addToCart(${product.id})" ${!product.inStock ? 'disabled' : ''}>
                            <i class="fas fa-shopping-cart"></i> 
                            ${product.inStock ? 'Добавить в корзину' : 'Нет в наличии'}
                        </button>
                        <button class="chat-btn" onclick="openChatWithProduct(${product.id})">
                            <i class="fas fa-comments"></i> Спросить о сумке
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    
    // Добавляем обработчики для миниатюр
    const thumbnails = modalBody.querySelectorAll('.thumbnail');
    const mainImage = modalBody.querySelector('#mainImage');
    
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            // Убираем активный класс у всех миниатюр
            thumbnails.forEach(t => t.classList.remove('active'));
            // Добавляем активный класс текущей миниатюре
            this.classList.add('active');
            // Меняем основное изображение
            mainImage.src = this.dataset.image;
        });
    });
}

// Добавить в корзину
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.inStock) return;
    
    cart.push({
        ...product,
        quantity: 1,
        addedAt: new Date()
    });
    
    updateCartCount();
    showNotification(`"${product.name}" добавлена в корзину!`);
}

// Обновить счетчик корзины
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = cart.length;
        cartCount.style.display = cart.length > 0 ? 'flex' : 'none';
    }
}

// Открыть чат с вопросом о товаре
function openChatWithProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Открываем чат
    const chatWidget = document.getElementById('chatWidget');
    chatWidget.classList.add('active');
    
    // Фокусируемся на поле ввода
    const messageInput = document.getElementById('messageInput');
    messageInput.value = `Здравствуйте! Меня интересует сумка "${product.name}" за ${product.price} руб. Можете рассказать подробнее?`;
    messageInput.focus();
}

// Показать уведомление
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Анимация появления
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Удаление через 3 секунды
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Инициализация обработчиков событий
function initEventListeners() {
    // Фильтры товаров
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Убираем активный класс у всех кнопок
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            
            // Добавляем активный класс текущей кнопке
            this.classList.add('active');
            
            // Обновляем фильтр
            currentFilter = this.dataset.filter;
            
            // Перерисовываем товары
            initProducts();
        });
    });
    
    // Кнопка открытия чата
    const openChatBtn = document.getElementById('openChat');
    if (openChatBtn) {
        openChatBtn.addEventListener('click', function() {
            const chatWidget = document.getElementById('chatWidget');
            chatWidget.classList.add('active');
            
            // Фокусируемся на поле ввода
            const messageInput = document.getElementById('messageInput');
            messageInput.focus();
        });
    }
    
    // Кнопка закрытия чата
    const closeChatBtn = document.getElementById('closeChat');
    if (closeChatBtn) {
        closeChatBtn.addEventListener('click', function() {
            const chatWidget = document.getElementById('chatWidget');
            chatWidget.classList.remove('active');
        });
    }
    
    // Кнопка закрытия модального окна
    const modalCloseBtn = document.getElementById('modalClose');
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', function() {
            const modal = document.getElementById('productModal');
            modal.classList.remove('active');
        });
    }
    
    // Закрытие модального окна при клике на фон
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    }
    
    // Быстрые вопросы в чате
    document.querySelectorAll('.quick-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const question = this.dataset.question;
            const messageInput = document.getElementById('messageInput');
            messageInput.value = question;
            messageInput.focus();
        });
    });
    
    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Обновляем активную ссылку в навигации
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
}

// Эффекты при скролле
function initScrollEffects() {
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Стили для уведомлений (добавляем динамически)
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 100px;
        right: 30px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 20px 25px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 1003;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 350px;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification i {
        font-size: 1.5rem;
    }
    
    .notification span {
        font-weight: 500;
    }
    
    /* Стили для карточек товаров с фото */
    .product-image {
        position: relative;
        height: 250px;
        overflow: hidden;
        border-radius: 10px 10px 0 0;
    }
    
    .product-photo {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
    }
    
    .product-card:hover .product-photo {
        transform: scale(1.05);
    }
    
    .product-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    .product-card:hover .product-overlay {
        opacity: 1;
    }
    
    .btn-view {
        background: white;
        color: #2c3e50;
        border: none;
        padding: 12px 25px;
        border-radius: 25px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.3s ease;
    }
    
    .btn-view:hover {
        background: #f8f9fa;
    }
    
    .out-of-stock {
        position: absolute;
        top: 15px;
        right: 15px;
        background: rgba(255, 0, 0, 0.9);
        color: white;
        padding: 5px 15px;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: 500;
        z-index: 2;
    }
    
    .popular-badge {
        position: absolute;
        top: 15px;
        left: 15px;
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        color: white;
        padding: 5px 15px;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: 500;
        z-index: 2;
    }
    
    .product-colors {
        display: flex;
        gap: 8px;
        margin: 10px 0;
    }
    
    .color-dot {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        border: 2px solid #fff;
        box-shadow: 0 2px 5px rgba(0,0,0,0.2);
    }
    
    .color-dot.white { background: #fff; border-color: #ddd; }
    .color-dot.pearl { background: linear-gradient(45deg, #f3e5f5, #e1bee7); }
    .color-dot.navy { background: #0a2463; }
    .color-dot.crystal { background: linear-gradient(45deg, #e3f2fd, #bbdefb); }
    .color-dot.pink { background: #f8bbd9; }
    .color-dot.lilac { background: #d1c4e9; }
    
    .color-chip {
        display: inline-block;
        padding: 5px 15px;
        border-radius: 20px;
        font-size: 0.9rem;
        margin-right: 10px;
        margin-bottom: 10px;
        color: white;
        font-weight: 500;
    }
    
    .color-chip.white { background: #f5f5f5; color: #333; }
    .color-chip.pearl { background: linear-gradient(45deg, #f3e5f5, #e1bee7); }
    .color-chip.navy { background: #0a2463; }
    .color-chip.crystal { background: linear-gradient(45deg, #e3f2fd, #bbdefb); color: #333; }
    .color-chip.pink { background: #f8bbd9; }
    .color-chip.lilac { background: #d1c4e9; color: #333; }
    
    /* Стили для деталей товара */
    .details-images {
        margin-bottom: 30px;
    }
    
    .main-image {
        width: 100%;
        height: 400px;
        overflow: hidden;
        border-radius: 10px;
        margin-bottom: 15px;
    }
    
    .main-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    
    .image-thumbnails {
        display: flex;
        gap: 10px;
    }
    
    .thumbnail {
        width: 80px;
        height: 80px;
        border-radius: 8px;
        overflow: hidden;
        cursor: pointer;
        border: 2px solid transparent;
        transition: border-color 0.3s ease;
    }
    
    .thumbnail.active {
        border-color: #667eea;
    }
    
    .thumbnail img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    
    .stock-status {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 8px 15px;
        border-radius: 20px;
        font-weight: 500;
        margin: 15px 0;
    }
    
    .stock-status.in-stock {
        background: rgba(46, 204, 113, 0.1);
        color: #27ae60;
    }
    
    .stock-status.out-of-stock {
        background: rgba(231, 76, 60, 0.1);
        color: #c0392b;
    }
    
    .details-actions {
        display: flex;
        gap: 15px;
        margin-top: 25px;
    }
`;

document.head.appendChild(notificationStyles);