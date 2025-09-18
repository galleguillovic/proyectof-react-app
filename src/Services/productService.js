import { productsMock } from "../mock/products";

let productsDB = [...productsMock];
let subscribers = [];

// Función para notificar cambios
const notifySubscribers = () => {
  subscribers.forEach((callback) => callback(productsDB));
};


export const getProducts = () => {
  return productsDB;
};

export const subscribeToProducts = (callback) => {
  subscribers.push(callback);

  callback(productsDB);
  return () => {
    subscribers = subscribers.filter((cb) => cb !== callback);
  };
};

// Agregar producto
export const addProduct = (productData) => {
  const newProduct = {
    _id: Date.now().toString(),
    ...productData,
    fechaIngreso: new Date().toISOString(),
  };
  productsDB.push(newProduct);
  notifySubscribers();
  return newProduct;
};

// Editar stock
export const updateProductStock = (id, newStock) => {
  productsDB = productsDB.map((p) =>
    p._id === id ? { ...p, stock: newStock } : p
  );
  notifySubscribers();
};

// Eliminar producto
export const deleteProduct = (id) => {
  productsDB = productsDB.filter((p) => p._id !== id);
  notifySubscribers();
};

// Obtener producto por id
export const getProductById = (id) => {
  return productsDB.find((p) => p._id === id);
};