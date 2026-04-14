const fs = require("fs");

const read = (file) => {
  return JSON.parse(fs.readFileSync(file, "utf-8"));
};

const write = (file, data) => {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
};

module.exports = { read, write };


// const fs = require("fs");

// const read = (file) => JSON.parse(fs.readFileSync(file, "utf-8"));

// const write = (file, data) =>
//   fs.writeFileSync(file, JSON.stringify(data, null, 2));

// module.exports = { read, write };