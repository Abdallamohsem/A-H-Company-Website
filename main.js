// A&H Company Website - Main JavaScript
// Author: Abdullah
// Company: A&H - Web Design & Development

// Language translations
const translations = {
    ar: {
        home: "الرئيسية",
        portfolio: "أعمالنا",
        about: "من نحن",
        contact: "اتصل بنا",
        search: "بحث...",
        searchPlaceholder: "ابحث عن خدمة...",
        login: "تسجيل الدخول",
        register: "إنشاء حساب",
        logout: "تسجيل الخروج",
        welcome: "مرحباً",
        heroTitle: "تصميم مواقع احترافي",
        heroSubtitle: "نحول أفكارك إلى واقع رقمي مذهل",
        viewPortfolio: "شاهد أعمالنا",
        contactUs: "تواصل معنا",
        ourServices: "خدماتنا",
        ourWorks: "أعمالنا",
        aboutUs: "من نحن",
        testimonials: "آراء العملاء",
        offers: "العروض الخاصة",
        pricing: "الأسعار",
        paymentHalf: "50% الآن - 50% بعد الانتهاء",
        paymentFull: "دفع كامل",
        name: "الاسم",
        email: "البريد الإلكتروني",
        phone: "رقم الهاتف",
        workDescription: "وصف العمل المطلوب",
        serviceType: "نوع الخدمة",
        submit: "إرسال",
        sending: "جاري الإرسال...",
        successMessage: "تم إرسال طلبك بنجاح! سنتواصل معك قريباً",
        errorMessage: "حدث خطأ. يرجى المحاولة مرة أخرى",
        location: "موقعنا",
        followUs: "تابعنا",
        allRights: "جميع الحقوق محفوظة",
        chatWithUs: "تحدث معنا",
        typeMessage: "اكتب رسالتك...",
        send: "إرسال",
        close: "إغلاق",
        adminPanel: "لوحة التحكم",
        visitors: "الزوار",
        leads: "العملاء المحتملين",
        websiteVisitors: "زوار الموقع",
        totalLeads: "إجمالي الطلبات",
        newLeads: "طلبات جديدة",
        webDesign: "تصميم مواقع",
        webDevelopment: "تطوير ويب",
        mobileApp: "تطبيقات موبايل",
        eCommerce: "متجر إلكتروني",
        seo: "تحسين محركات البحث",
        graphicDesign: "تصميم جرافيك",
        uiux: "تصميم واجهة مستخدم",
        maintenance: "صيانة مواقع",
        duration: "المدة",
        days: "أيام",
        price: "السعر",
        viewDetails: "عرض التفاصيل",
        orderNow: "اطلب الآن",
        project: "مشروع",
        projects: "projects",
        clients: "عملاء",
        experience: "خبرة",
        years: "سنوات",
        certificate1: "شهادة تطوير الويب",
        certificate2: "شهادة تصميم UI/UX",
        certificate3: "شهادة الأمن السيبراني",
        testimonial1: "خدمة ممتازة وأنيقة. أنصح الجميع بالتعامل مع A&H",
        testimonial2: "فريق محترف وسريع في التنفيذ. النتائج كانت أفضل من المتوقع",
        testimonial3: "تجربة رائعة. الموقع يعمل بسلاسة并且外观很美观"
    },
    en: {
        home: "Home",
        portfolio: "Portfolio",
        about: "About Us",
        contact: "Contact",
        search: "Search...",
        searchPlaceholder: "Search for a service...",
        login: "Login",
        register: "Register",
        logout: "Logout",
        welcome: "Welcome",
        heroTitle: "Professional Web Design",
        heroSubtitle: "We turn your ideas into amazing digital reality",
        viewPortfolio: "View Portfolio",
        contactUs: "Contact Us",
        ourServices: "Our Services",
        ourWorks: "Our Works",
        aboutUs: "About Us",
        testimonials: "Testimonials",
        offers: "Special Offers",
        pricing: "Pricing",
        paymentHalf: "50% Now - 50% After Completion",
        paymentFull: "Full Payment",
        name: "Name",
        email: "Email",
        phone: "Phone",
        workDescription: "Work Description",
        serviceType: "Service Type",
        submit: "Submit",
        sending: "Sending...",
        successMessage: "Your request sent successfully! We will contact you soon",
        errorMessage: "An error occurred. Please try again",
        location: "Our Location",
        followUs: "Follow Us",
        allRights: "All Rights Reserved",
        chatWithUs: "Chat with us",
        typeMessage: "Type your message...",
        send: "Send",
        close: "Close",
        adminPanel: "Admin Panel",
        visitors: "Visitors",
        leads: "Leads",
        websiteVisitors: "Website Visitors",
        totalLeads: "Total Leads",
        newLeads: "New Leads",
        webDesign: "Web Design",
        webDevelopment: "Web Development",
        mobileApp: "Mobile Apps",
        eCommerce: "E-Commerce",
        seo: "SEO",
        graphicDesign: "Graphic Design",
        uiux: "UI/UX Design",
        maintenance: "Website Maintenance",
        duration: "Duration",
        days: "days",
        price: "Price",
        viewDetails: "View Details",
        orderNow: "Order Now",
        project: "Project",
        projects: "Projects",
        clients: "Clients",
        experience: "Experience",
        years: "Years",
        certificate1: "Web Development Certificate",
        certificate2: "UI/UX Design Certificate",
        certificate3: "Cybersecurity Certificate",
        testimonial1: "Excellent and elegant service. I recommend everyone to work with A&H",
        testimonial2: "Professional team and fast in implementation. Results were better than expected",
        testimonial3: "Great experience. The website works smoothly and looks beautiful"
    },
    ru: {
        home: "Главная",
        portfolio: "Портфолио",
        about: "О нас",
        contact: "Контакты",
        search: "Поиск...",
        searchPlaceholder: "Поиск услуги...",
        login: "Вход",
        register: "Регистрация",
        logout: "Выход",
        welcome: "Добро пожаловать",
        heroTitle: "Профессиональный веб-дизайн",
        heroSubtitle: "Мы превращаем ваши идеи в удивительную цифровую реальность",
        viewPortfolio: "Смотреть портфолио",
        contactUs: "Связаться с нами",
        ourServices: "Наши услуги",
        ourWorks: "Наши работы",
        aboutUs: "О нас",
        testimonials: "Отзывы",
        offers: "Специальные предложения",
        pricing: "Цены",
        paymentHalf: "50% сейчас - 50% после завершения",
        paymentFull: "Полная оплата",
        name: "Имя",
        email: "Email",
        phone: "Телефон",
        workDescription: "Описание работы",
        serviceType: "Тип услуги",
        submit: "Отправить",
        sending: "Отправка...",
        successMessage: "Ваш запрос успешно отправлен! Мы свяжемся с вами скоро",
        errorMessage: "Произошла ошибка. Пожалуйста, попробуйте снова",
        location: "Наше местоположение",
        followUs: "Подпишитесь на нас",
        allRights: "Все права защищены",
        chatWithUs: "Чат с нами",
        typeMessage: "Введите сообщение...",
        send: "Отправить",
        close: "Закрыть",
        adminPanel: "Панель админа",
        visitors: "Посетители",
        leads: "Лиды",
        websiteVisitors: "Посетители сайта",
        totalLeads: "Всего заявок",
        newLeads: "Новые заявки",
        webDesign: "Веб-дизайн",
        webDevelopment: "Веб-разработка",
        mobileApp: "Мобильные приложения",
        eCommerce: "Интернет-магазин",
        seo: "SEO",
        graphicDesign: "Графический дизайн",
        uiux: "UI/UX дизайн",
        maintenance: "Поддержка сайта",
        duration: "Срок",
        days: "дней",
        price: "Цена",
        viewDetails: "Подробнее",
        orderNow: "Заказать",
        project: "Проект",
        projects: "Проекты",
        clients: "Клиенты",
        experience: "Опыт",
        years: "лет",
        certificate1: "Сертификат веб-разработки",
        certificate2: "Сертификат UI/UX дизайна",
        certificate3: "Сертификат кибербезопасности",
        testimonial1: "Отличный и элегантный сервис. Рекомендую всем работать с A&H",
        testimonial2: "Профессиональная команда и быстрая реализация. Результаты превзошли ожидания",
        testimonial3: "Отличный опыт. Сайт работает гладко и выглядит красиво"
    }
};

