let cartCount = 0;
const cartCountElem = document.getElementById("cart-count");
const buttons = document.querySelectorAll(".add-to-cart");
const toast = document.getElementById("toast");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    cartCount++;
    cartCountElem.textContent = cartCount;
    showToast(`${button.parentElement.querySelector("h3").textContent} added to cart!`);
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.style.visibility = "visible";
  setTimeout(() => { toast.style.visibility = "hidden"; }, 3000);
}
