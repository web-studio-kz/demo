document.addEventListener('DOMContentLoaded', () => {
    const catalogGrid = document.getElementById('catalog-grid');
    if (catalogGrid) {
        sites.forEach(site => {
            const card = document.createElement('a');
            card.className = 'site-card';
            card.href = `demo.html?id=${site.id}`; 
            
            card.innerHTML = `
                <img src="${site.imageUrl}" alt="Превью сайта ${site.name}">
                <div class="card-content">
                    <h3>${site.name}</h3>
                    <p>${site.description}</p>
                </div>
            `;
            catalogGrid.appendChild(card);
        });
    }
});