// Current language
let currentLang = 'ar';
let isLoggedIn = false;
let userData = null;
let visitorCount = 0;
let leads = [];

// Search categories
const searchCategories = [
    { id: 'web-design', name: { ar: 'تصميم مواقع', en: 'Web Design', ru: 'Веб-дизайн' }, icon: '🌐' },
    { id: 'web-dev', name: { ar: 'تطوير ويب', en: 'Web Development', ru: 'Веб-разработка' }, icon: '💻' },
    { id: 'mobile-app', name: { ar: 'تطبيقات موبايل', en: 'Mobile Apps', ru: 'Мобильные приложения' }, icon: '📱' },
    { id: 'ecommerce', name: { ar: 'متجر إلكتروني', en: 'E-Commerce', ru: 'Интернет-магазин' }, icon: '🛒' },
    { id: 'seo', name: { ar: 'SEO', en: 'SEO', ru: 'SEO' }, icon: '📈' },
    { id: 'graphic', name: { ar: 'تصميم جرافيك', en: 'Graphic Design', ru: 'Графический дизайн' }, icon: '🎨' },
    { id: 'uiux', name: { ar: 'UI/UX', en: 'UI/UX Design', ru: 'UI/UX дизайн' }, icon: '🎯' },
    { id: 'maintenance', name: { ar: 'صيانة مواقع', en: 'Maintenance', ru: 'Поддержка' }, icon: '🔧' }
];

