// Live News Data
const liveNews = [
    { text: '📈 سعر الذهب يسجل ارتفاعاً جديداً: 1,923 دولار للأونصة', time: 'الآن' },
    { text: '💹 العملات الرقمية تشهد تحسناً ملحوظاً في الأداء', time: 'قبل 5 دقائق' },
    { text: '🛢️ أسعار النفط تستقر عند 78 دولار للبرميل', time: 'قبل 10 دقائق' },
    { text: '⚡ حركة تداول نشطة في سوق المعادن النفيسة', time: 'قبل 15 دقيقة' },
    { text: '💰 توقعات إيجابية لأسواق التداول هذا الأسبوع', time: 'قبل 20 دقيقة' }
];

// Motivation Messages
const motivationMessages = [
    'التداول الناجح يبدأ بخطة استثمارية محكمة',
    'الصبر والانضباط مفتاح النجاح في التداول',
    'التحليل الجيد يقود إلى قرارات استثمارية أفضل',
    'إدارة المخاطر أهم من الربح السريع',
    'التعلم المستمر أساس النجاح في عالم التداول'
];

// Initialize Page
document.addEventListener('DOMContentLoaded', () => {
    initializeNewsTicker();
    initializeMotivationBanner();
    setupThemeToggle();
    initializeLivePrices();
    initializeStatCounter();
    initializeTestimonialsSlider();
    setupNewsletterForm();
    initializeAnimations();
});

// News Ticker Functions
function initializeNewsTicker() {
    const ticker = document.getElementById('liveNewsTicker');
    const pauseButton = document.getElementById('pauseTicker');
    const playButton = document.getElementById('playTicker');
    
    updateNewsItems();
    setInterval(updateNewsItems, 300000); // Update every 5 minutes
    
    pauseButton.addEventListener('click', () => {
        ticker.style.animationPlayState = 'paused';
        pauseButton.style.display = 'none';
        playButton.style.display = 'block';
    });
    
    playButton.addEventListener('click', () => {
        ticker.style.animationPlayState = 'running';
        playButton.style.display = 'none';
        pauseButton.style.display = 'block';
    });
}

function updateNewsItems() {
    const ticker = document.getElementById('liveNewsTicker');
    ticker.innerHTML = '';
    
    [...liveNews, ...liveNews].forEach(news => {
        const newsSpan = document.createElement('span');
        newsSpan.innerHTML = `${news.text} <small>(${news.time})</small>`;
        ticker.appendChild(newsSpan);
    });
}

// Motivation Banner Functions
function initializeMotivationBanner() {
    const motivationText = document.getElementById('motivationText');
    let currentIndex = 0;
    
    setInterval(() => {
        currentIndex = (currentIndex + 1) % motivationMessages.length;
        updateMotivationText(motivationText, currentIndex);
    }, 10000);
}

function updateMotivationText(element, index) {
    element.style.opacity = '0';
    setTimeout(() => {
        element.textContent = motivationMessages[index];
        element.style.opacity = '1';
    }, 500);
}

// Live Price Updates
function initializeLivePrices() {
    const assets = {
        gold: { min: 1900, max: 1950 },
        silver: { min: 23, max: 25 },
        oil: { min: 75, max: 80 },
        crypto: { min: 44000, max: 46000 }
    };
    
    setInterval(() => {
        Object.entries(assets).forEach(([asset, range]) => {
            updateAssetPrice(asset, range);
        });
    }, 5000);
}

function updateAssetPrice(asset, range) {
    const priceElement = document.querySelector(`.${asset}-price`);
    if (!priceElement) return;
    
    const currentPrice = parseFloat(priceElement.dataset.price || range.min);
    const change = (Math.random() - 0.5) * (range.max - range.min) * 0.01;
    const newPrice = Math.max(range.min, Math.min(range.max, currentPrice + change));
    
    priceElement.dataset.price = newPrice;
    priceElement.textContent = newPrice.toFixed(2);
    priceElement.className = `${asset}-price ${change > 0 ? 'price-up' : 'price-down'}`;
}

// Theme Toggle Functions
function setupThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    document.body.classList.toggle('dark-theme', prefersDark.matches);
    updateThemeIcon(toggle, prefersDark.matches);
    
    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        updateThemeIcon(toggle, document.body.classList.contains('dark-theme'));
    });
    
    prefersDark.addEventListener('change', (e) => {
        document.body.classList.toggle('dark-theme', e.matches);
        updateThemeIcon(toggle, e.matches);
    });
}

function updateThemeIcon(element, isDark) {
    element.textContent = isDark ? '☀️' : '🌙';
    element.setAttribute('aria-label', isDark ? 'تفعيل الوضع المضيء' : 'تفعيل الوضع المظلم');
}

// Statistics Counter Functions
function initializeStatCounter() {
    const stats = document.querySelectorAll('.stat-value');
    const options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseInt(target.textContent.replace(/\D/g, ''));
                animateCounter(target, finalValue);
                observer.unobserve(target);
            }
        });
    }, options);

    stats.forEach(stat => observer.observe(stat));
}

function animateCounter(element, finalValue) {
    let currentValue = 0;
    const duration = 2000;
    const interval = 20;
    const steps = duration / interval;
    const increment = finalValue / steps;

    const counter = setInterval(() => {
        currentValue += increment;
        if (currentValue >= finalValue) {
            element.textContent = finalValue.toLocaleString();
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(currentValue).toLocaleString();
        }
    }, interval);
}

// Testimonials Slider Functions
function initializeTestimonialsSlider() {
    const slider = document.getElementById('testimonialsSlider');
    const slides = slider.querySelectorAll('.testimonial-card');
    const dotsContainer = document.querySelector('.testimonials-dots');
    let currentSlide = 0;

    slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('slider-dot');
        dot.setAttribute('aria-label', `Slide ${index + 1}`);
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    document.getElementById('prevTestimonial').addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlider();
    });

    document.getElementById('nextTestimonial').addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlider();
    });

    function goToSlide(index) {
        currentSlide = index;
        updateSlider();
    }

    function updateSlider() {
        slides.forEach((slide, index) => {
            slide.style.transform = `translateX(${(index - currentSlide) * 100}%)`;
        });
        
        document.querySelectorAll('.slider-dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    updateSlider();
    
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlider();
    }, 5000);
}

// Newsletter Form Functions
function setupNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        showMessage('تم الاشتراك بنجاح في النشرة البريدية', 'success');
        form.reset();
    });
}

function showMessage(message, type = 'info') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);

    setTimeout(() => messageDiv.classList.add('show'), 100);
    setTimeout(() => {
        messageDiv.classList.remove('show');
        setTimeout(() => messageDiv.remove(), 300);
    }, 3000);
}

// Animation Functions
function initializeAnimations() {
    const animatedElements = document.querySelectorAll(
        '.stat-card, .feature-card, .asset-card, .testimonial-card'
    );

    const options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    animatedElements.forEach(element => {
        element.classList.add('pre-animation');
        observer.observe(element);
    });
}