let products = [
    { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true},
    { id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phụ kiện", inStock: true},
    { id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false},
    { id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Màn hình", inStock: true},
    { id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true},
];

const filterProduct = (id, products) => {
    let findProduct = products.filter((product) => {
    return product.id == id;
    });
if(findProduct === undefined){
    console.log("Không tìm thấy");
    
}else{
    console.log(findProduct);
}
    
};

filterProduct("P03", products);

const everyPrice = (products) => {
    let  products.every((product) => {
        return product.price >0;
    })
}