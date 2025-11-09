const cartIcon = document.querySelector("#cart-icon");
const cart = documnent.querySelector("#.cart");
const cartClose = document.querySelector("cart-close");
cartIcon.addEventListener("click", ()=> cart.clssList.add("active"));
cartClose.addEventListener("click", ()=> cart.clssList.remove("active"));