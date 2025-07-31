// src/services/apiService.js

import endpoints from './api/endpoints.js';
import { get, post, patch } from './api/method.js';

// Products
export const getProducts = (data) => get(endpoints.products, data);
export const getProductById = (id) => get(endpoints.productById(id));
export const createProduct = (data) => post(endpoints.products, data);
export const updateProduct = (id, data) => patch(endpoints.productById(id), data);

// Brands
export const getBrands = () => get(endpoints.brands);
export const getBrandById = (id) => get(endpoints.brandById(id));
export const createBrand = (data) => post(endpoints.brands, data);
export const updateBrand = (id, data) => patch(endpoints.brandById(id), data);

// Categories
export const getCategories = () => get(endpoints.categories);
export const getCategoryById = (id) => get(endpoints.categoryById(id));
export const createCategory = (data) => post(endpoints.categories, data);
export const updateCategory = (id, data) => patch(endpoints.categoryById(id), data);
