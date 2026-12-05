const products = [
    {
        id: "br-4201",
        name: "Chewy Oatmeal Brownie",
        averagerating: 4.5,
    },
    {
        id: "br-4221",
        name: "Fudgy Oatmeal Brownie",
        averagerating: 4.2,
    },
];

const productSelect = document.querySelector("#product");

products.forEach((product) => {
    const option = document.createElement("option");
    option.value = product.name;
    option.textContent = product.name;
    productSelect.appendChild(option);
});
