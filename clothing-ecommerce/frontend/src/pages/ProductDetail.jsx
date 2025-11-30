import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import CartContext from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);
    const [product, setProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState('');
    const [qty, setQty] = useState(1);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await api.get(`/products/${id}`);
                setProduct(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (!selectedSize) {
            alert('Please select a size');
            return;
        }
        addToCart(product, selectedSize, Number(qty));
        navigate('/cart');
    };

    if (!product) return <div>Loading...</div>;

    return (
        <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/2">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full rounded-lg shadow-lg"
                />
            </div>
            <div className="md:w-1/2">
                <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
                <p className="text-gray-600 mb-4">{product.category}</p>
                <p className="text-2xl font-bold mb-4">${product.price}</p>
                <p className="mb-6">{product.description}</p>

                <div className="mb-6">
                    <h3 className="font-semibold mb-2">Size:</h3>
                    <div className="flex space-x-2">
                        {product.sizes.map((size) => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`px-4 py-2 border rounded ${selectedSize === size
                                        ? 'bg-black text-white border-black'
                                        : 'bg-white text-black border-gray-300 hover:border-black'
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mb-6">
                    <h3 className="font-semibold mb-2">Quantity:</h3>
                    <select
                        value={qty}
                        onChange={(e) => setQty(e.target.value)}
                        className="border rounded p-2 w-20"
                    >
                        {[...Array(product.stock > 10 ? 10 : product.stock).keys()].map(
                            (x) => (
                                <option key={x + 1} value={x + 1}>
                                    {x + 1}
                                </option>
                            )
                        )}
                    </select>
                </div>

                <button
                    onClick={handleAddToCart}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductDetail;
