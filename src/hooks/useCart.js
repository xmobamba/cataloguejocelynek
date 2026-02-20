'use client';
import { useState, useEffect } from 'react';

export default function useCart() {
    const [cart, setCart] = useState([]);

    // Charger le panier au démarrage
    useEffect(() => {
        const savedCart = localStorage.getItem('jocelyne-k-cart');
        if (savedCart) {
            try {
                setCart(JSON.parse(savedCart));
            } catch (e) {
                console.error("Erreur lors du chargement du panier", e);
                setCart([]);
            }
        }
    }, []);

    const addToCart = (product) => {
        setCart((prevCart) => {
            const newCart = [...prevCart, product];
            localStorage.setItem('jocelyne-k-cart', JSON.stringify(newCart));
            return newCart;
        });
    };

    const removeFromCart = (productId) => {
        setCart((prevCart) => {
            const newCart = prevCart.filter(item => item.id !== productId);
            localStorage.setItem('jocelyne-k-cart', JSON.stringify(newCart));
            return newCart;
        });
    };

    const clearCart = () => {
        setCart([]);
        localStorage.removeItem('jocelyne-k-cart');
    };

    return { cart, addToCart, removeFromCart, clearCart };
}
