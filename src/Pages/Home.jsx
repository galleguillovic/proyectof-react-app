import { CardProduct } from "../Components/Cards/CardProduct";
import { CircularProgress, Typography, Card, CardContent, Alert } from "@mui/material";
import ProductionQuantityLimitsIcon from '@mui/icons-material/ProductionQuantityLimits'; 
import InventoryIcon from '@mui/icons-material/Inventory';
import "./Home.css";

export const Home = ({ products, isLoading, error }) => {
  if (isLoading) return <CircularProgress color="secondary" />;
  if (error) return <Alert severity="error">Error: {error}</Alert>;

  const stockCount = products.filter((p) => p.stock > 0).length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;

  return (
    <div className="home-container">
      <div className="home-stats">
        <Card className="Card-box">
          <CardContent className="card-content-flex">
            <InventoryIcon fontSize="large" className="card-icon" />
            <div className="card-text">
              <Typography variant="h6">Productos en stock</Typography>
              <Typography variant="h4">{stockCount}</Typography>
            </div>
          </CardContent>
        </Card>
        <Card className="Card-box">
          <CardContent className="card-content-flex">
            <ProductionQuantityLimitsIcon fontSize="large" className="card-icon" />
            <div className="card-text">
              <Typography variant="h6">Productos sin stock</Typography>
              <Typography variant="h4">{outOfStockCount}</Typography>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="home-products">
        {products.map((product) => (
          <CardProduct key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};