// Portfolio items
const portfolioItems = [
    { id: 1, title: { ar: 'متجر إلكتروني', en: 'E-Commerce Store', ru: 'Интернет-магазин' }, desc: { ar: 'متجر متكامل مع بوابة دفع', en: 'Complete store with payment gateway', ru: 'Полный магазин с платежным шлюзом' }, price: 150, duration: 30, image: 'portfolio1.jpg' },
    { id: 2, title: { ar: 'موقع شركة', en: 'Company Website', ru: 'Сайт компании' }, desc: { ar: 'موقع احترافي للشركات', en: 'Professional company website', ru: 'Профессиональный сайт компании' }, price: 100, duration: 15, image: 'portfolio2.jpg' },
    { id: 3, title: { ar: 'تطبيق موبايل', en: 'Mobile Application', ru: 'Мобильное приложение' }, desc: { ar: 'تطبيق IOS و Android', en: 'iOS and Android app', ru: 'Приложение для iOS и Android' }, price: 300, duration: 45, image: 'portfolio3.jpg' },
    { id: 4, title: { ar: 'منصة تعليمية', en: 'E-Learning Platform', ru: 'Платформа обучения' }, desc: { ar: 'منصة تعلم إلكتروني', en: 'Online learning platform', ru: 'Онлайн платформа обучения' }, price: 250, duration: 40, image: 'portfolio4.jpg' },
    { id: 5, title: { ar: 'نظام إدارة', en: 'Management System', ru: 'Система управления' }, desc: { ar: 'نظام متكامل لإدارة الأعمال', en: 'Complete business management system', ru: 'Полная система управления бизнесом' }, price: 400, duration: 60, image: 'portfolio5.jpg' },
    { id: 6, title: { ar: 'موقع شخصي', en: 'Personal Website', ru: 'Личный сайт' }, desc: { ar: 'موقع بورتفوليو شخصي', en: 'Personal portfolio website', ru: 'Личный сайт-портфолио' }, price: 80, duration: 10, image: 'portfolio6.jpg' }
];

