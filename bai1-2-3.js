const products = [
    { id: 1, name: "Bánh Chưng", price: 150000 },
    { id: 2, name: "Giò Lụa", price: 180000 },
    { id: 3, name: "Cành Đào", price: 500000 },
    { id: 4, name: "Mứt Tết", price: 120000 },
    { id: 5, name: "Bao Lì Xì", price: 25000 },
    { id: 6, name: "Dưa Hấu Tết", price: 80000 },
];


// --------- bai 1 ------------
let productList = document.getElementById("product-list")


products.forEach((p) => {
    let productDiv = document.createElement("div");
    productDiv.className = "product";
    productDiv.innerHTML = `
        <p> Tên: ${p.name} </p>
        <p> Giá: ${p.price} </p>
    `;
    productList.appendChild(productDiv);
})


// --------- bai 2 ------------
let productForm = document.getElementById("product-form")
let nameInput = document.getElementById("product-name")
let priceInput = document.getElementById("product-price")


productForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let name = nameInput.value;
    let price = priceInput.value;


    let newProduct = {name, price};
    let productLi = document.createElement("li");
    productLi.className = "product-item";
    productLi.innerHTML = `
        <p> Tên: ${newProduct.name} </p>
        <p> Giá: ${newProduct.price} </p>
        <button class="delete-btn">Xóa</button>
    `;


    productList.appendChild(productLi);


    nameInput.value = "";
    priceInput.value = "";
})



//--------------bai 3-----------
productList.addEventListener("click", (event) => {
    if(event.target.classList.contains("delete-btn")) {
     
        let confirmDelete = confirm("Bạn có chắc muốn xóa sản phẩm này?")
        if(confirmDelete) {
            let li = event.target.parentElement;
            li.remove();
        }
    }
})

