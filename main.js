document.querySelector('#search-button').addEventListener("click", function () {
    console.log('Click detected!')
    const departure = document.querySelector('#input-from').value
    const arrival = document.querySelector('#input-to').value

    fetch('http://localhost:3000/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ departure, arrival }),
    })
        .then(response => response.json())
        .then(data => {
            if (data) {
                for (const element of data) {
                    document.querySelector('#results-empty').innerHTML +=
                        `
                    <span class="trip-list">${element.departure} > ${element.arrival} ${element.date} ${element.price} </span><button>Book</button></br>
                    `
                }
            }
        }
        )
})
