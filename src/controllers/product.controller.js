const express = require("express");

const redisClient = require("../config/redis")

const asyncHandler = require("../middlewares/asyncHandler");

const Product = require("../models/product.model");
const CustomError = require("../utils/customError");

//create Product
exports.createProduct = asyncHandler(async (req, res, next) => {
  // console.log("method");
  const prod = await Product.insertOne(req.body);
  
  seed();
  res.status(201).json({
    success: true,
  });
});

//show all products to the user
exports.getProducts = asyncHandler(async (req,res,next)=>{

    const cacheKey = "products";
    const cachedProducts = await redisClient.get(cacheKey)
    if(cachedProducts){
        console.log("CACHE HIT")
        return res.status(200).json(
          JSON.parse(cachedProducts)
        )
    }
    console.log("CACHE MISS")
    const prod = await Product.find({})
    await redisClient.set(
      cacheKey,
      JSON.stringify(prod),
      {
        EX: 300
      }
    )
    return res.status(200).json({
      prod
    })
})

//show products by search using keyword
exports.searchProducts = asyncHandler(async (req,res,next)=>{
  try {
    const {search} = req.query;
    let query = {};
    if(search){
      query.title = {
        $regex: search,
        $options: 'i'
      }
    }
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const products = await Product.find(query).skip(skip).limit(limit).lean();
    res.status(200).json({
      success: true,
      count: products.length,
      products
    })
  } catch (error) {
    res.staus(500).json({
      message: error.message
    })
  }
})
