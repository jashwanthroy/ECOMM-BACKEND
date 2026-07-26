const Order = require("../models/order.model");
const User = require("../models/user.model");

const VALID_STATUS_TRANSITIONS = {
    pending: ["processing", "cancelled"],
    processing: ["shipped"],
    shipped: ["delivered"],
    delivered: [],
    cancelled: []
};


exports.getOrderDetails = async (orderId, userId) => {

    const order = await Order.findById(orderId)
        .populate("products.productId");

    if (!order) {
        throw new Error("Order not found");
    }

    const user = await User.findById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    return {
        order,
        user
    };
};

exports.markOrderProcessing = async (orderId) => {

    const order = await Order.findById(orderId);

    if (!order) {
        throw new Error("Order not found");
    }

    if (order.status !== "pending") {
        throw new Error(
            `Cannot mark ${order.status} order as processing`
        );
    }

    order.status = "processing";

    await order.save();

    return order;
};

exports.getMyOrders = async (
    userId,
    page = 1,
    limit = 10
) => {

    const skip = (page - 1) * limit;

    const orders = await Order.find({ userId })
        .populate({
            path: "products.productId",
            select: "title price images category"
        })
        .sort({
            createdAt: -1
        })
        .skip(skip)
        .limit(limit)
        .lean();

    const totalOrders = await Order.countDocuments({
        userId
    });

    return {

        orders,

        totalOrders,

        currentPage: page,

        totalPages: Math.ceil(totalOrders / limit)

    };
};


exports.adminUpdateOrderStatus = async (
    orderId,
    newStatus
) => {

    const order = await Order.findById(orderId);

    if (!order) {
        throw new Error("Order not found");
    }

    const allowedTransitions =
        VALID_STATUS_TRANSITIONS[order.status];

    if (!allowedTransitions.includes(newStatus)) {

        throw new Error(
            `Cannot change status from ${order.status} to ${newStatus}`
        );

    }

    order.status = newStatus;

    await order.save();

    return order;
};