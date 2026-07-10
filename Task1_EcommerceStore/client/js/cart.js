// Load cart from Local Storage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartList = document.getElementById("cart-list");
const itemCount = document.getElementById("itemCount");
const totalPrice = document.getElementById("totalPrice");
const clearCart = document.getElementById("clearCart");

function displayCart() {

    cartList.innerHTML = "";

    let total = 0;

    if(cart.length === 0){
        cartList.innerHTML = `
            <div style="background:white;padding:40px;border-radius:15px;text-align:center;">
                <h2>🛒 Your cart is empty</h2>
                <p>Add some products from the home page.</p>
            </div>
        `;
        itemCount.innerText = 0;
        totalPrice.innerText = 0;
        return;
    }

    cart.forEach((item,index)=>{

        total += item.price;

        cartList.innerHTML += `

        <div class="cart-card">

            <img src="${item.image}" alt="${item.name}">

            <div class="details">

                <h3>${item.name}</h3>

                <p class="price">₹${item.price}</p>

                <div class="qty">
                    <button onclick="decreaseQty(${index})">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="increaseQty(${index})">+</button>
                </div>

            </div>

            <button class="remove-btn" onclick="removeItem(${index})">
                Remove
            </button>

        </div>

        `;

    });

    itemCount.innerText = cart.length;
    totalPrice.innerText = total;

}

function increaseQty(index){

    cart[index].quantity++;
    cart[index].price += cart[index].unitPrice;

    saveCart();

}

function decreaseQty(index){

    if(cart[index].quantity>1){

        cart[index].quantity--;
        cart[index].price -= cart[index].unitPrice;

        saveCart();

    }

}

function removeItem(index){

    cart.splice(index,1);

    saveCart();

}

function saveCart(){

    localStorage.setItem("cart",JSON.stringify(cart));

    displayCart();

}

clearCart.onclick = ()=>{

    if(confirm("Clear all items?")){

        cart=[];

        localStorage.removeItem("cart");

        displayCart();

    }

}

displayCart();