// ===== МОБИЛЬНОЕ МЕНЮ =====
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
    nav.classList.toggle('active');
    burger.classList.toggle('active');
});

// Закрывать меню при клике на ссылку
document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        burger.classList.remove('active');
    });
});

// ===== АНИМАЦИИ ПРИ СКРОЛЛЕ (Intersection Observer) =====
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ===== КАЛЛИГРАФИЧЕСКИЙ ТЕКСТ (РИСУЕТСЯ) =====
const drawingText = document.querySelector('.drawing-text');
if (drawingText) {
    const drawingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                drawingObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    drawingObserver.observe(drawingText);
}

// ===== СЧЕТЧИКИ =====
const counters = document.querySelectorAll('[data-counter]');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseInt(counter.getAttribute('data-counter'));
            const duration = 2000;
            const step = Math.max(1, Math.floor(target / 60));
            let current = 0;
            
            const updateCounter = () => {
                current += step;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = current;
                }
            };
            
            const timer = setInterval(updateCounter, 30);
            counterObserver.unobserve(counter);
        }
    });
}, {
    threshold: 0.5
});

counters.forEach(counter => counterObserver.observe(counter));

// ===== ПЛАВНАЯ ПРОКРУТКА ДЛЯ ЯКОРНЫХ ССЫЛОК =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// ===== ФИКСИРОВАННАЯ ШАПКА ПРИ СКРОЛЛЕ =====
const header = document.getElementById('header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
    } else {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
        header.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// ===== ВАЛИДАЦИЯ ФОРМЫ БРОНИРОВАНИЯ =====
const bookingForm = document.getElementById('bookingForm');
const bookingSuccess = document.getElementById('bookingSuccess');
const bookingReset = document.getElementById('bookingReset');

// Маска для телефона (простая)
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.startsWith('7') || value.startsWith('8')) {
        value = value.substring(1);
    }
    if (value.length > 10) value = value.substring(0, 10);
    
    let formatted = '';
    if (value.length > 0) {
        formatted = '+7 (';
        if (value.length > 0) formatted += value.substring(0, 3);
        if (value.length >= 4) formatted += ') ' + value.substring(3, 6);
        if (value.length >= 7) formatted += '-' + value.substring(6, 8);
        if (value.length >= 9) formatted += '-' + value.substring(8, 10);
    }
    e.target.value = formatted;
});

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    // Валидация имени
    const nameInput = document.getElementById('name');
    const nameError = document.getElementById('nameError');
    if (nameInput.value.trim().length < 2) {
        nameInput.parentElement.classList.add('error');
        nameError.textContent = 'Пожалуйста, укажите имя (минимум 2 символа)';
        isValid = false;
    } else {
        nameInput.parentElement.classList.remove('error');
    }
    
    // Валидация телефона
    const phoneError = document.getElementById('phoneError');
    const phoneDigits = phoneInput.value.replace(/\D/g, '');
    if (phoneDigits.length < 11) {
        phoneInput.parentElement.classList.add('error');
        phoneError.textContent = 'Введите полный номер телефона';
        isValid = false;
    } else {
        phoneInput.parentElement.classList.remove('error');
    }
    
    // Валидация дат
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    const checkinError = document.getElementById('checkinError');
    const checkoutError = document.getElementById('checkoutError');
    
    const today = new Date();
    today.setHours(0,0,0,0);
    
    if (!checkinInput.value) {
        checkinInput.parentElement.classList.add('error');
        checkinError.textContent = 'Выберите дату заезда';
        isValid = false;
    } else {
        const checkinDate = new Date(checkinInput.value);
        if (checkinDate < today) {
            checkinInput.parentElement.classList.add('error');
            checkinError.textContent = 'Дата заезда не может быть в прошлом';
            isValid = false;
        } else {
            checkinInput.parentElement.classList.remove('error');
        }
    }
    
    if (!checkoutInput.value) {
        checkoutInput.parentElement.classList.add('error');
        checkoutError.textContent = 'Выберите дату выезда';
        isValid = false;
    } else {
        const checkoutDate = new Date(checkoutInput.value);
        const checkinDate = checkinInput.value ? new Date(checkinInput.value) : null;
        if (checkinDate && checkoutDate <= checkinDate) {
            checkoutInput.parentElement.classList.add('error');
            checkoutError.textContent = 'Дата выезда должна быть позже даты заезда';
            isValid = false;
        } else {
            checkoutInput.parentElement.classList.remove('error');
        }
    }
    
    // Валидация типа номера
    const roomTypeInput = document.getElementById('roomType');
    const roomTypeError = document.getElementById('roomTypeError');
    if (!roomTypeInput.value) {
        roomTypeInput.parentElement.classList.add('error');
        roomTypeError.textContent = 'Выберите тип номера';
        isValid = false;
    } else {
        roomTypeInput.parentElement.classList.remove('error');
    }
    
    // Валидация количества гостей
    const guestsInput = document.getElementById('guests');
    const guestsError = document.getElementById('guestsError');
    if (!guestsInput.value) {
        guestsInput.parentElement.classList.add('error');
        guestsError.textContent = 'Укажите количество гостей';
        isValid = false;
    } else {
        guestsInput.parentElement.classList.remove('error');
    }
    
    if (isValid) {
        // Показываем экран успеха
        bookingForm.style.display = 'none';
        bookingSuccess.style.display = 'block';
        
        // Здесь можно добавить отправку данных на сервер (AJAX)
        console.log('Форма отправлена:', {
            name: nameInput.value,
            phone: phoneInput.value,
            checkin: checkinInput.value,
            checkout: checkoutInput.value,
            roomType: roomTypeInput.value,
            guests: guestsInput.value,
            comments: document.getElementById('comments').value
        });
    }
});

// Сброс формы
bookingReset.addEventListener('click', () => {
    bookingForm.reset();
    bookingForm.style.display = 'block';
    bookingSuccess.style.display = 'none';
    
    // Убираем все ошибки
    document.querySelectorAll('.booking__field').forEach(field => {
        field.classList.remove('error');
    });
});

// ===== ПРЕДЗАПОЛНЕНИЕ ФОРМЫ ПРИ КЛИКЕ НА КНОПКИ "ЗАБРОНИРОВАТЬ" =====
document.querySelectorAll('.room-card a[href="#booking"]').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Определяем тип номера из карточки
        const roomCard = this.closest('.room-card');
        const roomTitle = roomCard.querySelector('.room-card__title').textContent.trim();
        const roomTypeSelect = document.getElementById('roomType');
        
        // Сопоставляем название с value
        let roomValue = '';
        if (roomTitle === 'Стандарт') roomValue = 'standard';
        else if (roomTitle === 'Полулюкс') roomValue = 'semilux';
        else if (roomTitle === 'Люкс') roomValue = 'lux';
        
        if (roomValue) {
            roomTypeSelect.value = roomValue;
        }
        
        // Плавно прокручиваем к форме
        const bookingSection = document.getElementById('booking');
        window.scrollTo({
            top: bookingSection.offsetTop - 60,
            behavior: 'smooth'
        });
    });
});