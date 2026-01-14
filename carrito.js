    // carrito.js
document.addEventListener('DOMContentLoaded', function() {
    const cartBtn = document.getElementById('cart-btn');
    const cartCount = document.querySelector('.cart-count');
    
    // Contador inicial del carrito
    let cartItems = 0;
    
    // Función para actualizar el contador del carrito
    function updateCartCount() {
        cartCount.textContent = cartItems;
    }
    
    // Ejemplo: agregar productos al carrito (puedes personalizar esto)
    const addToCartButtons = document.querySelectorAll('.producto-card');
    
    addToCartButtons.forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.classList.contains('precio')) return;
            
            cartItems++;
            updateCartCount();
            
            // Efecto visual
            cartBtn.style.backgroundColor = '#ffca28';
            setTimeout(() => {
                cartBtn.style.backgroundColor = '';
            }, 300);
            
            alert('Producto agregado al carrito!');
        });
    });
    
    // Click en el carrito
    cartBtn.addEventListener('click', function(e) {
        e.preventDefault();
        if (cartItems > 0) {
            alert(`Tienes ${cartItems} productos en el carrito.`);
            // Aquí puedes redirigir a una página de carrito o mostrar un modal
        } else {
            alert('El carrito está vacío.');
        }
    });
    
    // Actualizar contador inicial
    updateCartCount();
});