import React, { createContext, useContext, useState } from 'react';
import { data } from '../data';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  // Initialize cart as empty array
  const [cartItems, setCartItems] = useState([]);
  const [orderHistory, setOrderHistory] = useState([]);

  const addToCart = (product, selectedSize, selectedWeight, quantity) => {
    console.log('Adding to cart:', { product: product.title, selectedSize, selectedWeight, quantity });
    
    setCartItems(prevItems => {
      console.log('Previous cart items:', prevItems.length);
      
      // Check if the product already exists in cart
      const existingItemIndex = prevItems.findIndex(item => item.id === product.id);
      
      if (existingItemIndex !== -1) {
        console.log('Product exists in cart, updating quantities');
        // Product exists, update quantities
        const updatedItems = [...prevItems];
        const existingItem = updatedItems[existingItemIndex];
        
        if (selectedSize) {
          // Update size quantities
          const updatedSizes = existingItem.sizes.map(size => {
            if (size.id === selectedSize.id) {
              return { ...size, count: size.count + quantity };
            }
            return size;
          });
          updatedItems[existingItemIndex] = { ...existingItem, sizes: updatedSizes };
        } else if (selectedWeight) {
          // Update weight quantities
          const updatedWeight = existingItem.weight.map(weight => {
            if (weight.id === selectedWeight.id) {
              return { ...weight, count: weight.count + quantity };
            }
            return weight;
          });
          updatedItems[existingItemIndex] = { ...existingItem, weight: updatedWeight };
        }
        
        console.log('Updated cart items:', updatedItems.length);
        return updatedItems;
      } else {
        console.log('Product does not exist in cart, adding new item');
        // Product doesn't exist, add it to cart
        const newItem = { ...product };
        
        if (selectedSize) {
          // Create new item with selected size
          newItem.sizes = product.sizes.map(size => ({
            ...size,
            count: size.id === selectedSize.id ? quantity : 0
          }));
        } else if (selectedWeight) {
          // Create new item with selected weight
          newItem.weight = product.weight.map(weight => ({
            ...weight,
            count: weight.id === selectedWeight.id ? quantity : 0
          }));
        }
        
        const newItems = [...prevItems, newItem];
        console.log('New cart items:', newItems.length);
        return newItems;
      }
    });
  };

  const updateCartItem = (itemId, sizeOrWeightId, newCount) => {
    setCartItems(prevItems => {
      return prevItems.map(item => {
        if (item.id === itemId) {
          if (item.sizes) {
            const updatedSizes = item.sizes.map(size =>
              size.id === sizeOrWeightId
                ? { ...size, count: newCount }
                : size
            );
            return { ...item, sizes: updatedSizes };
          } else if (item.weight) {
            const updatedWeight = item.weight.map(weight =>
              weight.id === sizeOrWeightId
                ? { ...weight, count: newCount }
                : weight
            );
            return { ...item, weight: updatedWeight };
          }
        }
        return item;
      }).filter(item => {
        // Remove items that have no sizes or weights with count > 0
        if (item.sizes) {
          return item.sizes.some(size => size.count > 0);
        }
        if (item.weight) {
          return item.weight.some(weight => weight.count > 0);
        }
        return false;
      });
    });
  };

  const getTotalAmount = () => {
    return cartItems.reduce(
      (total, item) =>
        total +
        (item.sizes
          ? item.sizes.reduce(
              (sum, size) => sum + size.count * size.price,
              0
            )
          : item.weight
          ? item.weight.reduce(
              (sum, weight) => sum + weight.count * weight.price,
              0
            )
          : 0),
      0
    );
  };

  const completeOrder = () => {
    const currentDate = new Date();
    const orderDate = currentDate.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    
    const orderTime = currentDate.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });

    // Create order object
    const newOrder = {
      id: Date.now(), // Simple ID generation
      date: orderDate,
      time: orderTime,
      items: cartItems.filter(item => 
        (item.sizes && item.sizes.some(size => size.count > 0)) ||
        (item.weight && item.weight.some(weight => weight.count > 0))
      ),
      total: getTotalAmount()
    };

    // Add to order history
    setOrderHistory(prevHistory => [newOrder, ...prevHistory]);

    // Clear cart
    setCartItems([]);

    return newOrder;
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const value = {
    cartItems,
    addToCart,
    updateCartItem,
    getTotalAmount,
    completeOrder,
    clearCart,
    orderHistory,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
