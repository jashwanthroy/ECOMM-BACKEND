const express = require("express");

const redisClient = require("../config/redis");

const asyncHandler = require("../middlewares/asyncHandler");

const Cart = require("../models/cart.model");
const Product = require("../models/product.model");

exports.addToCart = asyncHandler(async (req, res, next) => {
  const { productId, quantity } = req.body;
  const userId = req.user.userId;
  //Is product EXISTS
  const product = await Product.findById(productId);

  //Does not exists
  if (!product) {
    return res.status(404).json({
      message: "Product not Found",
    });
  }

  //product remain = 0
  if (product.stock === 0) {
    return res.status(400).json({
      message: "Product is Out Of Stock!!",
    });
  }
  if (!quantity || quantity < 1) {
    return res.status(400).json({
      message: "Quantity must be at least 1",
    });
  }

  //products req > products available
  if (quantity > product.stock) {
    return res.status(400).json({
      message: `Only ${product.stock} items available`,
    });
  }

  // Trying to fetch cart if exits
  let cart = await Cart.findOne({
    userId,
  }).populate("items.productId");

  //if cart is empty and not created
  if (!cart) {
    cart = new Cart({
      userId,
      items: [
        {
          productId,
          quantity,
        },
      ],
    });
  }

  //if cart is not empty and Product is in cart
  const item = cart.items.find((item) => item.productId.equals(productId));
  if (item) {
    if (item.quantity + quantity > product.stock) {
      return res.status(400).json({
        message: `Maximum available stock is ${product.stock}`,
      });
    }
    item.quantity += quantity;
  } else {
    cart.items.push({
      productId,
      quantity,
    });
  }
  await cart.save();
  res.status(200).json({
    success: true,
    cart,
  });
});

exports.updateProdInCart = asyncHandler(async (req, res, next) => {
  const { quantity } = req.body;
  const { productId } = req.params;
  const userId = req.user.userId;

  // validate quantity

  if (!quantity || quantity < 1) {
    return res.status(400).json({
      message: "Quantity must be greater than 0",
    });
  }

  // find product

  const product = await Product.findById(productId);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  // stock check

  if (quantity > product.stock) {
    return res.status(400).json({
      message: `Only ${product.stock} items available`,
    });
  }

  // find cart

  const cart = await Cart.findOne({
    userId,
  });

  if (!cart) {
    return res.status(404).json({
      message: "Cart not found",
    });
  }

  // find cart item

  const item = cart.items.find((item) => item.productId.equals(productId));

  if (!item) {
    return res.status(404).json({
      message: "Product not found in cart",
    });
  }

  // update quantity

  item.quantity = quantity;

  await cart.save();

  res.status(200).json({
    success: true,
    message: "Cart updated successfully",
    cart
  });
});

exports.deleteProdInCart = asyncHandler(async (req, res, next) => {
  const { productId } = req.params;
  const userId = req.user.userId;
  
  const cart = await Cart.findOne({
    userId,
  })
  if (!cart) {
    return res.status(404).json({
      message: "Cart not found",
    });
  }
  const itemIndex = cart.items.findIndex((item) => item.productId.equals(productId));

  if (itemIndex === -1) {
    return res.status(404).json({
      message: "Product not found in cart",
    });
  }
  cart.items.splice(itemIndex,1);
  await cart.save();
  res.status(200).json({
    success: true,
    message: "Product Deleted from cart sucessfully",
    cart
  })
});

exports.deleteCart = asyncHandler(async (req,res,next) =>{
    const userId = req.user.userId;
    const cart = await Cart.findOne({
        userId
    })
    if(!cart){
        return res.status(404).json({
            message: "Cart not Found",
        })
    }

    cart.items = [];
    await cart.save();
    res.status(200).json({
        success: true,
        message: "Empyted Cart!!"
    })
})