// Services
const services = [
    { id: 1, name: { ar: 'تصميم مواقع', en: 'Web Design', ru: 'Веб-дизайн' }, desc: { ar: 'تصميم مواقع احترافية عصرية', en: 'Modern professional website design', ru: 'Современный профессиональный дизайн сайта' }, price: 100, icon: '🌐' },
    { id: 2, name: { ar: 'تطوير ويب', en: 'Web Development', ru: 'Веб-разработка' }, desc: { ar: 'تطوير مواقع متقدمة', en: 'Advanced website development', ru: 'Разработка продвинутых сайтов' }, price: 150, icon: '💻' },
    { id: 3, name: { ar: 'تطبيقات موبايل', en: 'Mobile Apps', ru: 'Мобильные приложения' }, desc: { ar: 'تطبيقات IOS و Android', en: 'iOS and Android applications', ru: 'Приложения для iOS и Android' }, price: 300, icon: '📱' },
    { id: 4, name: { ar: 'متجر إلكتروني', en: 'E-Commerce', ru: 'Интернет-магазин' }, desc: { ar: 'متجر متكامل ببوابة دفع', en: 'Complete store with payment', ru: 'Полный магазин с оплатой' }, price: 200, icon: '🛒' },
    { id: 5, name: { ar: 'تحسين SEO', en: 'SEO Optimization', ru: 'SEO оптимизация' }, desc: { ar: 'تحسين محركات البحث', en: 'Search engine optimization', ru: 'Оптимизация поисковых систем' }, price: 80, icon: '📈' },
    { id: 6, name: { ar: 'صيانة مواقع', en: 'Website Maintenance', ru: 'Поддержка сайта' }, desc: { ar: 'صيانة وتحديث مستمر', en: 'Continuous maintenance and updates', ru: 'Постоянная поддержка и обновления' }, price: 50, icon: '🔧' }
];

// Offers
const offers = [
    { id: 1, name: { ar: 'باقةStartup', en: 'Startup Package', ru: 'Стартовый пакет' }, desc: { ar: 'موقع متكامل + SEO', en: 'Complete website + SEO', ru: 'Полный сайт + SEO' }, oldPrice: 200, newPrice: 150, badge: 'خصم 25%', image: 'offer1.jpg' },
    { id: 2, name: { ar: 'باقة المتجر', en: 'Store Package', ru: 'Пакет магазина' }, desc: { ar: 'متجر إلكتروني كامل', en: 'Full e-commerce store', ru: 'Полный интернет-магазин' }, oldPrice: 300, newPrice: 250, badge: 'خصم 20%', image: 'offer2.jpg' },
    { id: 3, name: { ar: 'باقة الأعمال', en: 'Business Package', ru: 'Бизнес пакет' }, desc: { ar: 'موقع + تطبيق + صيانة سنة', en: 'Website + App + 1 year maintenance', ru: 'Сайт + Приложение + 1 год поддержки' }, oldPrice: 500, newPrice: 400, badge: 'خصم 30%', image: 'offer3.jpg' }
];

// Testimonials
const testimonials = [
    { id: 1, name: 'أحمد محمد', text: 'خدمة ممتازة وأنيقة. أنصح الجميع بالتعامل مع A&H', avatar: 'client1.jpg' },
    { id: 2, name: 'سارة علي', text: 'فريق محترف وسريع في التنفيذ. النتائج كانت أفضل من المتوقع', avatar: 'client2.jpg' },
    { id: 3, name: 'John Smith', text: 'Great experience. The website works smoothly and looks beautiful', avatar: 'client3.jpg' }
];

