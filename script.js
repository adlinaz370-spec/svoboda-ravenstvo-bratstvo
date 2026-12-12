// Массив с данными о событиях
const events = [
    {
        title: "Взятие Бастилии",
        date: "14 июля 1789 года",
        desc: "Парижская толпа штурмом взяла крепость Бастилию, которая была символом королевской тирании. С этого дня началась Великая французская революция. Король Людовик XVI записал в дневнике: 'Ничего'."
    },
    {
        title: "Вареннский кризис",
        date: "Июнь 1791 года",
        desc: "Людовик XVI и его семья попытались сбежать из Парижа, переодевшись слугами. Их поймали в городе Варенн. Это окончательно подорвало доверие народа к королю и показало, что он предатель."
    },
    {
        title: "Казнь Людовика XVI",
        date: "21 января 1793 года",
        desc: "Король был признан виновным в измене и казнен на гильотине на площади Революции. Толпа кричала 'Да здравствует Республика!', когда его голова упала в корзину. Европа была в шоке."
    },
    {
        title: "Приход Наполеона к власти",
        date: "9 ноября 1799 года",
        desc: "Генерал Наполеон Бонапарт совершил государственный переворот (18 брюмера) и сверг Директорию. Революция закончилась, началась эпоха Наполеоновских войн. 'Свобода, равенство, братство' сменились на 'Свобода, равенство, собственность'."
    }
];

// Получаем элементы со страницы
const points = document.querySelectorAll('.timeline-point');
const titleEl = document.getElementById('event-title');
const dateEl = document.getElementById('event-date');
const descEl = document.getElementById('event-desc');
const cardEl = document.getElementById('event-card');

// Функция для обновления карточки
function showEvent(index) {
    const event = events[index];
    
    // Небольшая анимация исчезновения
    cardEl.style.opacity = 0;
    
    setTimeout(() => {
        titleEl.textContent = event.title;
        dateEl.textContent = event.date;
        descEl.textContent = event.desc;
        
        // Анимация появления
        cardEl.style.opacity = 1;
    }, 200);
}

// Добавляем обработчик клика на каждую точку
points.forEach(point => {
    point.addEventListener('click', () => {
        const id = point.getAttribute('data-id');
        showEvent(id);
    });
});
