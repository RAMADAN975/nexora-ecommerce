import React, { createContext, useContext, useEffect, useState } from "react";

export const productsStore = createContext({});

const ProductsContext = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [filteredproducts, setFilterdProducts] = useState([]);
  const [categoriesProducts, setCategoriesProducts] = useState("all");
  const [sortProducts, setSortProducts] = useState("featured");
  const [searchInput, setSearchInput] = useState("");

  const getProducts = async () => {
    const apiLink = "https://fakestoreapi.com/products";
    try {
      const req = await fetch(apiLink);
      const res = await req.json();
      console.log();

      setProducts(res);
      setFilterdProducts(res);
    } catch (err) {
      console.log(err.message);
    }
  };

  const filterAndSortProducts = () => {
    let result = [...products];

    // Category
    if (categoriesProducts !== "all") {
      result = result.filter(
        (product) => product.category === categoriesProducts,
      );
    }

    // Sort
    if (sortProducts === "top-rated") {
      result.sort((a, b) => b.rating.rate - a.rating.rate);
    } else if (sortProducts === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortProducts === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    // Search
    if (searchInput.trim() !== "") {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(searchInput.toLowerCase()),
      );
    }

    setFilterdProducts(result);
  };

  //   const searchProducts = () => {
  //     let search = products.filter((product) =>
  //       product.title.toLowerCase().includes(searchInput.toLowerCase()),
  //     );
  //     setFilterdProducts(search);
  //   };

  useEffect(() => {
    getProducts();
    // searchProducts();
  }, []);

  useEffect(() => {
    filterAndSortProducts();
  }, [products, sortProducts, categoriesProducts, searchInput]);

  return (
    <productsStore.Provider
      value={{
        products,
        getProducts,
        filterAndSortProducts,
        setSortProducts,
        setCategoriesProducts,
        filteredproducts,
        setSearchInput,
        searchInput,
      }}
    >
      {children}
    </productsStore.Provider>
  );
};

export default ProductsContext;

export const useProducts = () => useContext(productsStore);
