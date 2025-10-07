
let products = [
  { id: 1, name: "Laptop", price: 1500 },
  { id: 2, name: "Phone", price: 800 },
  { id: 3, name: "Tablet", price: 600 }
];


function getProductById(id) {
  return products.find(product => product.id === id);
}


function getTotalPrice() {
  return products.reduce((total, product) => total + product.price, 0);
}


products.push({ id: 4, name: "Headphone", price: 200 });


let expensiveProducts = products
  .filter(product => product.price > 700)
  .map(product => product.name);

console.log("Sản phẩm có ID = 2:", getProductById(2));
console.log("Tổng giá của tất cả sản phẩm:", getTotalPrice());
console.log("Danh sách sản phẩm có giá > 700:", expensiveProducts);
