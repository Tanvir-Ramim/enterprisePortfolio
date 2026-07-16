const express = require("express");
const _ = express.Router();
const { ifCache, setCache } = require("../../../middleware/cache");
const {
  getNavbar,
  sideBarDisplayProduct,
} = require("../../../controller/sidebarController");
_.get("/", ifCache, getNavbar, setCache); // sideBar brand and category

//** filter api from side  */
_.get(`/:brandName/:categoryName`, ifCache, sideBarDisplayProduct, setCache); //GET /Mirpur/r4?page=1&limit=10&min_price=11160&max_price=21000&orderby=popularity/low_to_high/high_to_low/new_arrival/discount

module.exports = _;
// import React, { useState, useEffect, useRef } from 'react';

// const ProductList = () => {
//   const [products, setProducts] = useState([]);
//   const [page, setPage] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const loader = useRef(null);

//   useEffect(() => {
//     // Function to call the API and fetch products
//     const fetchProducts = async (page) => {
//       setLoading(true);
//       // Replace the URL with your actual endpoint
//       const response = await fetch(`/api/products?page=${page}&limit=10`);
//       const data = await response.json();
//       setProducts((prevProducts) => [...prevProducts, ...data.products]);
//       setLoading(false);
//     };

//     fetchProducts(page);
//   }, [page]);

//   useEffect(() => {
//     // Initialize IntersectionObserver
//     const options = {
//       root: null, // Use the viewport as root
//       rootMargin: '20px',
//       threshold: 1.0,
//     };

//     const observer = new IntersectionObserver((entities) => {
//       const target = entities[0];
//       if (target.isIntersecting) {
//         setPage((prev) => prev + 1);
//       }
//     }, options);

//     if (loader.current) {
//       observer.observe(loader.current);
//     }

//     // Clean up the observer
//     return () => {
//       if (loader.current) {
//         observer.unobserve(loader.current);
//       }
//     };
//   }, []);

//   return (
//     <div>
//       <h2>Product List</h2>
//       <ul>
//         {products.map((product) => (
//           <li key={product.id}>{product.name}</li>
//         ))}
//       </ul>
//       {loading && <p>Loading...</p>}
//       <div ref={loader}></div>
//     </div>
//   );
// };

// export default ProductList;
