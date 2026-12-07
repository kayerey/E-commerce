let allProducts = [];
let selectedCategory = 'All';

const grid = document.getElementById('product-grid');
const filters = document.getElementById('filters');
const searchBox = document.getElementById('search');

// One emoji for each category
const icons = {
    'Cakes': '🎂',
    'Cookies': '🍪',
    'Filipino Sweets': '🍮',
    'Chocolates': '🍫',
    'Candies': '🍬',
    'Ice Cream': '🍦',
    'Pastries': '🍩'
};

function getStockLabel(stock) {
    if (stock === 0) {
        return '<span class="stock out">Sold out</span>';
    }
    if (stock <= 10) {
        return '<span class="stock low">Only ' + stock + ' left</span>';
    }
    return '<span class="stock">In stock</span>';
}

function showFilters() {
    const categories = ['All'];

    for (const product of allProducts) {
        if (!categories.includes(product.category)) {
            categories.push(product.category);
        }
    }

    filters.innerHTML = '';

    for (const category of categories) {
        const button = document.createElement('button');
        button.textContent = category;
        button.className = 'filter-button';

        if (category === selectedCategory) {
            button.className = 'filter-button active';
        }

        button.onclick = function () {
            selectedCategory = category;
            showFilters();
            showProducts();
        };

        filters.appendChild(button);
    }
}

function showProducts() {
    const searchText = searchBox.value.toLowerCase();
    let html = '';
    let count = 0;

    for (const product of allProducts) {
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchText);

        if (matchesCategory && matchesSearch) {
            const icon = icons[product.category] || '🍰';

            html += '<div class="card">';
            html += '  <div class="card-icon">' + icon + '</div>';
            html += '  <div class="card-body">';
            html += '    <span class="category-tag">' + product.category + '</span>';
            html += '    <h3>' + product.name + '</h3>';
            html += '    <p>' + product.description + '</p>';
            html += '    <div class="card-bottom">';
            html += '      <span class="price">&#8369;' + product.price + '</span>';
            html +=        getStockLabel(product.stock);
            html += '    </div>';
            html += '  </div>';
            html += '</div>';

            count = count + 1;
        }
    }

    if (count === 0) {
        html = '<p class="message">No sweets found.</p>';
    }

    grid.innerHTML = html;
}

searchBox.oninput = showProducts;

fetch('/api/products/')
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        allProducts = data;
        showFilters();
        showProducts();
    })
    .catch(function () {
        grid.innerHTML = '<p class="message">Could not load the products.</p>';
    });