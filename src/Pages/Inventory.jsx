import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, CircularProgress, Alert, Typography, TextField, Box, Button, Menu, MenuItem } from "@mui/material";
import { Add, Remove } from "@mui/icons-material";
import TuneIcon from "@mui/icons-material/Tune";
import { subscribeToProducts, updateProductStock, deleteProduct } from "../Services/productService";
import DeleteIcon from "@mui/icons-material/Delete";
import "./Inventory.css";

export const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const open = Boolean(anchorEl);

  useEffect(() => {
    try {
      const unsubscribe = subscribeToProducts((updatedProducts) => {
        setProducts(updatedProducts);
        setFilteredProducts(updatedProducts);
        setIsLoading(false);
      });
      return () => unsubscribe();
    } catch (err) {
      setError("Error al cargar productos");
      setIsLoading(false);
    }
  }, []);

  const handleStockChange = (id, delta) => {
    const product = products.find((p) => p._id === id);
    if (!product) return;
    const newStock = Math.max(0, product.stock + delta);
    updateProductStock(id, newStock);
  };

  const handleDelete = (id) => {
    deleteProduct(id);
  };

  // Filtrar productos
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleFilter = (type) => {
    let sorted = [...products];
    if (type === "az") {
      sorted.sort((a, b) => a.nombre.localeCompare(b.nombre));
    } else if (type === "precioAsc") {
      sorted.sort((a, b) => a.precio - b.precio);
    } else if (type === "precioDesc") {
      sorted.sort((a, b) => b.precio - a.precio);
    }
    setFilteredProducts(sorted);
    handleClose();
  };

  const finalProducts = filteredProducts.filter((p) =>
    p.nombre.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) return <CircularProgress color="secondary" />;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (!products.length)
    return <Typography>No hay productos en el inventario</Typography>;

  return (
    <div className="table-buttons">
      <Box>
      <div className="buttons">
        {/* Botón Filtrar */}
          <Button
            variant="contained"
            startIcon={<TuneIcon />}
            sx={{
              backgroundColor: "#7502aaff",
              "&:hover": { backgroundColor: "#7502aaff" },
            }}
            onClick={handleClick}
          >
            Filtrar por
          </Button>
          <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
            <MenuItem onClick={() => handleFilter("az")}>Nombre A-Z</MenuItem>
            <MenuItem onClick={() => handleFilter("precioAsc")}>
              Precio menor a mayor
            </MenuItem>
            <MenuItem onClick={() => handleFilter("precioDesc")}>
              Precio mayor a menor
            </MenuItem>
          </Menu>

        {/* Buscador */}
        <TextField
          className="search-product"
          label="Buscar producto..."
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
        />
      </div>
      </Box>

      {/* Tabla control de inventario */}
      <div className="table-inventory">
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Nombre</strong></TableCell>
              <TableCell><strong>Categoría</strong></TableCell>
              <TableCell><strong>Precio</strong></TableCell>
              <TableCell><strong>Stock</strong></TableCell>
              <TableCell><strong>Eliminar</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {finalProducts.map((product) => (
              <TableRow key={product._id}>
                <TableCell>{product.nombre}</TableCell>
                <TableCell>{product.categoria}</TableCell>
                <TableCell>${product.precio}</TableCell>
                <TableCell>
                  <IconButton
                    onClick={() => handleStockChange(product._id, -1)}
                    size="small"
                  >
                    <Remove />
                  </IconButton>
                  {product.stock}
                  <IconButton
                    onClick={() => handleStockChange(product._id, +1)}
                    size="small"
                  >
                    <Add />
                  </IconButton>
                </TableCell>
                <TableCell>
                  <IconButton
                    onClick={() => handleDelete(product._id)}
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      </div>
    </div>
  );
};