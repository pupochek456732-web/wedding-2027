document.addEventListener('DOMContentLoaded', () => {
    // 1. Задаем целевую дату свадьбы (11 сентября 2027, 14:00)
    const weddingDate = new Date('2027-09-11T14:00:00').getTime();

    // Функция для красивого склонения слов (1 день, 2 дня, 5 дней)
    function declOfNum(number, titles) {
        const cases = [2, 0, 1, 1, 1, 2];
        return titles[(number % 100 > 4 && number % 100 < 20) ? 2 : cases[(number % 10 < 5) ? number % 10 : 5]];
    }

    // 2. Функция обновления таймера
    function updateTimer() {
        const timerContainer = document.querySelector('.timer');
        if (!timerContainer) return;

        const now = new Date().getTime();
        const diff = weddingDate - now;

        if (diff <= 0) {
            timerContainer.innerHTML = '<div class="timer-item" style="padding: 18px 28px;"><span style="font-size: 24px;">Этот счастливый день настал! ♥</span></div>';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (daysEl && hoursEl && minutesEl && secondsEl) {
            daysEl.textContent = String(days).padStart(2, '0');
            hoursEl.textContent = String(hours).padStart(2, '0');
            minutesEl.textContent = String(minutes).padStart(2, '0');
            secondsEl.textContent = String(seconds).padStart(2, '0');

            // Автоматически меняем подписи на правильные окончания
            daysEl.nextElementSibling.textContent = declOfNum(days, ['день', 'дня', 'дней']);
            hoursEl.nextElementSibling.textContent = declOfNum(hours, ['час', 'часа', 'часов']);
            minutesEl.nextElementSibling.textContent = declOfNum(minutes, ['минута', 'минуты', 'минут']);
            secondsEl.nextElementSibling.textContent = declOfNum(seconds, ['секунда', 'секунды', 'секунд']);
        }
    }

    updateTimer();
    setInterval(updateTimer, 1000);
});

// --- ПОКАЗ/СКРЫТИЕ КНОПОК ДОБАВЛЕНИЯ ГОСТЕЙ (+1 / ДЕТИ) ---
const plusOneRadios = document.querySelectorAll('input[name="plusOne"]');
const extraGuestsSection = document.getElementById('extraGuestsSection');

plusOneRadios.forEach(radio => {
    radio.addEventListener('change', function() {
        if (this.value === 'Буду с парой / детьми') {
            extraGuestsSection.style.display = 'block';
        } else {
            extraGuestsSection.style.display = 'none';
        }
    });
});

// --- ДОБАВЛЕНИЕ ВЗРОСЛЫХ И ДЕТЕЙ С ВЫБОРОМ НАПИТКОВ ---
const addAdultBtn = document.getElementById('addAdultBtn');
const addChildBtn = document.getElementById('addChildBtn');
const extraGuestsList = document.getElementById('extraGuestsList');


function createGuestCard(type) {
    const isChild = (type === 'child');

    // 1. Создаем карточку гостя
    const card = document.createElement('div');
    card.className = 'guest-subcard';
    card.dataset.guestType = isChild ? 'Ребёнок' : 'Взрослый';

    // 2. Шапка карточки: поле имени + крестик удаления
    const header = document.createElement('div');
    header.className = 'guest-subcard-header';

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'line-input guest-name-input';
    input.placeholder = isChild ? 'Имя и возраст ребёнка...' : 'Имя и фамилия взрослого...';

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'remove-guest-btn';
    removeBtn.innerHTML = '&times;';
    removeBtn.title = 'Удалить';
    removeBtn.addEventListener('click', () => card.remove());

    header.appendChild(input);
    header.appendChild(removeBtn);
    card.appendChild(header);

    // 3. Блок выбора напитков именно для этого человека
    const drinksTitle = document.createElement('div');
    drinksTitle.className = 'sub-drinks-title';
    drinksTitle.textContent = isChild ? 'Что будет пить ребёнок?' : 'Предпочтения по напиткам:';
    card.appendChild(drinksTitle);

    const drinksList = document.createElement('div');
    drinksList.className = 'sub-drinks-list';

    // Разные наборы напитков для детей и взрослых
    const options = isChild 
        ? ['Сок', 'Лимонад', 'Вода', 'Морс']
        : ['Шампанское', 'Белое вино', 'Красное вино', 'Водка', 'Коньяк', 'Виски', 'Не пьёт'];

    options.forEach(drink => {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = drink;
        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(' ' + drink.toLowerCase()));
        drinksList.appendChild(label);
    });

    card.appendChild(drinksList);
    extraGuestsList.appendChild(card);

    // Автоматически переключаем радио-кнопку на "буду с парой / детьми"
    const withGuestsRadio = document.querySelector('input[name="plusOne"][value="Буду с парой / детьми"]');
    if (withGuestsRadio) withGuestsRadio.checked = true;

    input.focus();
}

