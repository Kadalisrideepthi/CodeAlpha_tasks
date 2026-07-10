let count = 0;

const buttons = document.querySelectorAll(".cart-btn");

// Logged-in user
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (currentUser) {
    document.getElementById("username").innerText =
        "Hi, " + currentUser.name;
} else {
    document.getElementById("username").innerText = "Guest";
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {

    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");

    alert("Logged out successfully!");

    window.location.href = "login.html";
});

// ===== Add to Cart =====

buttons.forEach(button=>{

button.addEventListener("click",()=>{

const card=button.parentElement;

const name=card.querySelector("h3").innerText;

const price=parseInt(card.querySelector("p").innerText.replace(/[^\d]/g,""));

/*add to cart*/
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const image = card.querySelector("img").src;

cart.push({
    name: name,
    image: image,
    unitPrice: price,
    price: price,
    quantity: 1
});

localStorage.setItem("cart", JSON.stringify(cart));

document.getElementById("cart-count").innerText = cart.length;

alert(name + " added to cart!");

});

});
// Search Function
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    cards.forEach(card => {
        const product = card.querySelector("h3").textContent.toLowerCase();

        if (product.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

/*dark mode */
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

/*wish list*/
const wishlistButtons = document.querySelectorAll(".wishlist-btn");

wishlistButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.parentElement;

        const name = card.querySelector("h3").innerText;

        alert(name + " added to Wishlist ❤️");

    });

});