const mongoose = require("mongoose")

const transactionSchema = new mongoose.Schema({
    orderId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Order',
        required: [true, 'Order ID is required'],
        unique: true
    },
    amount:{
        type: Number,
        required: [true, 'Transaction amount is requried'],
        min: [0,'Amount cannot be negative']
    },
    paymentStatus:{
        type: String,
        enum: {
            values: ['pending','completed','failed','refunded'],
            message: '{VALUE} is not a valid payment status'
        },
        default: 'pending'
    },
    paymentMethod:{
        type: String,
        enum:{
            values: ['credi_card','paypal','stripe','upi','net_banking','cod'],
            message: '{VALUE} is not a supported payment method'
        },
        required: [true,'Payment Method is required']
    },
    gatewayTransactionId:{
        type: String,
        trim: true
    }
},{timestamps: true})

module.exports = mongoose.model("Transaction",transactionSchema)