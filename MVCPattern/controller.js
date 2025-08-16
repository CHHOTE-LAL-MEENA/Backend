const express = require("express");
const products = require("./modle");

// CREATE
const createProduct = async (req, res) => {
  try {
    const { name, price, description, category } = req.body;
    const newproduct = new products({ name, price, description, category });
    await newproduct.save();
    res.status(200).json({
      message: "Product created successfully.",
      product: newproduct,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// READ
const getProduct = async (req, res) => {
  try {
    const product = await products.find();
    res.status(200).json({
      message: "Product found successfully.",
      product: product,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// UPDATE
const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, price, description, category } = req.body;
  try {
    const updatedproduct = await products.findByIdAndUpdate(
      id,
      { name, price, description, category },
      { new: true }
    );

    res.status(200).json({
      message: "Product updated successfully.",
      product: updatedproduct,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// DELETE
const deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedProduct = await products.findByIdAndDelete(id);

    res.status(200).json({
      message: "Product deleted successfully.",
      product: deletedProduct,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = { createProduct, getProduct, updateProduct, deleteProduct };
