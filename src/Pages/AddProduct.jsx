import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../Services/productService";
import { Button, Card, CardContent, CardHeader, Stack, TextField } from "@mui/material";
import "./AddProduct.css";


const initialState = {
  nombre: "",
  descripcion: "",
  precio: "",
  stock: "",
  categoria: "",
  imagen: "",
};

export const AddProduct = () => {
  const [valueProduct, setValueProduct] = useState(initialState);
  const navigate = useNavigate(); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValueProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addProduct({
        ...valueProduct,
        precio: Number(valueProduct.precio),
        stock: Number(valueProduct.stock),
      });

      alert("Se ha agregado con éxito");
      setValueProduct(initialState); 
      navigate("/"); 
    } catch (err) {
      console.error(err);
      alert("Error al agregar producto");
    }
  };

  return (
  <div className="form-box">
    <Card className="form-title" component="form" onSubmit={handleSubmit} noValidate>
      <CardHeader
        title="Nuevo Producto"
        subheader="Carga un producto al inventario"
      />
      <CardContent className="form-product">
        <Stack className="text-form" spacing={2}>
          <TextField 
            label="Nombre"
            name="nombre"
            value={valueProduct.nombre}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Descripción"
            name="descripcion"
            value={valueProduct.descripcion}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Precio"
            name="precio"
            type="number"
            value={valueProduct.precio}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Stock"
            name="stock"
            type="number"
            value={valueProduct.stock}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Categoría"
            name="categoria"
            value={valueProduct.categoria}
            onChange={handleChange}
            required
            fullWidth
          />
           <TextField
            type="file"
            name="imagen"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                setValueProduct((prev) => ({ ...prev, imagen: URL.createObjectURL(file),
      }));
    }
  }}
  fullWidth
/>  

          <Button type="submit" variant="contained">
            Guardar producto
          </Button>
        </Stack>
      </CardContent>
    </Card>
  </div>
  );
};