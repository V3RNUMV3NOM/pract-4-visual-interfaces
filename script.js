// Використовуємо подію DOMContentLoaded, щоб переконатися, що HTML повністю завантажений
document.addEventListener('DOMContentLoaded', () => {
    
    // Отримання посилань на DOM-елементи
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const errorBox = document.getElementById('error-message');
    const successBox = document.getElementById('success-message');
    const requestsList = document.getElementById('requests-list');
    const tryFreeBtn = document.getElementById('try-free-btn');

    // 1. Подія 'click': Плавний скрол до форми при кліку на головну кнопку
    tryFreeBtn.addEventListener('click', (event) => {
        event.preventDefault();
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });

    // 2. Подія 'input': Зняття стану помилки під час введення тексту користувачем
    const inputs = [nameInput, emailInput, messageInput];
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            input.classList.remove('input-error');
            errorBox.style.display = 'none';
            successBox.style.display = 'none';
        });
    });

    // 3. Подія 'submit': Валідація та динамічне оновлення DOM
    form.addEventListener('submit', (event) => {
        // Запобігання стандартному перезавантаженню сторінки
        event.preventDefault();

        // Очищення попередніх повідомлень
        errorBox.style.display = 'none';
        successBox.style.display = 'none';
        inputs.forEach(input => input.classList.remove('input-error'));

        const nameValue = nameInput.value.trim();
        const emailValue = emailInput.value.trim();
        const messageValue = messageInput.value.trim();

        // Валідація 1: Перевірка заповненості всіх полів
        if (!nameValue || !emailValue || !messageValue) {
            showError('Будь ласка, заповніть всі поля.');
            if (!nameValue) nameInput.classList.add('input-error');
            if (!emailValue) emailInput.classList.add('input-error');
            if (!messageValue) messageInput.classList.add('input-error');
            return;
        }

        // Валідація 2: Перевірка формату email за допомогою регулярного виразу
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailValue)) {
            showError('Введено некоректний формат email адреси.');
            emailInput.classList.add('input-error');
            return;
        }

        // Якщо валідація успішна:
        
        // Відображаємо повідомлення про успіх
        successBox.textContent = 'Дякуємо! Ваша заявка успішно відправлена.';
        successBox.style.display = 'block';

        // Динамічне створення та додавання нового елемента в DOM
        const newCard = document.createElement('div');
        newCard.classList.add('card');
        
        // Шаблонізація контенту картки
        newCard.innerHTML = `
            <div class="card-icon" style="background-color: #4CAF50;"></div>
            <h3>${nameValue}</h3>
            <p style="font-size: 0.9em; color: #888;">${emailValue}</p>
            <p>${messageValue}</p>
        `;
        
        // Додаємо картку у контейнер
        requestsList.appendChild(newCard);

        // Очищуємо форму
        form.reset();
    });

    // Допоміжна функція для виведення помилок
    function showError(message) {
        errorBox.textContent = message;
        errorBox.style.display = 'block';
    }
});