// Основная инициализация при загрузке страницы 
document.addEventListener('DOMContentLoaded', function() {
    console.log('Скрипт загружен');
   
    // Плавная прокрутка с учетом фиксированного заголовка
    initSmoothScroll();
   
    // Инициализация выпадающих списков
    initDropdowns();
   
    // Инициализация фильтрации нормативной базы
    initNormativeFilter();
   
    // Инициализация калькулятора доставки
    initDeliveryCalculator();
});
 
// Плавная прокрутка
function initSmoothScroll() {
    const anchors = document.querySelectorAll('a[href^="#"]');
    console.log('Найдено якорей:', anchors.length);
   
    anchors.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
           
            const targetElement = document.querySelector(targetId + '-content');
            if (targetElement) {
                const header = document.querySelector('.main-header');
                const headerHeight = header ? header.offsetHeight : 0;
                const offsetTop = targetElement.offsetTop - headerHeight - 20;
               
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}
 
// Выпадающие списки
function initDropdowns() {
    document.addEventListener('click', function(e) {
        const dropdowns = document.querySelectorAll('.dropdown');
        dropdowns.forEach(dropdown => {
            const dropdownContent = dropdown.querySelector('.dropdown-content');
            if (dropdownContent && !dropdown.contains(e.target)) {
                dropdownContent.style.display = 'none';
            }
        });
    });
 
    const dropdownButtons = document.querySelectorAll('.dropbtn');
    console.log('Найдено выпадающих кнопок:', dropdownButtons.length);
   
    dropdownButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const dropdownContent = this.nextElementSibling;
            const allDropdowns = document.querySelectorAll('.dropdown-content');
           
            allDropdowns.forEach(content => {
                if (content !== dropdownContent) {
                    content.style.display = 'none';
                }
            });
           
            if (dropdownContent.style.display === 'block') {
                dropdownContent.style.display = 'none';
            } else {
                dropdownContent.style.display = 'block';
            }
        });
    });
 
    const dropdownLinks = document.querySelectorAll('.dropdown-content a');
    dropdownLinks.forEach(link => {
        link.addEventListener('click', function() {
            this.closest('.dropdown-content').style.display = 'none';
        });
    });
}
 
// Фильтрация нормативной базы
function initNormativeFilter() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const documentCards = document.querySelectorAll('.document-card');
   
    console.log('Кнопки категорий:', categoryButtons.length);
    console.log('Карточки документов:', documentCards.length);
   
    if (categoryButtons.length === 0 || documentCards.length === 0) {
        console.log('Элементы нормативной базы не найдены');
        return;
    }
   
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('Клик по кнопке:', this.textContent);
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
           
            const selectedCategory = this.getAttribute('data-category');
            console.log('Выбрана категория:', selectedCategory);
           
            documentCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (selectedCategory === 'all' || cardCategory === selectedCategory) {
                    card.style.display = 'flex';
                    card.style.opacity = '1';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
   
    console.log('Фильтрация нормативной базы инициализирована'); }
 
// Простой FAQ аккордеон
document.addEventListener('DOMContentLoaded', function() {
    const faqButtons = document.querySelectorAll('.faq-btn');
   
    faqButtons.forEach(button => {
        button.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('.faq-icon');
           
            this.classList.toggle('active');
            answer.classList.toggle('open');
           
            if (this.classList.contains('active')) {
                icon.textContent = '−';
            } else {
                icon.textContent = '+';
            }
        });
    });
});
 
