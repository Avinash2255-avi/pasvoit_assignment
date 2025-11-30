import { useEffect, useState } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

const Home = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await api.get('/products?limit=8');
                setProducts(data.products);
            } catch (error) {
                console.error(error);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div>
            <div className="bg-gray-100 p-8 rounded-lg mb-8 text-center">
                <h1 className="text-4xl font-bold mb-4">Welcome to Pasovit Clothing</h1>
                <p className="text-xl mb-6">Discover the latest trends in fashion.</p>
                <Link
                    to="/products"
                    className="bg-black text-white px-6 py-3 rounded-lg text-lg hover:bg-gray-800"
                >
                    Shop Now
                </Link>
                <h1 style={{ marginTop: '10px' }}>Please Login to Shop</h1>
            </div>

            <h2 className="text-2xl font-bold mb-4">Featured Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default Home;
