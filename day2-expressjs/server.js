const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("welcome to home page");
});

let products= []

app.get("/products", (req, res) => {
  res.send(products);
});

app.post('/products',(req, res)=>{
    products.push(req.body.products)
    res.send('products updated')
})

app.listen(3000, () => {
  console.log("server running on port 3000");
});
