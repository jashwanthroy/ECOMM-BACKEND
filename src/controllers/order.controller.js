const asyncHandler = require("../middlewares/asyncHandler");

const Cart = require("../models/cart.model");
const Product = require("../models/product.model");
const Order = require("../models/order.model");
const Transaction = require("../models/transaction.model");
const orderService = require("../services/order.service")
const orderQueue = require("../queues/orderQueue");

exports.placeOrder = asyncHandler(async (req, res) => {

    const userId = req.user.userId;


    const cart = await Cart.findOne({ userId })
        .populate("items.productId");

    if (!cart || cart.items.length === 0) {
        return res.status(400).json({
            success: false,
            message: "Cart is empty"
        });
    }


    let totalAmount = 0;

    const orderProducts = [];

    for (const item of cart.items) {

        const product = item.productId;

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        if (product.stock < item.quantity) {

            return res.status(400).json({
                success: false,
                message: `${product.title} has only ${product.stock} left`
            });

        }

        totalAmount += product.price * item.quantity;

        orderProducts.push({

            productId: product._id,

            quantity: item.quantity,

            price: product.price

        });

    }


    const order = await Order.create({

        userId,

        products: orderProducts,

        totalAmount,

        status: "pending"

    });


    for (const item of cart.items) {

        await Product.findByIdAndUpdate(

            item.productId._id,

            {

                $inc: {

                    stock: -item.quantity

                }

            }

        );

    }
    await Transaction.create({

        orderId: order._id,

        amount: totalAmount,

        paymentStatus: "pending",

        paymentMethod: "cod"

    });


    cart.items = [];

    await cart.save();


    await orderQueue.add(

        "order-confirmation",

        {

            orderId: order._id,

            userId

        },

        {

            attempts: 3,

            backoff: {

                type: "exponential",

                delay: 5000

            },

            removeOnComplete: true,

            removeOnFail: false

        }

    );

    res.status(201).json({

        success: true,

        message: "Order placed successfully",

        order

    });

});


exports.getMyOrders = asyncHandler(async (req, res) => {

    const userId = req.user.userId;

    const page = parseInt(req.query.page) || 1;

    const limit = parseInt(req.query.limit) || 10;

    const data = await orderService.getMyOrders(
        userId,
        page,
        limit
    );

    res.status(200).json({

        success: true,

        ...data

    });

});

exports.updateOrderStatus = asyncHandler(async (req, res) => {

    const { orderId } = req.params;

    const { status } = req.body;

    if (!status) {

        return res.status(400).json({

            success: false,

            message: "Status is required"

        });

    }

    const order =
        await orderService.adminUpdateOrderStatus(
            orderId,
            status
        );

    res.status(200).json({

        success: true,

        message: "Order status updated successfully",

        order

    });

});

exports.getOrderById = asyncHandler(async (req, res) => {

    const { orderId } = req.params;

    const order = await Order.findById(orderId)
        .populate("products.productId");

    if (!order) {

        return res.status(404).json({

            success: false,

            message: "Order not found"

        });

    }

    res.status(200).json({

        success: true,

        order

    });

});

exports.getAllOrders = asyncHandler(async (req, res) => {

    const page = parseInt(req.query.page) || 1;

    const limit = parseInt(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const orders = await Order.find()

        .populate("userId", "name email")

        .populate("products.productId")

        .sort({

            createdAt: -1

        })

        .skip(skip)

        .limit(limit);

    const totalOrders =
        await Order.countDocuments();

    res.status(200).json({

        success: true,

        totalOrders,

        currentPage: page,

        totalPages:
            Math.ceil(totalOrders / limit),

        orders

    });

});