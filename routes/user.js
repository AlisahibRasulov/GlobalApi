// const router = require("express").Router();
// const auth = require("../middleware/auth");
// const { read, write } = require("../utils/db");

// const USERS_FILE = "./data/users.json";

// // PROFILE
// router.get("/profile", auth, (req,res)=>{
//   let users = read(USERS_FILE);

//   const user = users.find(u => u.id === req.user.id);
//   res.json(user);
// });

// // LIKE
// router.post("/like/:id", auth, (req,res)=>{
//   let users = read(USERS_FILE);

//   const user = users.find(u => u.id === req.user.id);

//   if(!user.likes.includes(req.params.id)){
//     user.likes.push(req.params.id);
//   }

//   write(USERS_FILE, users);
//   res.json(user.likes);
// });

// // BASKET
// router.post("/basket/:id", auth, (req,res)=>{
//   let users = read(USERS_FILE);

//   const user = users.find(u => u.id === req.user.id);

//   const item = user.basket.find(p => p.productId == req.params.id);

//   if(item){
//     item.qty += 1;
//   }else{
//     user.basket.push({productId:req.params.id, qty:1});
//   }

//   write(USERS_FILE, users);
//   res.json(user.basket);
// });

// module.exports = router;



// const router = require("express").Router();
// const auth = require("../middleware/auth");
// const { read, write } = require("../utils/db");

// const FILE = "./data/users.json";

// // PROFILE (always fresh from file)
// router.get("/profile", auth, (req, res) => {
//   const users = read(FILE);

//   const user = users.find(u => u.id === req.user.id);

//   if (!user) return res.status(404).json({ message: "User not found" });

//   res.json({
//     id: user.id,
//     name: user.name,
//     email: user.email,
//     basket: user.basket,
//     likes: user.likes
//   });
// });

// // LIKE (dynamic update)
// router.post("/like/:id", auth, (req, res) => {
//   const users = read(FILE);

//   const user = users.find(u => u.id === req.user.id);

//   if (!user) return res.status(404).json({ message: "User not found" });

//   if (!user.likes.includes(req.params.id)) {
//     user.likes.push(req.params.id);
//   }

//   write(FILE, users);

//   res.json(user.likes);
// });

// // BASKET (dynamic update)
// router.post("/basket/:id", auth, (req, res) => {
//   const users = read(FILE);

//   const user = users.find(u => u.id === req.user.id);

//   if (!user) return res.status(404).json({ message: "User not found" });

//   const item = user.basket.find(p => p.productId == req.params.id);

//   if (item) {
//     item.qty += 1;
//   } else {
//     user.basket.push({ productId: req.params.id, qty: 1 });
//   }

//   write(FILE, users);

//   res.json(user.basket);
// });

// module.exports = router;


// const router = require("express").Router();
// const auth = require("../middleware/auth");
// const { users } = require("../data/user");

// // PROFILE
// router.get("/profile", auth, (req, res) => {
//   const user = users.find(u => u.id === req.user.id);

//   res.json({
//     id: user.id,
//     name: user.name,
//     email: user.email,
//     basket: user.basket,
//     likes: user.likes
//   });
// });

// // LIKE
// router.post("/like/:id", auth, (req, res) => {
//   const user = users.find(u => u.id === req.user.id);

//   if (!user.likes.includes(req.params.id)) {
//     user.likes.push(req.params.id);
//   }

//   res.json(user.likes);
// });

// // BASKET
// router.post("/basket/:id", auth, (req, res) => {
//   const user = users.find(u => u.id === req.user.id);

//   const item = user.basket.find(p => p.productId == req.params.id);

//   if (item) item.qty++;
//   else user.basket.push({ productId: req.params.id, qty: 1 });

//   res.json(user.basket);
// });

// module.exports = router;


const router = require("express").Router();
const auth = require("../middleware/auth");
const { read, write } = require("../utils/db");

const FILE = "./data/users.json";

// PROFILE
router.get("/profile", auth, (req, res) => {
  const users = read(FILE);
  const user = users.find(u => u.id === req.user.id);

  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    basket: user.basket,
    likes: user.likes
  });
});

// LIKE
router.post("/like/:id", auth, (req, res) => {
  let users = read(FILE);
  const user = users.find(u => u.id === req.user.id);

  if (!user.likes.includes(req.params.id)) {
    user.likes.push(req.params.id);
  }

  write(FILE, users);
  res.json(user.likes);
});

// BASKET
router.post("/basket/:id", auth, (req, res) => {
  let users = read(FILE);
  const user = users.find(u => u.id === req.user.id);

  const item = user.basket.find(p => p.productId == req.params.id);

  if (item) item.qty++;
  else user.basket.push({ productId: req.params.id, qty: 1 });

  write(FILE, users);
  res.json(user.basket);
});

module.exports = router;