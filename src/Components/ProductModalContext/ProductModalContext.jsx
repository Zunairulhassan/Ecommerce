// src/context/ProductModalContext.jsx
import React, { createContext, useState, useContext } from 'react';
import ProductDetailModal from '../../Components/ProductDetailComponent/ProductDetailComponent';

const ProductModalContext = createContext();

export const useProductModal = () => useContext(ProductModalContext);

export const ProductModalProvider = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeProductModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <ProductModalContext.Provider value={{ openProductModal, closeProductModal }}>
      {children}
      {isModalOpen && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={closeProductModal}
        />
      )}
    </ProductModalContext.Provider>
  );
};