if (addAdultBtn) {
    addAdultBtn.addEventListener('click', () => createGuestCard('adult'));
}
if (addChildBtn) {
    addChildBtn.addEventListener('click', () => createGuestCard('child'));
}


// --- ДОБАВЛЕНИЕ ТРЕКОВ ПО КНОПКЕ "+" ---
const addMusicBtn = document.getElementById('addMusicBtn');
const extraMusicList = document.getElementById('extraMusicList');

if (addMusicBtn) {
    addMusicBtn.addEventListener('click', function() {
        const row = document.createElement('div');
        row.className = 'extra-guest-row';

        const input = document.createElement('input');
        input.type = 'text';
        input.name = 'music[]';
        input.className = 'line-input';
        input.placeholder = 'Исполнитель — название песни...';

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'remove-guest-btn';
        removeBtn.innerHTML = '&times;';
        removeBtn.title = 'Удалить';

        removeBtn.addEventListener('click', function() {
            row.remove();
        });

        row.appendChild(input);
        row.appendChild(removeBtn);
        extraMusicList.appendChild(row);
        
        input.focus();
    });
}

// --- ОТПРАВКА АНКЕТЫ В GOOGLE ТАБЛИЦУ ---
const rsvpForm = document.getElementById('rsvpForm');
const formMessage = document.getElementById('formMessage');

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyahlrY8E8O3iMgOU9FJ6aJ6MM2OQ-imYukbbGr6BbfSpcRTkKkoY8lc9XIO9TCajvn/exec';

rsvpForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const submitBtn = rsvpForm.querySelector('.submit-btn');
    submitBtn.textContent = 'Отправляем...';
    submitBtn.disabled = true;

    const formData = new FormData(rsvpForm);

    const drinks = formData.getAll('drinks').join(', ') || 'Не выбрано';
    
    const extraGuests = formData.getAll('extraGuest[]')
        .filter(name => name.trim() !== '')
        .join('; ');

    // Собираем данные по каждому добавленному взрослому и ребёнку
    const guestCards = document.querySelectorAll('.guest-subcard');
    const extraGuestsArray = [];

    guestCards.forEach(card => {
        const type = card.dataset.guestType; // "Взрослый" или "Ребёнок"
        const name = card.querySelector('.guest-name-input').value.trim();
        
        // Собираем отмеченные галочки именно внутри этой карточки
        const checkedDrinks = Array.from(card.querySelectorAll('input[type="checkbox"]:checked'))
            .map(cb => cb.value)
            .join(', ');

        if (name) {
            let info = `${type}: ${name}`;
            if (checkedDrinks) {
                info += ` (${checkedDrinks})`;
            }
            extraGuestsArray.push(info);
        }
    });

    let plusOneText = formData.get('plusOne');
    if (extraGuestsArray.length > 0) {
        plusOneText += ' — ' + extraGuestsArray.join('; ');
    }

    let allergyText = formData.get('allergy');
    if (formData.get('allergyText').trim() !== '') {
        allergyText += ' (' + formData.get('allergyText').trim() + ')';
    }

    const allTracks = [
        ...formData.getAll('music[]'),
        ...formData.getAll('music')
    ].filter(track => track && track.trim() !== '');

    const musicList = allTracks.join('; ') || 'Нет';

    const payload = {
        guestName: formData.get('guestName'),
        attendance: formData.get('attendance'),
        drinks: drinks,
        plusOne: plusOneText,
        allergy: allergyText,
        music: musicList
    };

    try {
        await fetch(SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        formMessage.style.display = 'block';
        rsvpForm.reset();
        extraGuestsList.innerHTML = '';
        extraMusicList.innerHTML = '';
    } catch (error) {
        alert('Не удалось отправить анкету. Проверьте интернет и попробуйте ещё раз.');
    } finally {
        submitBtn.textContent = 'Отправить анкету';
        submitBtn.disabled = false;
    }
});

