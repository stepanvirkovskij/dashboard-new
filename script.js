// === ТЁМНАЯ ТЕМА ===
const кнопкаТемы = document.getElementById('themeToggle');

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
}

кнопкаТемы.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.removeItem('theme');
  }
});

// === СОВЕТ ПЛОВЦУ ===
const советЭлемент = document.getElementById('советЭлемент');
const кнопкаНовыйСовет = document.getElementById('кнопкаНовыйСовет');

const советыПловца = [
  "Сегодня фокус на технике дыхания.",
  "Плыви медленно, но с полной концентрацией.",
  "Не забудь про сауну после тренировки — восстановление важно!",
  "Каждый гребок — ближе к 25 км."
];

function датьСовет() {
  const индекс = Math.floor(Math.random() * советыПловца.length);
  советЭлемент.textContent = `"${советыПловца[индекс]}"`;
}

датьСовет();
кнопкаНовыйСовет.addEventListener('click', датьСовет);

// === ЦИТАТА ДНЯ ===
const цитатаЭлемент = document.getElementById('цитатаЭлемент');
const кнопкаЦитата = document.getElementById('кнопкаЦитата');

const цитаты = [
  "Код, как плавание: сначала трудно, потом — стихия.",
  "Маленькие шаги каждый день — большой результат через год."
];

function датьЦитату() {
  const индекс = Math.floor(Math.random() * цитаты.length);
  цитатаЭлемент.textContent = `"${цитаты[индекс]}"`;
}

датьЦитату();
кнопкаЦитата.addEventListener('click', датьЦитату);

// === TODO LIST ===
const формаЗадач = document.getElementById('формаЗадач');
const полеЗадачи = document.getElementById('полеЗадачи');
const списокЗадач = document.getElementById('списокЗадач');

let задачи = JSON.parse(localStorage.getItem('задачи')) || [];

function сохранитьИОбновить() {
  localStorage.setItem('задачи', JSON.stringify(задачи));
  отрисоватьЗадачи();
}

function отрисоватьЗадачи() {
  списокЗадач.innerHTML = '';
  задачи.forEach((задача, индекс) => {
    const элемент = document.createElement('li');
    
    const чекбокс = document.createElement('input');
    чекбокс.type = 'checkbox';
    чекбокс.checked = задача.выполнено;
    чекбокс.addEventListener('change', () => {
      задача.выполнено = чекбокс.checked;
      сохранитьИОбновить();
    });
    
    const текст = document.createElement('span');
    текст.textContent = задача.текст;
    if (задача.выполнено) {
      текст.classList.add('completed');
    }
    
    const кнопкаУдалить = document.createElement('button');
    кнопкаУдалить.textContent = 'Удалить';
    кнопкаУдалить.classList.add('delete-btn');
    кнопкаУдалить.addEventListener('click', () => {
      задачи.splice(индекс, 1);
      сохранитьИОбновить();
    });
    
    элемент.appendChild(чекбокс);
    элемент.appendChild(текст);
    элемент.appendChild(кнопкаУдалить);
    списокЗадач.appendChild(элемент);
  });
}

формаЗадач.addEventListener('submit', (событие) => {
  событие.preventDefault();
  const текст = полеЗадачи.value.trim();
  if (!текст) return;
  
  задачи.push({ текст, выполнено: false });
  полеЗадачи.value = '';
  сохранитьИОбновить();
});

отрисоватьЗадачи();

// === ПОГОДА ===
const погодаЭлемент = document.getElementById('погодаЭлемент');

const широта = 55.84;
const долгота = 38.44;

async function загрузитьПогоду() {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${широта}&longitude=${долгота}&current=temperature_2m,weather_code&timezone=Europe/Moscow`;
    const ответ = await fetch(url);
    const данные = await ответ.json();
    const температура = данные.current.temperature_2m;
    const кодПогоды = данные.current.weather_code;

    let описание;
    if (кодПогоды === 0) описание = "Ясно";
    else if (кодПогоды >= 1 && кодПогоды <= 3) описание = "Переменная облачность";
    else if (кодПогоды >= 45 && кодПогоды <= 48) описание = "Туман";
    else if (кодПогоды >= 51 && кодПогоды <= 57) описание = "Морось";
    else if (кодПогоды >= 61 && кодПогоды <= 67) описание = "Дождь";
    else if (кодПогоды >= 71 && кодПогоды <= 77) описание = "Снег";
    else if (кодПогоды >= 80 && кодПогоды <= 82) описание = "Ливень";
    else описание = "Погода";

    погодаЭлемент.textContent = `${описание}, ${температура}°C`;
  } catch (ошибка) {
    погодаЭлемент.textContent = "Не удалось загрузить погоду 😕";
  }
}

загрузитьПогоду();

// === КУРС ДОЛЛАРА ===
const курсЭлемент = document.getElementById('курсЭлемент');

async function загрузитьКурс() {
  try {
    const url = 'https://corsproxy.io/?https://www.cbr-xml-daily.ru/daily_json.js';
    const ответ = await fetch(url);
    const данные = await ответ.json();
    const курсДоллара = данные.Valute.USD.Value;
    const форматированныйКурс = курсДоллара.toLocaleString('ru-RU', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    курсЭлемент.textContent = `1 USD = ${форматированныйКурс} ₽`;
  } catch (ошибка) {
    курсЭлемент.textContent = "Не удалось загрузить курс 😕";
  }
}

загрузитьКурс();