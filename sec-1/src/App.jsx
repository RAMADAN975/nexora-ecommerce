import { Route, Routes } from "react-router-dom";
import Nav from "./Components/Nav";
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import Categories from "./Pages/Categories/Categories";
import Products from "./Pages/Product/Products";
import Profile from "./Pages/Profile/Profile";
import Footer from "./Components/Footer";
import Cart from "./Pages/Cart/Cart";
import ProductsContext from "./Context/ProductsContext";

const App = () => {
  return (
    <ProductsContext>
      <div className="duration-1000">
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/products" element={<Products />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
        <Footer />
      </div>
    </ProductsContext>
  );
};

export default App;
