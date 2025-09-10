import Product from "../Models/ProductModel.js";
import ProductSchema from "../Schemas/ProductSchema.js";

const getBook = async (req, res) => {
  try {
    const products = await Product.find();

    if (products && products.length === 0) {
      return res.status(404).json({
        message: "No products found",
        success: false,
      });
    }
    res.status(200).json({
      success: true,
      data: products,
      message: "Products fetched successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Some thing error",
    });
  }
};
const createProduct = async (req, res) => {
  try {
    const { error } = ProductSchema.validate(req.body, { abortEarly: false });
    // console.log(error);
    if (error) {
      const errors = error.details.map((detail) => detail.message);
      return res.status(400).json({
        success: false,
        message: errors,
      });
    }

    // if(error){
    //   const error=error
    // }
    const newProduct = await Product.create(req.body);
    return res.status(200).json({
      success: true,
      data: newProduct,
      message: "Product create successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Some thing error",
    });
  }
};
const getDetailProduct = async (req, res) => {
  // console.log(req.params.id);
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    // Nếu không tìm thấy product nào theo id
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    // tìm thấy product theo id hiển thị return product
    return res.status(200).json({
      success: true,
      data: product,
      message: "Product fetched successfully",
    });
  } catch (error) {
    // lỗi trong quá trình try
    res.status(500).json({
      success: false,
      message: "some thing error",
    });
  }
};
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        data: product,
        message: "Product fetched successfully",
      });
    }
    return res.status(200).json({
      success: true,
      data: product,
      message: "Xóa thành công",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "some thing error",
    });
  }
};
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!product) {
      return res.status(404).json({
        success: false,
        data: product,
        message: "Product fetched successfully",
      });
    }
    return res.status(200).json({
      success: true,
      data: product,
      message: "Cap nhat thành công",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "some thing error",
    });
  }
};

export const BookController = {
  getBook,
  createProduct,
  getDetailProduct,
  deleteProduct,
  updateProduct,
};
