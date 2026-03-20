const express = require("express");
const app = express();


app.get("/", (req, res) => {
  res.send("teste e atualização  da branch dev ");
});


app.listen(3005, () => {
  console.log("Servidor on");
});
