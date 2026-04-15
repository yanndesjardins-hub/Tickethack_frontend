document.querySelector('#search-button').addEventListener("click", function () {
    const departure = document.querySelector('#input-from').value
    const arrival = document.querySelector('#input-to').value
    const date = document.querySelector('input[type="date"]').value

    fetch('http://localhost:3000/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ departure, arrival, date }),
    })
        .then(response => response.json())
        .then(data => {
            if (data) {
                document.querySelector('#results-empty').innerHTML = ``
                for (const element of data) {
                    const getHour = String(new Date(element.date).getHours()).padStart(2, '0');
                    const getMinute = String(new Date(element.date).getMinutes()).padStart(2, '0')
                    document.querySelector('#results-empty').innerHTML +=
                        `<p class="trip-id" style="display:none">${element._id}</p>
                    <span class="trip-list">${element.departure} > ${element.arrival} ${getHour}:${getMinute} ${element.price} € </span><button class="bookbutton" style="display: bloc;">Book</button></br>
                    `
                } 
                for (const btn of document.querySelectorAll('.bookbutton')) {   
                    btn.addEventListener("click", function () {               
                        fetch('http://localhost:3000/cart/content', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({}),
                        })

                    })
                }
            }
        }
        )
})
