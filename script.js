const tableBody = document.getElementById('tableBody');
const modal = document.getElementById('productModal');
const modalDetails = document.getElementById('modalDetails');
const closeButton = document.querySelector('.close-button');

// 1. Fetch data from FakeStoreAPI
fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(products => {
        displayProducts(products);
    });

// 2. Function to display products in the table
function displayProducts(products) {
    products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.title}</td>
            <td>$${product.price}</td>
            <td>${product.category}</td>
            <td><img src="${product.image}" width="50"></td>
        `;
        // 3. Add click event to each row
        row.addEventListener('click', () => showModal(product));
        tableBody.appendChild(row);
    });
}

// 4. Function to show the popup
function showModal(product) {
    modalDetails.innerHTML = `
        <h2>${product.title}</h2>
        <img src="${product.image}" style="max-width:200px;">
        <p><strong>Price:</strong> $${product.price}</p>
        <p><strong>Category:</strong> ${product.category}</p>
        <p><strong>Rating:</strong> ${product.rating.rate} (${product.rating.count} reviews)</p>
        <p>${product.description}</p>
    `;
    modal.style.display = "block";
}

// 5. Close modal logic
closeButton.onclick = () => modal.style.display = "none";
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; }