// Chatbot responses
const chatbotResponses = {
    greeting: {
        ar: 'مرحباً! كيف يمكنني مساعدتك؟',
        en: 'Hello! How can I help you?',
        ru: 'Привет! Чем я могу вам помочь?'
    },
    services: {
        ar: 'نقدم خدمات متعددة: تصميم مواقع، تطوير ويب، تطبيقات موبايل، متجر إلكتروني، SEO، وصيانة مواقع. ما الخدمة التي تهمك؟',
        en: 'We offer multiple services: web design, web development, mobile apps, e-commerce, SEO, and maintenance. Which service interests you?',
        ru: 'Мы предлагаем различные услуги: веб-дизайн, веб-разработка, мобильные приложения, интернет-магазин, SEO и поддержка. Какая услуга вас интересует?'
    },
    pricing: {
        ar: 'تتراوح أسعارنا من 80$ لموقع شخصي إلى 400$ لنظام إدارة متكامل.我们可以根据您的预算定制方案。',
        en: 'Our prices range from $80 for a personal website to $400 for a complete management system. We can customize according to your budget.',
        ru: 'Наши цены варьируются от $80 за личный сайт до $400 за полную систему управления. Мы можем настроить под ваш бюджет.'
    },
    contact: {
        ar: 'يمكنك التواصل معنا عبر نموذج الاتصال أو الاتصال على +20 01040092611',
        en: 'You can contact us via the contact form or call +20 01040092611',
        ru: 'Вы можете связаться с нами через форму контактов или позвонить +20 01040092611'
    },
    default: {
        ar: 'شكراً لتواصلك! سأقوم بتوجيه سؤالك لفريقنا وسيتواصلون معك قريباً.',
        en: 'Thank you for contacting us! I will forward your question to our team and they will contact you soon.',
        ru: 'Спасибо за обращение! Я передам ваш вопрос нашей команде, и они свяжутся с вами в ближайшее время.'
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeLanguage();
    initializeSearch();
    initializeCarousel();
    initializeChatbot();
    initializeAuth();
    initializeContactForm();
    initializePaymentOptions();
    trackVisitor();
    loadLeads();
});

// Language Functions
function initializeLanguage() {
    const langBtn = document.querySelector('.language-btn');
    const langDropdown = document.querySelector('.language-dropdown');
    
    if (langBtn && langDropdown) {
        langBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            langDropdown.classList.toggle('active');
        });
        
        document.querySelectorAll('.language-option').forEach(option => {
            option.addEventListener('click', function() {
                currentLang = this.dataset.lang;
                updateLanguage(currentLang);
                langDropdown.classList.remove('active');
            });
        });
        
        document.addEventListener('click', function() {
            langDropdown.classList.remove('active');
        });
    }
}

function updateLanguage(lang) {
    currentLang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    
    // Update all translatable elements
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.dataset.translate;
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-placeholder]').forEach(el => {
        const key = el.dataset.placeholder;
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
    
    // Update language button text
    const langBtn = document.querySelector('.language-btn');
    if (langBtn) {
        langBtn.textContent = lang.toUpperCase();
    }
    
    // Save preference
    localStorage.setItem('ah_language', lang);
}

// Search Functions
function initializeSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchDropdown = document.querySelector('.search-dropdown');
    
    if (searchInput && searchDropdown) {
        searchInput.addEventListener('focus', function() {
            renderSearchCategories();
            searchDropdown.classList.add('active');
        });
        
        searchInput.addEventListener('input', function() {
            filterCategories(this.value);
        });
        
        searchInput.addEventListener('blur', function() {
            setTimeout(() => {
                searchDropdown.classList.remove('active');
            }, 200);
        });
    }
}

