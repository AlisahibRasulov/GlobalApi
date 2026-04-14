// const router = require("express").Router();
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcrypt");
// const { read, write } = require("../utils/db");

// const USERS_FILE = "./data/users.json";

// // SIGNUP
// router.post("/signup", async (req,res)=>{
//   const {name,email,password} = req.body;

//   let users = read(USERS_FILE);

//   const exist = users.find(u => u.email === email);
//   if(exist) return res.status(400).json({message:"User exists"});

//   const hash = await bcrypt.hash(password,10);

//   const user = {
//     id: Date.now(),
//     name,
//     email,
//     password: hash,
//     basket: [],
//     likes: []
//   };

//   users.push(user);
//   write(USERS_FILE, users);

//   res.json(user);
// });

// // LOGIN
// router.post("/login", async (req,res)=>{
//   const {email,password} = req.body;

//   let users = read(USERS_FILE);

//   const user = users.find(u => u.email === email);
//   if(!user) return res.status(404).json({message:"User not found"});

//   const match = await bcrypt.compare(password,user.password);
//   if(!match) return res.status(400).json({message:"Wrong password"});

//   const token = jwt.sign(
//     {id:user.id},
//     "secret123",
//     {expiresIn:"1h"}
//   );

//   res.json({accessToken:token});
// });

// module.exports = router;

// const router = require("express").Router();
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcrypt");
// const { read, write } = require("../utils/db");

// const FILE = "./data/users.json";

// // SIGNUP (dynamic user create)
// router.post("/signup", async (req, res) => {
//   const { name, email, password } = req.body;

//   let users = read(FILE);

//   const exist = users.find(u => u.email === email);
//   if (exist) return res.status(400).json({ message: "User exists" });

//   const hash = await bcrypt.hash(password, 10);

//   const newUser = {
//     id: Date.now(),
//     name,
//     email,
//     password: hash,
//     basket: [],
//     likes: []
//   };

//   users.push(newUser);
//   write(FILE, users);

//   const accessToken = jwt.sign({ id: newUser.id }, "secret123", { expiresIn: "10m" });
//   const refreshToken = jwt.sign({ id: newUser.id }, "secret123", { expiresIn: "20m" });

//   res.json({ accessToken, refreshToken });
// });

// // LOGIN (dynamic check)
// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;

//   let users = read(FILE);

//   const user = users.find(u => u.email === email);
//   if (!user) return res.status(404).json({ message: "User not found" });

//   const match = await bcrypt.compare(password, user.password);
//   if (!match) return res.status(400).json({ message: "Wrong password" });

//   const accessToken = jwt.sign({ id: user.id }, "secret123", { expiresIn: "10m" });
//   const refreshToken = jwt.sign({ id: user.id }, "secret123", { expiresIn: "20m" });

//   res.json({ accessToken, refreshToken });
// });

// module.exports = router;


// const router = require("express").Router();
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcrypt");
// const { users } = require("../data/user");

// // SIGNUP
// router.post("/signup", async (req, res) => {
//   const { name, email, password } = req.body;

//   const exist = users.find(u => u.email === email);
//   if (exist) return res.status(400).json({ message: "User exists" });

//   const hash = await bcrypt.hash(password, 10);

//   const user = {
//     id: Date.now(),
//     name,
//     email,
//     password: hash,
//     basket: [],
//     likes: []
//   };

//   users.push(user);

//   const accessToken = jwt.sign({ id: user.id }, "secret123", { expiresIn: "10m" });
//   const refreshToken = jwt.sign({ id: user.id }, "secret123", { expiresIn: "20m" });

//   res.json({ accessToken, refreshToken });
// });

// // LOGIN
// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;

//   const user = users.find(u => u.email === email);
//   if (!user) return res.status(404).json({ message: "User not found" });

//   const match = await bcrypt.compare(password, user.password);
//   if (!match) return res.status(400).json({ message: "Wrong password" });

//   const accessToken = jwt.sign({ id: user.id }, "secret123", { expiresIn: "10m" });
//   const refreshToken = jwt.sign({ id: user.id }, "secret123", { expiresIn: "20m" });

//   res.json({ accessToken, refreshToken });
// });

// module.exports = router;



const router = require("express").Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { read, write } = require("../utils/db");

const FILE = "./data/users.json";

// SIGNUP
router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  let users = read(FILE);

  const exist = users.find(u => u.email === email);
  if (exist) return res.status(400).json({ message: "User exists" });

  const hash = await bcrypt.hash(password, 10);

  const user = {
    id: Date.now(),
    name,
    email,
    password: hash,
    basket: [],
    likes: []
  };

  users.push(user);
  write(FILE, users);

  const accessToken = jwt.sign({ id: user.id }, "secret123", { expiresIn: "10m" });
  const refreshToken = jwt.sign({ id: user.id }, "secret123", { expiresIn: "20m" });

  res.json({ accessToken, refreshToken });
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  let users = read(FILE);

  const user = users.find(u => u.email === email);
  if (!user) return res.status(404).json({ message: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Wrong password" });

  const accessToken = jwt.sign({ id: user.id }, "secret123", { expiresIn: "10m" });
  const refreshToken = jwt.sign({ id: user.id }, "secret123", { expiresIn: "20m" });

  res.json({ accessToken, refreshToken });
});

module.exports = router;