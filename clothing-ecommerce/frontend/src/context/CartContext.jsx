import { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import AuthContext from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const { user } = useContext(AuthContext);
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const fetchCart = async () => {
            if (user) {
                try {

                    setCartItems(data.items);
                } catch (error) {
                    console.error(error);
                }
            } else {
                const localCart = localStorage.getItem('cartItems');
                if (localCart) {
                    setCartItems(JSON.parse(localCart));
                }
            }
        };

        fetchCart();
    }, [user]);

    useEffect(() => {
        if (!user) {
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
        }
    }, [cartItems, user]);

    const addToCart = async (product, size, qty) => {
        if (user) {
            try {
                const { data } = await api.post('/cart/add', {
                    productId: product._id,
                    size,
                    qty,
                });
                setCartItems(data.items);
            } catch (error) {
                console.error(error);
            }
        } else {
            const existingItem = cartItems.find(
                (item) => item.product._id === product._id && item.size === size
            );

            if (existingItem) {
                setCartItems(
                    cartItems.map((item) =>
                        item.product._id === product._id && item.size === size
                            ? { ...item, qty: item.qty + qty }
                            : item
                    )
                );
            } else {
                setCartItems([...cartItems, { product, size, qty }]);
            }
        }
    };

    const removeFromCart = async (productId, size) => {
        if (user) {
            try {
                const { data } = await api.delete('/cart/remove', {
                    data: { productId, size },
                });
                setCartItems(data.items);
            } catch (error) {
                console.error(error);
            }
        } else {
            setCartItems(
                cartItems.filter(
                    (item) => !(item.product._id === productId && item.size === size)
                )
            );
        }
    };

    const updateQty = async (productId, size, qty) => {
        if (user) {
            try {
                const { data } = await api.put('/cart/update', {
                    productId,
                    size,
                    qty,
                });
                setCartItems(data.items);
            } catch (error) {
                console.error(error);
            }
        } else {
            setCartItems(
                cartItems.map((item) =>
                    item.product._id === productId && item.size === size
                        ? { ...item, qty }
                        : item
                )
            );
        }
    }

    const clearCart = () => {
        setCartItems([]);
        if (!user) {
            localStorage.removeItem('cartItems');
        }
    };

    return (
        <CartContext.Provider
            value={{ cartItems, addToCart, removeFromCart, updateQty, clearCart }}
        >
            {children}
        </CartContext.Provider>
    );
};

export default CartContext;
