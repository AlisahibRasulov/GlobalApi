// const jwt = require("jsonwebtoken");

// module.exports = function(req,res,next){
//   const token = req.headers.authorization;

//   if(!token){
//     return res.status(401).json({message:"No token"});
//   }

//   try{
//     const decoded = jwt.verify(token, "secret123");
//     req.user = decoded;
//     next();
//   }catch(err){
//     return res.status(401).json({message:"Invalid token"});
//   }
// };


// const jwt = require("jsonwebtoken");

// module.exports = (req, res, next) => {
//   const authHeader = req.headers.authorization;

//   if (!authHeader) {
//     return res.status(401).json({ message: "No token" });
//   }

//   // 🔥 Bearer token parçala
//   const token = authHeader.split(" ")[1];

//   if (!token) {
//     return res.status(401).json({ message: "Invalid format" });
//   }

//   try {
//     const decoded = jwt.verify(token, "secret123");
//     req.user = decoded;
//     next();
//   } catch (err) {
//     res.status(401).json({ message: "Invalid token" });
//   }
// };


const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token" });
  }

  // 🔥 Bearer TOKEN parçalama
  const parts = authHeader.split(" ");

  if (parts.length !== 2) {
    return res.status(401).json({ message: "Use: Bearer TOKEN" });
  }

  const scheme = parts[0];
  const token = parts[1];

  if (scheme !== "Bearer") {
    return res.status(401).json({ message: "Format must be Bearer" });
  }

  try {
    const decoded = jwt.verify(token, "secret123");
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};