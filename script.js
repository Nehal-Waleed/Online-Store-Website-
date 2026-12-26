let cartCount = 0;
let totalPrice = 0;
let cartItems = [];

function addToCart(itemName, price, quantityId) {

    let quantity = parseInt(document.getElementById(quantityId).value);

    // Validation
    if (isNaN(quantity) || quantity <= 0) {
        alert("Please enter a valid quantity!");
        return;
    }

    cartCount += quantity;
    totalPrice += price * quantity;

    document.getElementById("cart").innerText =
        "Cart: " + cartCount;

    cartItems.push(itemName + " x" + quantity);

    alert(quantity + " " + itemName + " added to cart 🛒");
}

function CheckOut() {

    if (cartCount === 0) {
        alert("Your cart is empty!");
        return;
    }

    let name = document.getElementById("name").value.trim();
    if (name === "") {
        alert("Name is required!");
        return;
    }

    let address = document.getElementById("address").value.trim();
    if (address === "") {
        alert("Address is required!");
        return;
    }
    let itemsList = cartItems.join("\n");

    alert(
        "Customer: " + name +
        "\nAddress: " + address +
        "\n\nItems:\n" + itemsList +
        "\n\nTotal Items: " + cartCount +
        "\nTotal Price: " + totalPrice + " L.E 💰"
    );
}
