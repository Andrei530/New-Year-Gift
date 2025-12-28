document.addEventListener('DOMContentLoaded', function() {
    // Конфигурация подарков (только названия и иконки)
    const gifts = [
        {
            title: "Бассейн/СПА на двоих",
            icon: "🏊‍♀️",
            color: "#40E0D0"
        },
        {
            title: "Поход в магазин за красивой посудой",
            icon: "🍽️",
            color: "#FF6347"
        },
        {
            title: "Поход в магазин за пижамой/ночнушкой/нижним бельем",
            icon: "👗",
            color: "#FF69B4"
        }
    ];

    // Элементы DOM
    const wheel = document.getElementById('wheel');
    const spinButton = document.getElementById('spinButton');
    const spinAgainButton = document.getElementById('spinAgainButton');
    const resultContainer = document.getElementById('resultContainer');
    const giftTitle = document.getElementById('giftTitle');
    const giftIcon = document.getElementById('giftIcon');
    const spinCountElement = document.getElementById('spinCount');
    const spinSound = document.getElementById('spinSound');
    const winSound = document.getElementById('winSound');

    // Переменные состояния
    let isSpinning = false;
    let spinCount = 0;
    let currentRotation = 0;
    let lastGiftIndex = -1;

    // Создание секторов барабана
    function createWheelSections() {
        wheel.innerHTML = '';
        const sectionsCount = 12; // 12 секторов для плавного вращения
        
        for (let i = 0; i < sectionsCount; i++) {
            const section = document.createElement('div');
            section.className = 'wheel-section';
            
            // Чередование цветов для разноцветного эффекта
            const hue = (i * 30) % 360;
            section.style.backgroundColor = `hsl(${hue}, 70%, 50%)`;
            section.style.transform = `rotate(${i * (360 / sectionsCount)}deg)`;
            
            const content = document.createElement('div');
            content.className = 'wheel-section-content';
            
            // Добавляем иконки подарков на сектора
            const giftIndex = i % gifts.length;
            content.innerHTML = gifts[giftIndex].icon;
            content.style.color = gifts[giftIndex].color;
            
            section.appendChild(content);
            wheel.appendChild(section);
        }
    }

    // Вращение барабана
    function spinWheel() {
        if (isSpinning) return;
        
        isSpinning = true;
        spinButton.disabled = true;
        
        // Выбор случайного подарка (стараемся не повторять предыдущий)
        let giftIndex;
        do {
            giftIndex = Math.floor(Math.random() * gifts.length);
        } while (gifts.length > 1 && giftIndex === lastGiftIndex && Math.random() > 0.3);
        
        lastGiftIndex = giftIndex;
        
        // Расчет угла вращения (ВСЕГДА одинаковое количество вращений)
        const sectionsCount = 12;
        const targetSection = giftIndex * (sectionsCount / gifts.length) + Math.floor(Math.random() * (sectionsCount / gifts.length));
        const extraRotations = 5; // Количество полных оборотов (одинаково каждый раз)
        const targetRotation = currentRotation + (extraRotations * 360) + (targetSection * (360 / sectionsCount));
        
        // Звук вращения
        spinSound.currentTime = 0;
        spinSound.play();
        
        // Анимация вращения (одинаковая скорость каждый раз)
        wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.21, 0.99)';
        wheel.style.transform = `rotate(${targetRotation}deg)`;
        
        // Обновление счетчика
        spinCount++;
        spinCountElement.textContent = spinCount;
        
        // Показ результата после вращения
        setTimeout(() => {
            showResult(giftIndex);
            currentRotation = targetRotation % 360;
            isSpinning = false;
            spinButton.disabled = false;
            winSound.play();
        }, 4000);
    }

    // Показ результата (только название и иконка)
    function showResult(giftIndex) {
        const gift = gifts[giftIndex];
        
        giftTitle.textContent = gift.title;
        giftIcon.textContent = gift.icon;
        giftIcon.style.color = gift.color;
        
        resultContainer.classList.remove('hidden');
        
        // Плавная прокрутка к результату
        resultContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // Сброс и повторное вращение
    function resetAndSpinAgain() {
        resultContainer.classList.add('hidden');
        
        // Небольшая задержка перед новым вращением
        setTimeout(() => {
            spinWheel();
        }, 300);
    }

    // Инициализация
    function init() {
        createWheelSections();
        
        // Начальная анимация барабана
        setTimeout(() => {
            wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.21, 0.99)';
        }, 100);
        
        // Обработчики событий
        spinButton.addEventListener('click', spinWheel);
        spinAgainButton.addEventListener('click', resetAndSpinAgain);
        
        // Анимация снежинок
        animateSnowflakes();
        
        // Изначальная позиция барабана (небольшой наклон для красоты)
        wheel.style.transform = 'rotate(15deg)';
    }

    // Анимация снежинок
    function animateSnowflakes() {
        const snowflakes = document.querySelectorAll('.snowflake');
        snowflakes.forEach((flake, index) => {
            flake.style.animationDuration = `${8 + Math.random() * 7}s`;
            flake.style.animationDelay = `${Math.random() * 5}s`;
            flake.style.left = `${Math.random() * 100}%`;
        });
    }

    // Запуск инициализации
    init();
});