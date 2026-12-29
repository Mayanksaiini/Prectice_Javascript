function createProduct(name, price, product_name) {
  let stock = 10;

  return {
    name,
    price,
    product_name,

    buy(qty) {
      if (qty <= stock) {
        stock -= qty;
        console.log(`${name} has bought ${qty} ${product_name}(s) - ${stock} pieces left.`);
      } else {
        console.error(`We only have ${stock} ${product_name}(s) left.`);
      }
    },

    refill(qty) {
      stock += qty;
      console.log(`refilled the stock - ${stock} pieces now.`);
    },
  };
}

// Creating product
let iphone = createProduct("Mayank", 70000, "iPhone");

// Buying products
iphone.buy(3);
//iphone.buy(4);

// Refilling stock
iphone.refill(100);

iphone.buy(40);
// Buying again
//iphone.buy(6);
