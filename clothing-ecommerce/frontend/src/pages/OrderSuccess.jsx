import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

const OrderSuccess = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(null);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const { data } = await api.get(`/orders/${id}`);
                setOrder(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchOrder();
    }, [id]);

    if (!order) return <div>Loading...</div>;

    return (
        <div className="max-w-2xl mx-auto text-center mt-10">
            <div className="bg-green-100 text-green-800 p-4 rounded mb-8 inline-block">
                <svg
                    className="w-16 h-16 mx-auto mb-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                    ></path>
                </svg>
                <h1 className="text-2xl font-bold">Order Placed Successfully!</h1>
            </div>
            <p className="mb-4">
                Thank you for your order. A confirmation email has been sent to{' '}
                <strong>{order.user.email}</strong>.
            </p>
            <p className="mb-8 text-gray-600">Order ID: {order._id}</p>
            <Link
                to="/products"
                className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800"
            >
                Continue Shopping
            </Link>
        </div>
    );
};

export default OrderSuccess;
