// store.js
import { create } from 'zustand';

// Simulação de banco de dados e autenticação
const fakeUser = { email: 'dracula@transilvania.com' };

export const useStore = create((set) => ({
  user: null,
  cart: [],

  // Funções de Autenticação
  login: async (email, password) => {
    if (email === fakeUser.email && password === 'senha') {
      set({ user: fakeUser });
      return Promise.resolve(fakeUser);
    }
    return Promise.reject(new Error('Email ou senha incorretos.'));
  },
  signup: async (email, password) => {
    // Simulação de registro
    set({ user: { email } });
    return Promise.resolve({ email });
  },
  logout: () => {
    set({ user: null, cart: [] });
  },

  // Funções do Carrinho
  addToCart: (product) => {
    set((state) => ({ cart: [...state.cart, product] }));
  },
  removeFromCart: (index) => {
    set((state) => {
      const newCart = [...state.cart];
      newCart.splice(index, 1);
      return { cart: newCart };
    });
  },
  clearCart: () => {
    set({ cart: [] });
  },
}));
