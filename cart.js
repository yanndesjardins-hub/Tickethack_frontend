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
            document.querySelector('#row').innerHTML = ''
            for (const element of data.trips) {
                const getHour = String(new Date(element.date).getHours()).padStart(2, '0');
                const getMinute = String(new Date(element.date).getMinutes()).padStart(2, '0')
                document.querySelector('#row').innerHTML += `<span id="${element._id}"> ${element.departure} > ${element.arrival} </span> <span> ${getHour}:${getMinute} </span> <span> ${element.price} € </span><button class="del-btn">X</button></br>`
                price += element.price
            }

            document.querySelector("#total").textContent = ` ${price} €`
        }
    })

document.querySelector('#del-btn').addEventListener("click", function () {
    let id = document.querySelector("#row>span")
    let cartId = '69df469dea5a81d3247582a4'
    fetch(`http://localhost:3000/cart/content/69df469dea5a81d3247582a4`, {
        method: 'POST',
        headers: { 'Content - Type': 'application / json' },
        body: JSON.stringify({ id }),
    }
    ).then(response => response.json())
        .then(data => {
            if (data) { console.log(data) }
        })
})