// Дополнительный обработчик для контейнерного отдела 
document.addEventListener('DOMContentLoaded', function() {
    const containerLink = document.querySelector('a[href="#container"]');
   
    if (containerLink) {
        containerLink.addEventListener('click', function(e) {
            e.preventDefault();
            const targetElement = document.querySelector('#container');
            if (targetElement) {
                const header = document.querySelector('.main-header');
                const headerHeight = header ? header.offsetHeight : 0;
                const offsetTop = targetElement.offsetTop - headerHeight;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
});
 
// ========== КАЛЬКУЛЯТОР РЕЧНОЙ ДОСТАВКИ (С УЧЁТОМ ТЕЧЕНИЯ) ========== // Все пункты по реке Енисей (км от Красноярска) 
const riverPoints = [
    { name: "Красноярск", km: 0 },
    { name: "Ермолаево", km: 35 },
    { name: "Атаманово", km: 87 },
    { name: "Кононово", km: 102 },
    { name: "Павловщина", km: 139 },
    { name: "Юксеево", km: 157 },
    { name: "Предивинск", km: 184 },
    { name: "Язаевка", km: 219 },
    { name: "Порог", km: 235 },
    { name: "Галанино", km: 257 },
    { name: "Казачинское", km: 265 },
    { name: "Курбатово", km: 272 },
    { name: "Захаровка", km: 277 },
    { name: "Новокаргино", km: 321 },
    { name: "Стрелка", km: 330 },
    { name: "Абалаково", km: 350 },
    { name: "Лесосибирск", km: 375 },
    { name: "Новоенисейск", km: 379 },
    { name: "Верхнепашино", km: 399 },
    { name: "Епишино", km: 408 },
    { name: "Енисейск", km: 413 },
    { name: "Еркалово", km: 419 },
    { name: "Усть-Кемь", km: 424 },
    { name: "Подтесово", km: 432 },
    { name: "Погодаево", km: 443 },
    { name: "Анциферово", km: 484 },
    { name: "Усть-Пит", km: 504 },
    { name: "Шишмарево", km: 516 },
    { name: "Колмогорово", km: 550 },
    { name: "Назимово", km: 587 },
    { name: "Новоназимово", km: 595 },
    { name: "Сергеево", km: 605 },
    { name: "Нижнешадрино", km: 638 },
    { name: "Фомка", km: 653 },
    { name: "Ярцево", km: 685 },
    { name: "Кривляк", km: 698 },
    { name: "Никулино", km: 717 },
    { name: "Зотино", km: 780 },
    { name: "Ворогово", km: 795 },
    { name: "Бор", km: 889 },
    { name: "Сумароково", km: 916 },
    { name: "Лебедь (быв. селение)", km: 980 },
    { name: "Мирное", km: 1004 },
    { name: "Бахта", km: 1023 },
    { name: "Верхнеимбатск", km: 1122 },
    { name: "Алинское", km: 1147 },
    { name: "Сургутиха", km: 1223 },
    { name: "Верещагино", km: 1272 },
    { name: "Бакланиха", km: 1295 },
    { name: "Татарск", km: 1331 },
    { name: "Костино", km: 1399 },
    { name: "Туруханск", km: 1450 },
    { name: "Селиваниха", km: 1466 },
    { name: "Горошиха", km: 1562 },
    { name: "Курейка", km: 1580 },
    { name: "Игарка", km: 1748 },
    { name: "Прилуки (подбаза Ванкорнефти)", km: 1757 },
    { name: "Потапово", km: 1895 },
    { name: "Дудинка", km: 1989 },
    { name: "Усть-Порт", km: 2099 },
    { name: "Караул", km: 2167 },
    { name: "Байкаловск", km: 2263 },
    { name: "Ладыгин Яр", km: 2283 },
    { name: "Воронцово", km: 2390 },
    { name: "Диксон", km: 2668 }
];
 
function getKmByName(name) {
    const point = riverPoints.find(p => p.name === name);
    return point ? point.km : null;
}
 
// Новые скорости с учётом течения
const speedWithCurrent = { 'standard': 400, 'heavy': 235 }; 
const speedAgainstCurrent = { 'standard': 285, 'heavy': 155 }; 
const speedNames = { 'standard': 'Самоходный', 'heavy': 'Несамоходный' };
 
function calculateTravelTime(from, to, cargoType) {
    const kmFrom = getKmByName(from);
    const kmTo = getKmByName(to);
    if (kmFrom === null || kmTo === null) return null;
    const distance = Math.abs(kmFrom - kmTo);
    const isUpstream = (kmTo < kmFrom); // против течения, если километраж уменьшается
    const speed = isUpstream ? speedAgainstCurrent[cargoType] : speedWithCurrent[cargoType];
    const days = Math.ceil(distance / speed);
    return { distance: distance, days: days, speed: speed }; }
 
function getDaysWord(days) {
    if (days % 10 === 1 && days % 100 !== 11) return 'день';
    if (days % 10 >= 2 && days % 10 <= 4 && (days % 100 < 10 || days % 100 >= 20)) return 'дня';
    return 'дней';
}
 
// Заполнение выпадающих списков портов (только для времени доставки) 
function fillPortSelects() {
    const selectIds = ['fromPort', 'toPort'];
    selectIds.forEach(id => {
        const select = document.getElementById(id);
        if (select) {
            const oldValue = select.value;
            select.innerHTML = '<option value="">Выберите порт</option>';
            riverPoints.forEach(point => {
                const option = document.createElement('option');
                option.value = point.name;
                option.textContent = point.name;
                select.appendChild(option);
            });
            if (oldValue && riverPoints.some(p => p.name === oldValue)) {
                select.value = oldValue;
            }
        }
    });
}
 
// Инициализация калькулятора времени доставки 
function initDeliveryCalculator() {
    fillPortSelects();
 
    const calcTimeBtn = document.getElementById('calcTimeBtn');
    const fromPort = document.getElementById('fromPort');
    const toPort = document.getElementById('toPort');
    const cargoType = document.getElementById('cargoType');
    const timeResult = document.getElementById('timeResult');
    const deliveryTime = document.getElementById('deliveryTime');
    const deliveryDetail = document.getElementById('deliveryDetail');
    const deliveryNote = document.getElementById('deliveryNote');
 
    if (calcTimeBtn) {
        calcTimeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const fromVal = fromPort.value;
            const toVal = toPort.value;
            const cargoVal = cargoType ? cargoType.value : 'standard';
 
            if (!fromVal || !toVal) {
                alert('Выберите порт отправления и назначения');
                return;
            }
            if (fromVal === toVal) {
                alert('Порты не могут совпадать');
                return;
            }
 
            const result = calculateTravelTime(fromVal, toVal, cargoVal);
            if (!result) {
                alert('Расстояние не найдено');
                return;
            }
 
            const speedType = speedNames[cargoVal];
            deliveryTime.textContent = `${result.days} ${getDaysWord(result.days)}`;
            deliveryDetail.textContent = `Расстояние: ${result.distance} км `;
            deliveryNote.textContent = `${speedType} | Учитывайте погодные условия`;
            timeResult.style.display = 'block';
 
            // Отладка (можно удалить)
            console.log(`${fromVal} → ${toVal}: ${result.distance} км, скорость ${result.speed} км/день = ${result.days} дней`);
        });
    }
}