'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();

// Pricing Catalog (Shared Logic)
const PRICING = {
    noFrame: { 1: 30, 2: 55, 3: 75, 4: 99, 5: 120, 6: 140, 7: 160, 8: 180, 9: 205, 10: 230 },
    framed: { 1: 89, 2: 170, 3: 249, 4: 329, 5: 399, 6: 469, 7: 539, 8: 599, 9: 679, 10: 749 }
};

const calculateItemPrice = (qty, isFramed) => {
    const table = isFramed ? PRICING.framed : PRICING.noFrame;
    if (table[qty]) return table[qty];

    // Logic for > 10 (Linear based on max tier unit price)
    const maxTier = 10;
    const basePrice = table[maxTier];
    const unitPriceLast = basePrice / maxTier;
    const excess = qty - maxTier;
    return basePrice + (excess * unitPriceLast);
};


export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load cart from local storage on mount
    useEffect(() => {
        const storedCart = localStorage.getItem('cart');
        if (storedCart) {
            setCart(JSON.parse(storedCart));
        }
        setIsLoaded(true);
    }, []);

    // Save cart to local storage whenever it changes
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('cart', JSON.stringify(cart));
        }
    }, [cart, isLoaded]);

    const addToCart = (product, qty, isFramed) => {
        // Determine price based on frame selection and specific product data if available
        // For now, prompt says fixed prices per tier, but usually we add unit price here.
        // The prompt says "1 Poster - 30dh", "1 Framed Poster - 89dh".
        // We will calculate total in the cart view based on TOTAL quantity of posters?
        // OR per product? "Pricing: 1 Poster - 30dh...". This implies volume discount.
        // Logic: We need to count total posters in cart to apply discount?
        // "1 Poster - 30dh" usually means "Price for 1". "2 Posters - 55dh" means total 55.
        // Implementation: We'll store items with base attributes. Price calculation happens in Cart view or helper.
        // HOWEVER, standard e-commerce usually stores unit price.
        // Let's store the item and handle pricing logic in the Cart component for the "bundle" discounts.
        // Or we store the "current" unit price? No, bundle discount applies to the checkout total.

        // Check if item already exists (same ID and frame option)
        const existingItem = cart.find(
            (item) => item.product === product._id && item.isFramed === isFramed
        );

        if (existingItem) {
            setCart(
                cart.map((item) =>
                    item.product === product._id && item.isFramed === isFramed
                        ? { ...item, qty: item.qty + qty }
                        : item
                )
            );
            toast.success('Updated quantity in cart');
        } else {
            setCart([
                ...cart,
                {
                    product: product._id,
                    title: product.title,
                    image: product.image,
                    isFramed,
                    qty,
                    // We'll store a "base unit price" just for reference/fallback, but real logic is global.
                    // Frame price is 89, Unframed is 30 (for 1).
                    unitPrice: isFramed ? product.priceWithFrame : product.priceWithoutFrame,
                },
            ]);
            toast.success('Added to cart');
        }
    };

    const removeFromCart = (id, isFramed) => {
        setCart(cart.filter((item) => !(item.product === id && item.isFramed === isFramed)));
        toast.info('Removed from cart');
    };

    const clearCart = () => {
        setCart([]);
    };

    // Pricing Logic Helper
    const calculateTotal = () => {
        return cart.reduce((total, item) => {
            // Calculate price for THIS item line based on its Quantity and Frame status
            // This implements "Per Product Quantity Discount"
            const itemPrice = calculateItemPrice(item.qty, item.isFramed);
            return total + itemPrice;
        }, 0);
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                clearCart,
                cartTotal: calculateTotal(),
                cartCount: cart.reduce((acc, item) => acc + item.qty, 0),
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