function renderSearchCategories(filter = '') {
    const searchDropdown = document.querySelector('.search-dropdown');
    if (!searchDropdown) return;
    
    let filtered = searchCategories;
    if (filter) {
        filtered = searchCategories.filter(cat => 
            cat.name[currentLang].toLowerCase().includes(filter.toLowerCase())
        );
    }
    
    searchDropdown.innerHTML = filtered.map(cat => `
        <div class="search-category" onclick="selectCategory('${cat.id}')">
            <span>${cat.icon}</span>
            <span>${cat.name[currentLang]}</span>
        </div>
    `).join('');
}

function filterCategories(query) {
    renderSearchCategories(query);
}

function selectCategory(categoryId) {
    // Scroll to services section
    const servicesSection = document.querySelector('.services-section');
    if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Highlight selected category
    console.log('Selected category:', categoryId);
}

// Carousel Functions
function initializeCarousel() {
    const carouselImages = document.querySelectorAll('.carousel-image');
    const indicators = document.querySelectorAll('.indicator');
    
    if (carouselImages.length === 0) return;
    
    let currentIndex = 0;
    
    // Show first image
    carouselImages[0].classList.add('active');
    if (indicators[0]) indicators[0].classList.add('active');
    
    // Auto change every 5 seconds
    setInterval(() => {
        carouselImages[currentIndex].classList.remove('active');
        if (indicators[currentIndex]) indicators[currentIndex].classList.remove('active');
        
        currentIndex = (currentIndex + 1) % carouselImages.length;
        
        carouselImages[currentIndex].classList.add('active');
        if (indicators[currentIndex]) indicators[currentIndex].classList.add('active');
    }, 5000);
    
    // Click indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            carouselImages[currentIndex].classList.remove('active');
            if (indicators[currentIndex]) indicators[currentIndex].classList.remove('active');
            
            currentIndex = index;
            
            carouselImages[currentIndex].classList.add('active');
            indicators[currentIndex].classList.add('active');
        });
    });
}

