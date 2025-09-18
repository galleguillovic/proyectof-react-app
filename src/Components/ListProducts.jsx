import { useEffect, useState } from "react";
import { CardProduct } from "./Cards/CardProduct";
import { CircularProgress, Typography, Alert } from "@mui/material";
import "./ListProducts.css";


export const ListProducts = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [productsList, setProductsList] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const products = getProducts();
      if (!products || products.length === 0) {
        throw new Error("No se pudo cargar la lista de productos");
      }
      setProductsList(products);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  if (isLoading) return <CircularProgress color="secondary" />;

  if (error) return <Alert severity="error">{error}</Alert>;

  if (!productsList.length)
    return <Typography variant="h6">No hay productos disponibles</Typography>;

  return (
    <div className="listproducts">
      {productsList.map((product) => (
        <CardProduct key={product._id} product={product} />
      ))}
    </div>
  );
};