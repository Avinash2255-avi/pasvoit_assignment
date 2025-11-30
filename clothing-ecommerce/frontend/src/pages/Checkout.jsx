import { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CartContext from '../context/CartContext';
import AuthContext from '../context/AuthContext';
import api from '../services/api';

const Checkout = () => {
    const { cartItems, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const total = cartItems.reduce((acc, item) => acc + item.qty * item.product.price, 0);

    useEffect(() => {
        if (!user) {
            navigate('/login?redirect=/checkout');
        }
    }, [user, navigate]);

    const placeOrderHandler = async () => {
        try {
            const orderItems = cartItems.map((item) => ({
                product: item.product._id,
                name: item.product.name,
                size: item.size,
                qty: item.qty,
                price: item.product.price,
            }));

            const { data } = await api.post('/orders', {
                orderItems,
                totalPrice: total,
            });

            clearCart();
            navigate(`/order/${data._id}`);
        } catch (error) {
            console.error(error);
            alert('Order failed');
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-2/3">
                    <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
                    <p className="mb-4 text-gray-600">
                        (Mock Checkout - No address required for this demo)
                    </p>
                    <h2 className="text-xl font-semibold mb-4">Payment Method</h2>
                    <p className="mb-4 text-gray-600">
                        (Mock Checkout - No payment required for this demo)
                    </p>
                </div>
                <div className="md:w-1/3">
                    <div className="bg-gray-100 p-6 rounded shadow">
                        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                        <div className="space-y-2 mb-4">
                            {cartItems.map((item) => (
                                <div
                                    key={`${item.product._id}-${item.size}`}
                                    className="flex justify-between text-sm"
                                >
                                    <span>
                                        {item.product.name} ({item.size}) x{item.qty}
                                    </span>
                                    <span>${item.product.price * item.qty}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t pt-4 flex justify-between text-xl font-bold mb-6">
                            <span>Total:</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <button
                            onClick={placeOrderHandler}
                            className="w-full bg-black text-white py-3 rounded hover:bg-gray-800"
                        >
                            Place Order
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
