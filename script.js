const wishlist = [];
const cart = [];

const wishBtns = document.querySelectorAll(".wish-btn");
const cartBtns = document.querySelectorAll(".cart-btn");
const wishlistItems = document.getElementById("wishlistItems");
const cartItems = document.getElementById("cartItems");

// Add to Wishlist
wishBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const product = e.target.parentElement.querySelector("h3").textContent;
    if (!wishlist.includes(product)) {
      wishlist.push(product);
      displayWishlist();
      alert(${product} added to wishlist!);
    } else {
      alert(${product} is already in your wishlist!);
    }
  });
});

// Add to Cart
cartBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const product = e.target.parentElement.querySelector("h3").textContent;
    if (!cart.includes(product)) {
      cart.push(product);
      displayCart();
      alert(${product} added to cart!);
    } else {
      alert(${product} is already in your cart!);
    }
  });
});

// Display Wishlist
function displayWishlist() {
  wishlistItems.innerHTML = "";
  wishlist.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = item;
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.onclick = () => {
      wishlist.splice(index, 1);
      displayWishlist();
    };
    li.appendChild(removeBtn);
    wishlistItems.appendChild(li);
  });
}

// Display Cart
function displayCart() {
  cartItems.innerHTML = "";
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = item;
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.onclick = () => {
      cart.splice(index, 1);
      displayCart();
    };
    li.appendChild(removeBtn);
    cartItems.appendChild(li);
  });
}