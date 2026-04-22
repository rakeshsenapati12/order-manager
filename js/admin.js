function loadOrders() {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let list = document.getElementById("orderList");

    list.innerHTML = "";

    orders.forEach((item, index) => {
        let li = document.createElement("li");

        li.innerText = item.name + " - " + item.qty;

        let btn = document.createElement("button");
        btn.innerText = "Done";

        btn.onclick = function () {
            removeItem(index);
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}

function removeItem(index) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.splice(index, 1);

    localStorage.setItem("orders", JSON.stringify(orders));

    loadOrders();
}

window.onload = loadOrders;