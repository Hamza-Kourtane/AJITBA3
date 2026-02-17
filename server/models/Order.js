const mongoose = require('mongoose');

const orderSchema = mongoose.Schema(
    {
        customer: {
            fullName: { type: String, required: true },
            phone: { type: String, required: true },
            whatsapp: { type: String },
            city: { type: String, required: true },
            address: { type: String, required: true },
            notes: { type: String },
        },
        orderItems: [
            {
                title: { type: String, required: true },
                qty: { type: Number, required: true },
                image: { type: String, required: true },
                isFramed: { type: Boolean, required: true },
                price: { type: Number, required: true },
                product: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Product',
                    required: true,
                },
            },
        ],
        totalPrice: { type: Number, required: true },
        isPaid: { type: Boolean, default: false },
        isDelivered: { type: Boolean, default: false },
        status: { type: String, default: 'Pending' }, // Pending, Processing, Shipped, Delivered, Cancelled
    },
    {
        timestamps: true,
    }
);

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