// Chatbot Functions
function initializeChatbot() {
    const chatbotToggle = document.querySelector('.chatbot-toggle');
    const chatbotBox = document.querySelector('.chatbot-box');
    const chatbotClose = document.querySelector('.chatbot-close');
    const chatbotSend = document.querySelector('.chatbot-send');
    const chatbotInput = document.querySelector('.chatbot-input input');
    
    if (!chatbotToggle || !chatbotBox) return;
    
    chatbotToggle.addEventListener('click', function() {
        chatbotBox.classList.toggle('active');
        if (chatbotBox.classList.contains('active')) {
            // Show greeting message
            const messagesContainer = document.querySelector('.chatbot-messages');
            if (messagesContainer) {
                messagesContainer.innerHTML = `
                    <div class="message bot">${chatbotResponses.greeting[currentLang]}</div>
                `;
            }
        }
    });
    
    if (chatbotClose) {
        chatbotClose.addEventListener('click', function() {
            chatbotBox.classList.remove('active');
        });
    }
    
    if (chatbotSend && chatbotInput) {
        chatbotSend.addEventListener('click', function() {
            sendMessage();
        });
        
        chatbotInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

function sendMessage() {
    const chatbotInput = document.querySelector('.chatbot-input input');
    const messagesContainer = document.querySelector('.chatbot-messages');
    
    if (!chatbotInput || !messagesContainer) return;
    
    const message = chatbotInput.value.trim();
    if (!message) return;
    
    // Add user message
    messagesContainer.innerHTML += `<div class="message user">${message}</div>`;
    chatbotInput.value = '';
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Get bot response
    setTimeout(() => {
        const response = getBotResponse(message);
        messagesContainer.innerHTML += `<div class="message bot">${response}</div>`;
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 500);
}

function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('سعر') || lowerMessage.includes('price') || lowerMessage.includes('цена') || lowerMessage.includes('تكلفة') || lowerMessage.includes('cost')) {
        return chatbotResponses.pricing[currentLang];
    }
    
    if (lowerMessage.includes('خدمة') || lowerMessage.includes('service') || lowerMessage.includes('услуга')) {
        return chatbotResponses.services[currentLang];
    }
    
    if (lowerMessage.includes('تواصل') || lowerMessage.includes('contact') || lowerMessage.includes('اتصال')) {
        return chatbotResponses.contact[currentLang];
    }
    
    if (lowerMessage.includes('مرحبا') || lowerMessage.includes('hello') || lowerMessage.includes('привет') || lowerMessage.includes('hi')) {
        return chatbotResponses.greeting[currentLang];
    }
    
    return chatbotResponses.default[currentLang];
}

// Authentication Functions
function initializeAuth() {
    const loginBtn = document.querySelector('.btn-login');
    const registerBtn = document.querySelector('.btn-register');
    const logoutBtn = document.querySelector('.btn-logout');
    
    // Check for saved login
    const savedUser = localStorage.getItem('ah_user');
    if (savedUser) {
        userData = JSON.parse(savedUser);
        isLoggedIn = true;
        updateAuthUI();
    }
    
    if (loginBtn) {
        loginBtn.addEventListener('click', showLoginModal);
    }
    
    if (registerBtn) {
        registerBtn.addEventListener('click', showRegisterModal);
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
}

function showLoginModal() {
    const modal = document.getElementById('authModal');
    if (modal) {
        modal.classList.add('active');
        modal.querySelector('h2').textContent = currentLang === 'ar' ? 'تسجيل الدخول' : currentLang === 'en' ? 'Login' : 'Вход';
    }
}

function showRegisterModal() {
    const modal = document.getElementById('authModal');
    if (modal) {
        modal.classList.add('active');
        modal.querySelector('h2').textContent = currentLang === 'ar' ? 'إنشاء حساب' : currentLang === 'en' ? 'Register' : 'Регистрация';
    }
}

function login(email, password) {
    // Simulate login (in real app, validate against database)
    userData = {
        email: email,
        name: email.split('@')[0]
    };
    isLoggedIn = true;
    localStorage.setItem('ah_user', JSON.stringify(userData));
    updateAuthUI();
    closeModal();
}

function register(name, email, password) {
    // Simulate registration (in real app, save to database)
    userData = {
        name: name,
        email: email
    };
    isLoggedIn = true;
    localStorage.setItem('ah_user', JSON.stringify(userData));
    updateAuthUI();
    closeModal();
}

function logout() {
    userData = null;
    isLoggedIn = false;
    localStorage.removeItem('ah_user');
    updateAuthUI();
}

function updateAuthUI() {
    const authButtons = document.querySelector('.auth-buttons');
    if (!authButtons) return;
    
    if (isLoggedIn && userData) {
        authButtons.innerHTML = `
            <span style="color: white; font-weight: 600;">${translations[currentLang].welcome}, ${userData.name}</span>
            <button class="btn btn-secondary btn-logout" onclick="logout()">${translations[currentLang].logout}</button>
            <button class="btn btn-primary" onclick="showAdminPanel()">${translations[currentLang].adminPanel}</button>
        `;
    } else {
        authButtons.innerHTML = `
            <button class="btn btn-primary btn-login" onclick="showLoginModal()">${translations[currentLang].login}</button>
            <button class="btn btn-secondary btn-register" onclick="showRegisterModal()">${translations[currentLang].register}</button>
        `;
    }
}

function showAdminPanel() {
    const adminPanel = document.querySelector('.admin-panel');
    if (adminPanel) {
        adminPanel.classList.add('active');
        updateAdminPanel();
    }
}

function hideAdminPanel() {
    const adminPanel = document.querySelector('.admin-panel');
    if (adminPanel) {
        adminPanel.classList.remove('active');
    }
}

function updateAdminPanel() {
    const visitorsEl = document.getElementById('visitorCount');
    const leadsEl = document.getElementById('leadCount');
    const newLeadsEl = document.getElementById('newLeadCount');
    const leadsListEl = document.getElementById('leadsList');
    
    if (visitorsEl) visitorsEl.textContent = visitorCount;
    if (leadsEl) leadsEl.textContent = leads.length;
    if (newLeadsEl) newLeadsEl.textContent = leads.filter(l => !l.read).length;
    
    if (leadsListEl) {
        leadsListEl.innerHTML = leads.map(lead => `
            <div class="lead-item">
                <h4>${lead.name}</h4>
                <p>${lead.email}</p>
                <p>${lead.phone}</p>
                <p>${lead.service}</p>
            </div>
        `).join('');
    }
}

// Contact Form Functions
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = {
        name: form.querySelector('[name="name"]').value,
        email: form.querySelector('[name="email"]').value,
        phone: form.querySelector('[name="phone"]').value,
        service: form.querySelector('[name="service"]').value,
        description: form.querySelector('[name="description"]').value,
        payment: form.querySelector('[name="payment"]:checked')?.value || 'half',
        date: new Date().toISOString()
    };
    
    // Save lead
    leads.push({ ...formData, read: false });
    saveLeads();
    
    // Send to email via PHP
    sendEmail(formData);
    
    // Show success message
    alert(translations[currentLang].successMessage);
    form.reset();
}

function sendEmail(data) {
    // In real implementation, use PHP or Python to send email
    fetch('php/send_email.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    }).catch(err => {
        console.log('Email would be sent to:', 'abdallahkop@gmail.com');
        console.log('Data:', data);
    });
}

