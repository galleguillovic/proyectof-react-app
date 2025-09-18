import { useState, useEffect } from "react";
import { Navbar } from "./Components/Navbar";
import { MenuDrawer } from "./Components/MenuDrawer";
import { Routes, Route } from "react-router-dom";
import { Home } from "./Pages/Home"
import { AddProduct } from "./Pages/AddProduct"
import { Inventory } from "./Pages/Inventory.jsx";
import { subscribeToProducts } from "./Services/productService";
import "./App.css";



function App() {
  const [isOpenDrawer, setIsOpenDrawer] = useState(false);
  const [productos, setProductos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const unsubscribe = subscribeToProducts((updatedProducts) => {
        setProductos(updatedProducts);
        setIsLoading(false);
      });

      return () => unsubscribe();
        } catch (err) {
      setError("Error al cargar productos");
      setIsLoading(false);
        }
  }, []);

  return (
    <>
      <Navbar setIsOpenDrawer={setIsOpenDrawer} />
      <MenuDrawer
        isOpenDrawer={isOpenDrawer}
        setIsOpenDrawer={setIsOpenDrawer} />

      <Routes>
        <Route path="/" element={<Home products={productos} isLoading={isLoading} error={error} />} />
        <Route path="/inventory" element={ <Inventory products={productos} setProducts={setProductos} isLoading={isLoading} error={error}/>} />
        <Route path="/addproduct" element={<AddProduct />}/>
        </Routes>
    </>
  );
}

export default App;
