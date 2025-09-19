import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      console.log('Cart reducer - ADD_TO_CART:', action.payload, 'Current state:', state);
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        const updatedState = {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
          total: state.items.reduce((sum, item) => {
            if (item.id === action.payload.id) {
              return sum + (item.price * (item.quantity + action.payload.quantity));
            }
            return sum + (item.price * item.quantity);
          }, 0)
        };
        console.log('Updated existing item, new state:', updatedState);
        return updatedState;
      } else {
        const newItem = { ...action.payload };
        const newState = {
          ...state,
          items: [...state.items, newItem],
          total: state.total + (newItem.price * newItem.quantity)
        };
        console.log('Added new item, new state:', newState);
        return newState;
      }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload),
        total: state.items
          .filter(item => item.id !== action.payload)
          .reduce((sum, item) => sum + (item.price * item.quantity), 0)
      };

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
        total: state.items.map(item => {
          if (item.id === action.payload.id) {
            return { ...item, quantity: action.payload.quantity };
          }
          return item;
        }).reduce((sum, item) => sum + (item.price * item.quantity), 0)
      };

    case 'CLEAR_CART':
      return {
        items: [],
        total: 0
      };

    case 'LOAD_CART':
      console.log('Cart reducer - LOAD_CART:', action.payload);
      return action.payload;

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    total: 0
  });
  const [isLoaded, setIsLoaded] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('candlyn-cart');
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        console.log('Loading cart from localStorage:', parsedCart);
        dispatch({ type: 'LOAD_CART', payload: parsedCart });
      } else {
        console.log('No saved cart found in localStorage');
      }
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
      // Clear corrupted data
      localStorage.removeItem('candlyn-cart');
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save cart to localStorage whenever it changes (but only after initial load)
  useEffect(() => {
    if (isLoaded) {
      try {
        console.log('Saving cart to localStorage:', state);
        localStorage.setItem('candlyn-cart', JSON.stringify(state));
      } catch (error) {
        console.error('Error saving cart to localStorage:', error);
      }
    }
  }, [state, isLoaded]);

  const addToCart = async (product, quantity = 1) => {
    return new Promise((resolve, reject) => {
      try {
        dispatch({
          type: 'ADD_TO_CART',
          payload: {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images && product.images[0] ? product.images[0] : null,
            quantity
          }
        });
        resolve();
      } catch (error) {
        reject(error);
      }
    });
  };

  const removeFromCart = (productId) => {
    dispatch({
      type: 'REMOVE_FROM_CART',
      payload: productId
    });
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      dispatch({
        type: 'UPDATE_QUANTITY',
        payload: { id: productId, quantity }
      });
    }
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const getCartItemCount = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    items: state.items,
    total: state.total,
    isLoaded,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartItemCount
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
