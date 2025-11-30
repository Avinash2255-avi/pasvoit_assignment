import { Link } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import CartContext from '../context/CartContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartItems } = useContext(CartContext);

    const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

    return (
        <nav className="bg-gray-800 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold">Pasovit Clothing</Link>
                <div className="flex items-center space-x-4">
                    <Link to="/products" className="hover:text-gray-300">Shop</Link>
                    <Link to="/cart" className="hover:text-gray-300 relative">
                        Cart
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full px-1">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                    {user ? (
                        <>
                            <span className="text-gray-300">Hi, {user.name}</span>
                            <button onClick={logout} className="hover:text-red-400">Logout</button>
                        </>
                    ) : (
                        <Link to="/login" className="hover:text-gray-300">Login</Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
