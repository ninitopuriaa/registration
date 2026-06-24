const bookings = [];

const nameInput = document.getElementById("name");
const roomType = document.getElementById("roomType");
const daysInput = document.getElementById("days");

const list = document.getElementById("list");
const count = document.getElementById("count");
const income = document.getElementById("income");

function addBooking() {

    if (
        nameInput.value === "" ||
        daysInput.value === ""
    ) {
        alert("Fill all fields");
        return;
    }

    const pricePerDay = Number(roomType.value);
    const days = Number(daysInput.value);

    const totalPrice = pricePerDay * days;

    bookings.push({
        name: nameInput.value,
        roomType: roomType.options[roomType.selectedIndex].text,
        days: days,
        price: totalPrice
    });

    nameInput.value = "";
    daysInput.value = "";

    render();
}

function render() {
    list.innerHTML = "";

    let totalIncome = 0;

    bookings.forEach((b, index) => {

        totalIncome += b.price;

        list.innerHTML += `
        <div>
            <p>Name: ${b.name}</p>
            <p>Room: ${b.roomType}</p>
            <p>Days: ${b.days}</p>
            <p>Price: $${b.price}</p>

            <button onclick="cancel(${index})">Cancel</button>
        </div>
        <hr>
        `;
    });

    count.textContent = bookings.length;
    income.textContent = totalIncome;
}

function cancel(index) {
    bookings.splice(index, 1);
    render();
}