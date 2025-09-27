// Get the inputs and elements from the page
const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');

// Start with total price as 0
let totalPrice = 0;

// Function to update the total
function updateTotalPrice(amount) {
totalPrice = totalPrice + amount;
totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove a product
function removeItem(event) {
const listItem = event.target.parentElement; // the <li>
const price = parseFloat(listItem.dataset.price); // get price back
updateTotalPrice(-price); // subtract from total
listItem.remove(); // delete from the cart
}

// When "Add Product" button is clicked
addProductButton.addEventListener('click', function () {
const name = productNameInput.value.trim();
const price = parseFloat(productPriceInput.value);

// Check if inputs are valid
if (name === "" || isNaN(price) || price <= 0) {
alert("Please enter a product name and a valid price.");
return; // stop here
}

// Make a new <li> for the cart
const li = document.createElement('li');
li.classList.add('cart-item');
li.dataset.price = price; // save price for later

// Add text showing product name and price
const span = document.createElement('span');
span.textContent = name + " - $" + price.toFixed(2);

// Add a remove button
const removeButton = document.createElement('button');
removeButton.textContent = "Remove";
removeButton.addEventListener('click', removeItem);

// Put span and button inside <li>
li.appendChild(span);
li.appendChild(removeButton);

// Add <li> to the cart
cart.appendChild(li);

// Update the total
updateTotalPrice(price);

// Clear the inputs
productNameInput.value = "";
productPriceInput.value = "";
});