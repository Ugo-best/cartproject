let plusBtns = document.querySelectorAll(".fas.fa-plus-circle");
let minusBtns = document.querySelectorAll(".fas.fa-minus-circle");
let deleteBtns = document.querySelectorAll(".fas.fa-trash-alt");
let heartBtns = document.querySelectorAll(".fas.fa-heart");
let totalPrice = document.getElementById("total-price");

// Function to calculate the total price of items in the cart
function updateTotal() {
    let total = 0;
    let cards = document.querySelectorAll(".card");

    cards.forEach((card) => {
        let quantity = Number(card.querySelector(".quantity").textContent);
        let price = Number(card.querySelector(".unit-price").textContent.replace("$", ""));

        total += quantity * price;
    });

    totalPrice.textContent = `$${total.toFixed(2)}`;
}

// PLUS
plusBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        let card = btn.closest(".card");
        let quantity = card.querySelector(".quantity");
        quantity.textContent = Number(quantity.textContent) + 1;
        updateTotal();
    });
});

// MINUS
minusBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        let card = btn.closest(".card");
        let quantity = card.querySelector(".quantity");

        if (Number(quantity.textContent) > 0) {
            quantity.textContent = Number(quantity.textContent) - 1;
            updateTotal();
        }
    });
});

// DELETE
deleteBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        btn.closest(".card").remove();
        updateTotal();
    });
});

// HEART
heartBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (btn.style.color === "red") {
            btn.style.color = "black";
        } else {
            btn.style.color = "red";
        }
    });
});