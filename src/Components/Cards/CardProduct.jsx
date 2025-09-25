import * as React from 'react';
import { Card, CardContent, Typography, Button } from "@mui/material"
import { useState } from "react";
import "./CardProduct.css";

export const CardProduct = ({ product }) => {
  const [showMore, setShowMore] = useState(false);

return (
    <Card className="cardStyle" key={product._id}>
      <div className="cardContentWrapper">
        <CardContent className="contentP">

          <img
            src={product?.imagen || "/placeholder.png"}
            alt={product?.nombre}
            className="cardProductImage"
          />
          <Typography variant="h6">{product?.nombre}</Typography>
          <Typography variant="subtitle1"> $ {product?.precio}</Typography>
          <Typography variant="subtitle2">Cantidad: {product?.stock}</Typography>

          {showMore && (
            <>
              <Typography variant="subtitle2">Categoría: {product?.categoria}</Typography>
              <Typography variant="subtitle2">Descripción: {product?.descripcion}</Typography>
            </>
          )}
        </CardContent>

        <div className="cardButtonWrapper">
          <Button
            variant="outlined"
            className='CardButton'
            onClick={() => setShowMore((prev) => !prev)}
          >
            {showMore ? "Mostrar menos" : "Mostrar más"}
          </Button>
        </div>
      </div>
    </Card>
  );
};