document.querySelector('.book-btn').addEventListener("click", function () {
fetch('http://localhost:3000/cart', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, cartId }),
    })
        .then(response => response.json())
        .then(data => {
            if (data) {}})

})