// --- СКРЫТИЕ ЛИШНИХ ВОПРОСОВ В ЗАВИСИМОСТИ ОТ ПРИСУТСТВИЯ ---
const attendanceRadios = document.querySelectorAll('input[name="attendance"]');
const attendingDetails = document.getElementById('attendingDetails');
const laterNote = document.getElementById('laterNote');
const submitBtn = document.getElementById('submitBtn');

attendanceRadios.forEach(radio => {
    radio.addEventListener('change', function() {
        if (this.value === 'Буду') {
            attendingDetails.style.display = 'block';
            laterNote.style.display = 'none';
            submitBtn.textContent = 'Отправить анкету';
        } else if (this.value === 'Дам ответ позже') {
            attendingDetails.style.display = 'none';
            laterNote.style.display = 'block';
            submitBtn.textContent = 'Отправить ответ';
        } else {
            // Если выбрано "К сожалению, не получится"
            attendingDetails.style.display = 'none';
            laterNote.style.display = 'none';
            submitBtn.textContent = 'Отправить ответ';
        }
    });
});

// --- ЗАЩИТА ПАРОЛЕМ ЧЕРЕЗ КАЛЕНДАРЬ (ШИФРОВАНИЕ SHA-256) ---
// Вставьте сюда ваши длинные хэши, полученные в консоли браузера
const VALID_HASHES = [
    'bc69382cdfd50ade6708457dd03c06daead64262aa2b55b66742535aa2747747', // Дата рождения жениха
    '12d7a6daac5145328b138b456dc03c4e71d12e8597953ac3ae6ce5ccae2078a4'  // Дата рождения невесты
];

const passwordOverlay = document.getElementById('passwordOverlay');
const passwordInput = document.getElementById('sitePasswordInput');
const unlockBtn = document.getElementById('unlockBtn');
const passwordError = document.getElementById('passwordError');

// Функция, которая превращает выбранную гостем дату в шифр SHA-256
async function getSha256(str) {
    const encoder = new TextEncoder();
    const data = encoder.encode(str);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Если гость уже проходил проверку на этом телефоне ранее, пускаем сразу
if (localStorage.getItem('weddingUnlocked') === 'true') {
    passwordOverlay.style.display = 'none';
}

async function checkPassword() {
    if (!passwordInput.value) return; // Если дату не выбрали, ничего не делаем

    // Шифруем то, что выбрал гость, и сравниваем с нашими эталонами
    const enteredHash = await getSha256(passwordInput.value);

    if (VALID_HASHES.includes(enteredHash)) {
        passwordOverlay.style.display = 'none';
        localStorage.setItem('weddingUnlocked', 'true');
    } else {
        passwordError.style.display = 'block';
    }
}

if (unlockBtn) {
    unlockBtn.addEventListener('click', checkPassword);
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkPassword();
    });
}

// --- ЗАПУСК ЗВУКА (ТИШЕ) И ГИФКИ ПО КНОПКЕ ---
const prikolBtn = document.getElementById('prikolBtn');
const prikolAudio = document.getElementById('prikolAudio');
const flyingGif = document.getElementById('flyingGif');
let gifTimer;

if (prikolBtn) {
    prikolBtn.addEventListener('click', function() {
        // 1. Запускаем звук на комфортной громкости
        if (prikolAudio) {
            prikolAudio.volume = 0.2; // <-- Меняй это число: 0.1 (очень тихо), 0.3 (30%), 0.5 (половина), 1.0 (максимум)
            prikolAudio.currentTime = 0;
            prikolAudio.play();
        }

        // 2. Показываем гифку с первого кадра
        if (flyingGif) {
            const currentSrc = flyingGif.src;
            flyingGif.src = '';
            flyingGif.src = currentSrc;
            
            flyingGif.classList.add('show');

            clearTimeout(gifTimer);
            gifTimer = setTimeout(function() {
                flyingGif.classList.remove('show');
            }, 2000);
        }
    });
}

