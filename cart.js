// document.querySelector('.book-btn').addEventListener("click", function () {
//     fetch('http://localhost:3000/cart', {
//         method: 'DELETE',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ id, cartId }),
//     })
//         .then(response => response.json())
//         .then(data => {
//             if (data) { }
//         })

// })

fetch('http://localhost:3000/cart/69df469dea5a81d3247582a4')
    .then(response => response.json())
    .then(data => {
        if (data) {
            let price = 0
            document.querySelector('#container').innerHTML = ''
            for (const element of data.trips) {
                const getHour = String(new Date(element.date).getHours()).padStart(2, '0');
                const getMinute = String(new Date(element.date).getMinutes()).padStart(2, '0')
                document.querySelector('#container').innerHTML = `<div><span> ${element.departure} > ${element.departure} </span> <span> ${getHour}:${getMinute} </span> <span> ${element.price} € <button> X </button></span></div>`
                price += element.price
            }
                document.querySelector("#total").textContent = ` ${price} €`
        }
    })
