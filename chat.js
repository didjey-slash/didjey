// chat.js - логика чата с владельцем

class ChatSystem {
    constructor() {
        this.socket = null;
        this.isConnected = false;
        this.messages = [];
        this.userName = 'Покупатель';
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadMessages();
    }
    
    setupEventListeners() {
        // Отправка сообщения по клику
        const sendBtn = document.getElementById('sendMessage');
        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.sendMessage());
        }
        
        // Отправка сообщения по Enter
        const messageInput = document.getElementById('messageInput');
        if (messageInput) {
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
        }
        
        // Быстрые вопросы
        document.querySelectorAll('.quick-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const question = e.target.dataset.question;
                if (question && messageInput) {
                    messageInput.value = question;
                    messageInput.focus();
                }
            });
        });
    }
    
    // В реальном проекте здесь было бы подключение к WebSocket серверу
    // Для демо-версии делаем имитацию
    simulateConnection() {
        const statusElement = document.getElementById('chatStatus');
        if (statusElement) {
            statusElement.textContent = 'Онлайн';
            statusElement.className = 'status online';
        }
        
        this.isConnected = true;
        
        // Имитируем приветствие от владельца
        setTimeout(() => {
            this.addMessage('Владелец', 'Здравствуйте! Я мастер, создаю эти сумки. Задайте любой вопрос, с радостью отвечу! 😊');
        }, 1000);
    }
    
    sendMessage() {
        const messageInput = document.getElementById('messageInput');
        if (!messageInput) return;
        
        const text = messageInput.value.trim();
        if (!text) return;
        
        // Добавляем свое сообщение
        this.addMessage(this.userName, text);
        
        // Очищаем поле ввода
        messageInput.value = '';
        
        // Имитируем ответ владельца (в реальном проекте - WebSocket)
        this.simulateOwnerResponse(text);
    }
    
    simulateOwnerResponse(userMessage) {
        // Простые правила для автоматических ответов
        const responses = {
            'привет': 'Здравствуйте! Чем могу помочь?',
            'здравствуйте': 'Добрый день! Рада вас видеть в нашем магазине!',
            'цена': 'Цены указаны на сайте. Если хотите узнать о скидках - пишите!',
            'скидк': 'При заказе двух сумок - скидка 10%! Также делаю скидки постоянным клиентам.',
            'срок': 'Срок изготовления индивидуальной сумки - 7-14 дней. Готовые сумки отправляю в течение 2 дней.',
            'доставк': 'Доставка по России - от 3 до 7 дней. Есть возможность самовывоза в Москве.',
            'оплат': 'Можно оплатить картой, через СБП или наличными при получении.',
            'цвет': 'Могу сделать сумку любого цвета! Присылайте пример желаемого оттенка.',
            'заказ': 'Чтобы сделать заказ, просто напишите, какая сумка вам понравилась, и мы обсудим детали!'
        };
        
        let response = null;
        const messageLower = userMessage.toLowerCase();
        
        // Ищем подходящий ответ
        for (const [keyword, answer] of Object.entries(responses)) {
            if (messageLower.includes(keyword)) {
                response = answer;
                break;
            }
        }
        
        // Если не нашли подходящий ответ - общий ответ
        if (!response) {
            response = 'Спасибо за вопрос! Обычно я отвечаю в течение часа. Могу уточнить у вас детали?';
        }
        
        // Имитируем задержку ответа
        setTimeout(() => {
            this.addMessage('Владелец', response);
        }, 1000 + Math.random() * 2000);
    }
    
    addMessage(sender, text) {
        const messagesContainer = document.getElementById('chatMessages');
        if (!messagesContainer) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender === this.userName ? 'user' : 'owner'}`;
        
        // Форматируем время
        const now = new Date();
        const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-content">
                <div class="message-text">${this.escapeHtml(text)}</div>
                <div class="message-time">${time}</div>
            </div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        
        // Прокручиваем к последнему сообщению
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        // Сохраняем в историю
        this.messages.push({
            sender,
            text,
            time: now.toISOString()
        });
        
        this.saveMessages();
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    saveMessages() {
        try {
            localStorage.setItem('chatHistory', JSON.stringify(this.messages));
        } catch (e) {
            console.warn('Не удалось сохранить историю чата');
        }
    }
    
    loadMessages() {
        try {
            const saved = localStorage.getItem('chatHistory');
            if (saved) {
                this.messages = JSON.parse(saved);
                
                // Оставляем только последние 50 сообщений
                if (this.messages.length > 50) {
                    this.messages = this.messages.slice(-50);
                }
                
                // Восстанавливаем сообщения в интерфейсе
                this.messages.forEach(msg => {
                    const messagesContainer = document.getElementById('chatMessages');
                    if (messagesContainer && msg.sender !== 'Система') {
                        const messageDiv = document.createElement('div');
                        messageDiv.className = `message ${msg.sender === this.userName ? 'user' : 'owner'}`;
                        
                        const time = new Date(msg.time).toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                        });
                        
                        messageDiv.innerHTML = `
                            <div class="message-content">
                                <div class="message-text">${this.escapeHtml(msg.text)}</div>
                                <div class="message-time">${time}</div>
                            </div>
                        `;
                        
                        messagesContainer.appendChild(messageDiv);
                    }
                });
            }
        } catch (e) {
            console.warn('Не удалось загрузить историю чата');
        }
    }
    
    // В реальном проекте
    connectToServer() {
        // Пример подключения к WebSocket серверу:
        /*
        this.socket = new WebSocket('wss://ваш-сервер.com/chat');
        
        this.socket.onopen = () => {
            this.isConnected = true;
            this.updateConnectionStatus(true);
        };
        
        this.socket.onmessage = (event) => {
            const data = JSON.parse(event.data);
            this.addMessage(data.sender, data.text);
        };
        
        this.socket.onclose = () => {
            this.isConnected = false;
            this.updateConnectionStatus(false);
        };
        */
    }
    
    updateConnectionStatus(connected) {
        const statusElement = document.getElementById('chatStatus');
        if (!statusElement) return;
        
        if (connected) {
            statusElement.textContent = 'Онлайн';
            statusElement.className = 'status online';
        } else {
            statusElement.textContent = 'Оффлайн';
            statusElement.className = 'status offline';
        }
    }
}

// Инициализация чата при загрузке страницы
let chatSystem;

document.addEventListener('DOMContentLoaded', function() {
    chatSystem = new ChatSystem();
    
    // При открытии чата имитируем подключение
    const chatWidget = document.getElementById('chatWidget');
    if (chatWidget) {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    if (chatWidget.classList.contains('active')) {
                        // Чат открыт - имитируем подключение
                        setTimeout(() => chatSystem.simulateConnection(), 500);
                    }
                }
            });
        });
        
        observer.observe(chatWidget, { attributes: true });
    }
});

// Глобальные функции для доступа из HTML
window.openChatWithProduct = function(productId) {
    const products = [
        { id: 1, name: "Белая жемчужина" },
        { id: 2, name: "Кристальная россыпь" },
        { id: 3, name: "Синий сапфир" },
        { id: 4, name: "Розовый рассвет" },
        { id: 5, name: "Золотой песок" },
        { id: 6, name: "Радужный калейдоскоп" }
    ];
    
    const product = products.find(p => p.id === productId);
    if (!product || !chatSystem) return;
    
    // Открываем чат
    const chatWidget = document.getElementById('chatWidget');
    if (chatWidget) {
        chatWidget.classList.add('active');
    }
    
    // Добавляем вопрос о товаре
    const messageInput = document.getElementById('messageInput');
    if (messageInput) {
        messageInput.value = `Здравствуйте! Меня интересует сумка "${product.name}". Расскажите о ней подробнее, пожалуйста.`;
        messageInput.focus();
    }
};