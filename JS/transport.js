const gallery = document.getElementById('gallery');

async function loadVehicles() {
    try {
        const response = await fetch('transport.json');

        if (!response.ok) {
            throw new Error('Ошибка загрузки данных');
        }
        const vehicles = await response.json();
        renderCards(vehicles);

    } catch (error) {
        console.error('Ошибка:', error);
        gallery.innerHTML = `<p style="color:red">Не удалось загрузить авто: ${error.message}</p>`;
    }
}

function renderCards(data) {
    gallery.innerHTML = data.map(car => `
        <div class="card">
            <div class="card-header">${car.name}</div>
            <img src="${car.image}" class="car-img" alt="${car.name}">
            <div class="card-body">
                <span class="type-badge">${car.type}</span>
                <div class="price">$${car.price.toLocaleString()}</div>
                <p class="feature">${car.feature}</p>
            </div>
            <div class="card-footer">${car.category}</div>
        </div>
    `).join('');
}
loadVehicles();
