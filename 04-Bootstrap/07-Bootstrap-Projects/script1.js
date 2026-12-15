
// Selected pizza details
let selectedPizza = "Margherita Pizza";
let selectedPrice = 199;


// NAVIGATION
function showPage(pageId) {

    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.add("d-none");
    });

    document.getElementById(pageId).classList.remove("d-none");

    window.scrollTo(0, 0);
}


// SELECT PIZZA
function selectPizza(name, price) {

    selectedPizza = name;
    selectedPrice = price;

    document.getElementById("pizzaName").innerText = name;

    document.getElementById("pizzaPrice").innerText =
        "₹" + price;

    document.getElementById("totalPrice").innerText =
        "₹" + price;

    showPage("order");
}


// LOGIN FORM
document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Login form submitted successfully!");

    showPage("home");

});


// REGISTER FORM
document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let inputs = this.querySelectorAll("input");

    let password = inputs[2].value;
    let confirmPassword = inputs[3].value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    alert("Registration successful!");

    showPage("login");

});


// PLACE ORDER
function placeOrder() {

    let payment = document.querySelector(
        'input[name="payment"]:checked'
    ).value;

    document.getElementById("successPizza").innerText =
        selectedPizza;

    document.getElementById("successAmount").innerText =
        "Total Amount: ₹" + selectedPrice;

    alert("Payment method selected: " + payment);

    showPage("success");

}
