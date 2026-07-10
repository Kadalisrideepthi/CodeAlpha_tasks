const container = document.getElementById("wishlist-container");

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

if (wishlist.length === 0) {
    container.innerHTML = "<h2>Your Wishlist is Empty ❤️</h2>";
} else {

    wishlist.forEach((item, index) => {

        container.innerHTML += `
            <div class="wishlist-card">
                <img src="${item.image}" alt="${item.name}">

                <h3>${item.name}</h3>

                <p>${item.price}</p>

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;

    });

}

function removeItem(index) {

    wishlist.splice(index, 1);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    location.reload();

}