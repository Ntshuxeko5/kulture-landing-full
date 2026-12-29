"use client";
import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load cart from API on mount
  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/cart');
      if (response.ok) {
        const result = await response.json();
        setCartItems(result.data);
      }
    } catch (error) {
      console.error('Error loading cart:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1, size = null, color = null) => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity, size, color })
      });

      if (response.ok) {
        const result = await response.json();
        setCartItems(result.data);
        return { success: true };
      } else {
        return { success: false, error: 'Failed to add item to cart' };
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      return { success: false, error: 'Network error' };
    } finally {
      setIsLoading(false);
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/cart', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: itemId, quantity })
      });

      if (response.ok) {
        const result = await response.json();
        setCartItems(result.data);
        return { success: true };
      } else {
        return { success: false, error: 'Failed to update cart item' };
      }
    } catch (error) {
      console.error('Error updating cart item:', error);
      return { success: false, error: 'Network error' };
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/cart?id=${itemId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        await loadCart(); // Reload cart after removal
        return { success: true };
      } else {
        return { success: false, error: 'Failed to remove item from cart' };
      }
    } catch (error) {
      console.error('Error removing from cart:', error);
      return { success: false, error: 'Network error' };
    } finally {
      setIsLoading(false);
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      // In a real app, you'd fetch product details to get the price
      // For now, we'll use a mock price calculation
      const mockPrice = 399; // Default price
      return total + (mockPrice * item.quantity);
    }, 0);
  };

  const getCartItemCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const value = {
    cartItems,
    isLoading,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    getCartTotal,
    getCartItemCount,
    loadCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}