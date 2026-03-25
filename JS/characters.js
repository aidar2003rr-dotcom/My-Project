const grid = document.getElementById('character-grid');
const searchInput = document.getElementById('search-input');

let allCharacters = [];

// Функция для загрузки данных
async function loadData() {
    try {
        const response = await fetch('characters.json');
        if (!response.ok) throw new Error('Ошибка загрузки данных');

        allCharacters = await response.json();
        renderCharacters(allCharacters);
    } catch (error) {
        console.error('Ошибка:', error);
        grid.innerHTML = '<p>Не удалось загрузить персонажей :(</p>';
    }
}

// Функция для отрисовки
function renderCharacters(chars) {
    grid.innerHTML = '';
    chars.forEach(char => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${char.image}" alt="${char.name}">
            <h2>${char.name}</h2>
            <p><b>Семья:</b> ${char.family}</p>
            <p><b>Статус:</b> ${char.status}</p>
            <p><b>Возраст:</b> ${char.age}</p>
            <hr>
            <p>${char.description}</p>
        `;
        grid.appendChild(card);
    });
}

// Логика поиска
searchInput.addEventListener('input', (e) => {
    const text = e.target.value.toLowerCase();
    const filtered = allCharacters.filter(char =>
        char.name.toLowerCase().includes(text)
    );
    renderCharacters(filtered);
});
loadData();
