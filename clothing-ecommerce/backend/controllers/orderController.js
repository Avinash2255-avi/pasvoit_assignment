const Order = require('../models/Order');
const Cart = require('../models/Cart');
const sendEmail = require('../utils/sendEmail');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = async (req, res) => {
    const {
        orderItems,
        totalPrice,
    } = req.body;

    if (orderItems && orderItems.length === 0) {
        res.status(400).json({ message: 'No order items' });
        return;
    } else {
        const order = new Order({
            user: req.user._id,
            items: orderItems,
            totalPrice,
            status: 'Pending',
        });

        const createdOrder = await order.save();

        // Clear user's cart
        await Cart.findOneAndDelete({ user: req.user._id });

        // Send confirmation email
        const message = `
            <h1>Thank you for your order!</h1>
            <p>Order ID: ${createdOrder._id}</p>
            <p>Date: ${new Date(createdOrder.orderDate).toLocaleDateString()}</p>
            <h3>Items:</h3>
            ${createdOrder.items
                .map(
                    (item) =>
                        `<p>${item.name} (${item.size}) x${item.qty} - $${item.price}</p>`
                )
                .join('')}
            <h2>Total: $${createdOrder.totalPrice}</h2>
        `;

        try {
            await sendEmail({
                email: req.user.email,
                subject: `Order Confirmation - #${createdOrder._id}`,
                message,
            });
        } catch (error) {
            console.error('Email could not be sent', error);
        }

        res.status(201).json(createdOrder);
    }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res) => {
    const order = await Order.findById(req.params.id).populate(
        'user',
        'name email'
    );

    if (order) {
        res.json(order);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
};

module.exports = {
    addOrderItems,
    getOrderById,
};
