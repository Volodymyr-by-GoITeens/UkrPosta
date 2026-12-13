const heroForm = document.querySelector('.hero__form');
const heroInput = document.querySelector('.hero__input');
const heroButtons = document.querySelectorAll('.hero__button');

const heroMessage = document.createElement('p');
heroMessage.classList.add('hero__message');
heroInput.after(heroMessage);

heroInput.addEventListener('input', () => {
    heroInput.value = heroInput.value.replace(/\D/g, '').slice(0, 13);
    heroInput.classList.remove('hero__input--error');
    heroMessage.textContent = '';
});

heroForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const number = heroInput.value;

    if (number === '') {
        heroInput.classList.add('hero__input--error');
        heroMessage.textContent = 'Введіть номер відправлення';
    } else if (number.length < 13) {
        heroInput.classList.add('hero__input--error');
        heroMessage.textContent = 'Номер відправлення має містити 13 цифр';
    } else {
        heroMessage.textContent = 'Шукаємо відправлення № ' + number + '...';
    }
});

heroButtons.forEach((button) => {
    button.addEventListener('click', () => {
        heroButtons.forEach((btn) => btn.classList.remove('hero__button--active'));
        button.classList.add('hero__button--active');

        if (button.textContent.trim() === 'Знайти індекс') {
            document.querySelector('#index').scrollIntoView({ behavior: 'smooth' });
        }
    });
});

const businessButton = document.querySelector('.business__button');

businessButton.addEventListener('click', () => {
    document.querySelector('#jury').scrollIntoView({ behavior: 'smooth' });
});

const indexForm = document.querySelector('.index__form');
const indexInput = document.querySelector('.index__input');

const indexes = {
    'київ': '01001',
    'львів': '79000',
    'одеса': '65000',
    'харків': '61000',
    'дніпро': '49000',
    'запоріжжя': '69000',
    'вінниця': '21000',
    'полтава': '36000',
};

const indexMessage = document.createElement('p');
indexMessage.classList.add('index__message');
indexForm.append(indexMessage);

indexInput.addEventListener('input', () => {
    indexInput.classList.remove('index__input--error');
    indexMessage.textContent = '';
});

indexForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const city = indexInput.value.trim().toLowerCase();

    if (city === '') {
        indexInput.classList.add('index__input--error');
        indexMessage.textContent = 'Введіть назву населеного пункту';
    } else if (indexes[city]) {
        indexMessage.textContent = 'Поштовий індекс: ' + indexes[city];
    } else {
        indexInput.classList.add('index__input--error');
        indexMessage.textContent = 'Населений пункт не знайдено';
    }
});

const juryButtons = document.querySelectorAll('.jury__button');

juryButtons.forEach((button) => {
    button.addEventListener('click', () => {
        button.classList.toggle('jury__button--active');
    });
});
