// const express = require("express");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.use("/auth", require("./routes/auth"));
// app.use("/user", require("./routes/user"));
// app.use("/products", require("./routes/product"));

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });



const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/auth"));
app.use("/user", require("./routes/user"));
app.use("/products", require("./routes/product"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});