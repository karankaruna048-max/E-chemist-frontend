// src/api/endpoints.js

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/'; // fallback to '/' if not set

const endpoints = {
  products: `${BASE_URL}products/`,
  productById: (id) => `${BASE_URL}product/${id}`,

  brands: `${BASE_URL}brand/`,
  brandById: (id) => `${BASE_URL}brand/${id}`,

  categories: `${BASE_URL}categories/`,
  categoryById: (id) => `${BASE_URL}categories/${id}`,
};

export default endpoints;
