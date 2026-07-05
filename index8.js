function calculatePrice(productName, productPrice, discountPercentage) {

    let discountAmount = (productPrice * discountPercentage) / 100;
    let finalPrice = productPrice - discountAmount;

    return `
        <div class="product">
            <h3>${productName}</h3>
            <p>Original Price: ${productPrice} EGP</p>
            <p>Discount: ${discountPercentage}%</p>
            <p>Final Price: ${finalPrice} EGP</p>
            <hr>
        </div>
    `;
}

let result = document.getElementById("result");

result.innerHTML += calculatePrice("Laptop", 25000, 10);
result.innerHTML += calculatePrice("Mobile Phone", 18000, 15);
result.innerHTML += calculatePrice("Headphones", 1500, 20);
result.innerHTML += calculatePrice("Keyboard", 1200, 25);
result.innerHTML += calculatePrice("Mouse", 500, 10);