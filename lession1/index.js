import express from "express";
import mongoose from "mongoose";

import { AuthRouter } from "./routes/auth.js";
import { BookRouter } from "./routes/book.js";

export const app = express();
const port = 3000;
app.use(express.json());

const connectDatabase = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/myproject");
    console.log("connected");
  } catch (error) {
    console.log(error);
  }
};
connectDatabase();
// app.use("/api", ProductRouter);
// app.use("/book", BookRouter);
app.use("/", AuthRouter);

app.get("/", function (req, res) {
  res.send("Hello");
});

// });
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
//