// Payment Options
function initializePaymentOptions() {
    const paymentOptions = document.querySelectorAll('.payment-option');
    
    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            paymentOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            
            const radio = this.querySelector('input[type="radio"]');
            if (radio) {
                radio.checked = true;
            }
        });
    });
}

// Visitor Tracking
function trackVisitor() {
    visitorCount = parseInt(localStorage.getItem('ah_visitors') || '0');
    visitorCount++;
    localStorage.setItem('ah_visitors', visitorCount.toString());
    
    // Update admin panel if visible
    const visitorsEl = document.getElementById('visitorCount');
    if (visitorsEl) {
        visitorsEl.textContent = visitorCount;
    }
}

// Leads Management
function saveLeads() {
    localStorage.setItem('ah_leads', JSON.stringify(leads));
}

function loadLeads() {
    const saved = localStorage.getItem('ah_leads');
    if (saved) {
        leads = JSON.parse(saved);
    }
}

// Modal Functions
function closeModal() {
    const modal = document.getElementById('authModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Audio Control
function toggleAudio() {
    const audio = document.getElementById('bgMusic');
    const btn = document.querySelector('.audio-control');
    
    if (audio) {
        if (audio.paused) {
            audio.play();
            btn.innerHTML = '🔊';
        } else {
            audio.pause();
            btn.innerHTML = '🔇';
        }
    }
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Initialize auth modal handling
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('authModal');
    const modalClose = document.querySelector('.modal-close');
    const authForm = document.getElementById('authForm');
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
    
    if (authForm) {
        authForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('[name="email"]').value;
            const password = this.querySelector('[name="password"]').value;
            const name = this.querySelector('[name="name"]')?.value;
            
            if (name) {
                register(name, email, password);
            } else {
                login(email, password);
            }
        });
    }
    
    // Admin panel close
    const adminClose = document.querySelector('.admin-close');
    if (adminClose) {
        adminClose.addEventListener('click', hideAdminPanel);
    }
});

// Export functions for global use
window.selectCategory = selectCategory;
window.logout = logout;
window.showLoginModal = showLoginModal;
window.showRegisterModal = showRegisterModal;
window.closeModal = closeModal;
window.showAdminPanel = showAdminPanel;
window.hideAdminPanel = hideAdminPanel;
window.toggleAudio = toggleAudio;
window.sendMessage = sendMessage;
