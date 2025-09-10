import express from "express";
const router = express.Router();
router.post("/", (req, res) => {
  res.send("them thanh cong");
});
export const BookRouter = router;
