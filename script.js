const cart = [];
const buttons = document.querySelectorAll('.add-to-cart');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const product = btn.parentElement;
        const name = product.dataset.name;
        const price = parseInt(product.dataset.price);
        cart.push({name, price});
        renderCart();
    });
});

function renderCart() {
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.textContent = `${item.name} - ${item.price} zł`;
        cartItems.appendChild(div);
        total += item.price;
    });
    cartTotal.textContent = total;
}
