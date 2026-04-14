// const router = require("express").Router();
// const { read, write } = require("../utils/db");

// const FILE = "./data/products.json";

// // CREATE
// router.post("/", (req,res)=>{
//   let products = read(FILE);

//   const product = {
//     id: Date.now(),
//     ...req.body
//   };

//   products.push(product);
//   write(FILE, products);

//   res.json(product);
// });

// // GET ALL
// router.get("/", (req,res)=>{
//   const products = read(FILE);
//   res.json(products);
// });

// // GET BY ID
// router.get("/:id",(req,res)=>{
//   const products = read(FILE);
//   const product = products.find(p => p.id == req.params.id);
//   res.json(product);
// });

// module.exports = router;


// const router = require("express").Router();
// const products = require("../data/products");

// // GET ALL
// router.get("/", (req, res) => {
//   res.json(products);
// });

// // GET BY ID
// router.get("/:id", (req, res) => {
//   const product = products.find(p => p.id == req.params.id);
//   res.json(product);
// });

// module.exports = router;

const router = require("express").Router();
const { read, write } = require("../utils/db");

const FILE = "./data/products.json";

// ADD PRODUCT
router.post("/", (req, res) => {
  let products = read(FILE);

  const product = {
    id: Date.now(),
    ...req.body
  };

  products.push(product);
  write(FILE, products);

  res.json(product);
});

// GET ALL
router.get("/", (req, res) => {
  res.json(read(FILE));
});

// GET BY ID
router.get("/:id", (req, res) => {
  const products = read(FILE);
  const product = products.find(p => p.id == req.params.id);

  res.json(product);
});

module.exports = router;