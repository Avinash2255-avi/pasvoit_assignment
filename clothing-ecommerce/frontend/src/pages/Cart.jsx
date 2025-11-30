import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CartContext from '../context/CartContext';

const Cart = () => {
    const { cartItems, removeFromCart, updateQty } = useContext(CartContext);
    const navigate = useNavigate();

    const total = cartItems.reduce((acc, item) => acc + item.qty * item.product.price, 0);

    const checkoutHandler = () => {
        navigate('/login?redirect=/checkout');
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <div className="text-center">
                    <p className="text-xl mb-4">Your cart is empty</p>
                    <Link to="/products" className="text-blue-600 hover:underline">
                        Go Back
                    </Link>
                </div>
            ) : (
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-2/3">
                        {cartItems.map((item) => (
                            <div
                                key={`${item.product._id}-${item.size}`}
                                className="flex items-center justify-between border-b py-4"
                            >
                                <div className="flex items-center space-x-4">
                                    <img
                                        src={item.product.image}
                                        alt={item.product.name}
                                        className="w-20 h-20 object-cover rounded"
                                    />
                                    <div>
                                        <Link
                                            to={`/product/${item.product._id}`}
                                            className="font-semibold hover:text-blue-600"
                                        >
                                            {item.product.name}
                                        </Link>
                                        <p className="text-gray-600 text-sm">Size: {item.size}</p>
                                        <p className="font-bold">${item.product.price}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <select
                                        value={item.qty}
                                        onChange={(e) =>
                                            updateQty(
                                                item.product._id,
                                                item.size,
                                                Number(e.target.value)
                                            )
                                        }
                                        className="border rounded p-1"
                                    >
                                        {[...Array(item.product.stock > 10 ? 10 : item.product.stock).keys()].map(
                                            (x) => (
                                                <option key={x + 1} value={x + 1}>
                                                    {x + 1}
                                                </option>
                                            )
                                        )}
                                    </select>
                                    <button
                                        onClick={() => removeFromCart(item.product._id, item.size)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="md:w-1/3">
                        <div className="bg-gray-100 p-6 rounded shadow">
                            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                            <div className="flex justify-between mb-2">
                                <span>Items:</span>
                                <span>{cartItems.reduce((acc, item) => acc + item.qty, 0)}</span>
                            </div>
                            <div className="flex justify-between text-xl font-bold mb-6">
                                <span>Total:</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <button
                                onClick={checkoutHandler}
                                className="w-full bg-black text-white py-3 rounded hover:bg-gray-800"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
