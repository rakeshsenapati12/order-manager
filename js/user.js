let cart = [];

function addItem() {
    let name = document.getElementById("itemName").value;
    let qty = document.getElementById("itemQty").value;

    if (name === "" || qty === "") {
        alert("Fill all fields");
        return;
    }

    cart.push({ name, qty });

    document.getElementById("itemName").value = "";
    document.getElementById("itemQty").value = "";

    displayCart();
}

function displayCart() {
    let list = document.getElementById("cartList");
    list.innerHTML = "";

    cart.forEach((item, index) => {
        let li = document.createElement("li");
        li.innerText = item.name + " - " + item.qty;
        list.appendChild(li);
    });
}

function submitOrder() {
    if (cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    let existingOrders = JSON.parse(localStorage.getItem("orders")) || [];

    existingOrders.push(...cart);

    localStorage.setItem("orders", JSON.stringify(existingOrders));

    cart = [];
    displayCart();

    alert("Order Submitted");
}