import mongoose, { Schema, model, models } from 'mongoose';

const OrderSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    products: [
        {
            product: {
                id: String,
                name: String,
                price: Number,
            },
            quantity: {
                type: Number,
                required: true,
                min: 1,
            },
        },
    ],
    totalAmount: {
        type: Number,
        required: true,
    },
    status: {
        type: String,
        enum: ['pending', 'paid', 'shipped', 'delivered', 'cancelled'],
        default: 'pending',
    },
    paymentIntentId: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Order = models.Order || model('Order', OrderSchema);

export default Order;
