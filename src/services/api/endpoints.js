// src/api/endpoints.js

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/'; // fallback to '/' if not set

const endpoints = {
  products: `${BASE_URL}products/`,
  productById: (slug) => `${BASE_URL}product/${slug}`,

  brands: `${BASE_URL}brands/`,
  brandById: (slug) => `${BASE_URL}brand/${slug}`,

  categories: `${BASE_URL}categories/`,
  categoryById: (slug) => `${BASE_URL}categories/${slug}`,
};

export default endpoints;
