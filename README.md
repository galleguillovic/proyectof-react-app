# React App PILARTECNO - Galleguillo Victoria 
¡Hola! Este es mi trabajo del modulo de React en el PoloTecnológico, siendo esta la última entrega. 

Mi proyecto se trata de una aplicación web para la gestión de productos llamada, por el momento, "TuInventario". En esta aplicación mi objetivos eran poder visualizar los productos disponibles tanto en el inicio de la pagina como en un listado en su sección especifica. Tuve en mente hacer algo dinámico y con una interfaz sencilla y fácil de entender, tanto a la hora de visualizar los productos como a la de agregar más productos, eliminarlos, filtrarlos, buscarlos y editar su cantidad. Siento que con las enseñanzas de mis profesoras puedo llegar a hacer algo básico, pero funcional.

Los cambios en esta última entrega son principalmente la aplicación de estilos, aunque también hice una revisión y borré archivos y funciones, los cuales cree en los principios del proyecto y luego  quedaron obsoletos mejorar la organizacón y estructura del proyecto. Especificamente "ListProducts.jsx" y su respectivo CSS dejaron de formar parte del flujo de la aplicación y "dividí" sus responsabilidades en los archivos "Home.jsx" y "Inventory.jsx".


¿Qué tecnologías usé?
1. React: mi framework principal para construit la interfaz. Recomendado por mi profesora Marianella y visto en clases;facilita el manejo de estados y actualizaciones dinámicas.
2. Vite: usado como bunfler y servidor de desarrollo, me sirvió su recarga instantánea y creo que es amigable con comandos sencillos para quienes estamos iniciando.
3. React Router DOM: lo usé para manejar la navegación entre las páginas principales, lo preferí porque evita el recargo de la página completa, permite un enrutamiento moderno con vistas dinámicas en aplicaciones SPA y brinda una buena experience del usuario al simplificar la configuración de redirecciones y el manejo de errores.
4. Material UI (MUI): usé esta librería como guía de componentes de interfaz, ya que me ayudó a acelerar el desarrollo y mantener un diseño moderno y profesional. En mi entrega final, terminaré de aplicar estilos personalizados con clases CSS.
5. Estado global simulado con un Service (productService.js): implementé un servicio en memoria para manejar los productos (mock database) y para simular la suscripción a datos en tiempo real y otras operaciones básicas.
6. Hooks de React: usados para manejar el estado local del formulario de carga de productos, el listado de productos y actualizaciones, estos ayudaban a mantener una lógica y separar dentro de cada componente.



¿Qué secciones tiene mi trabajo?
1. Inicio/Home: tuve la idea en mente de una aplicación amigable que muestre algunas estadisticas relacionadas a los productos del inventario, así como también que estos sean visibles con todas su información, ya que siento que en el listado(Tabla de inventario) se pierden algunos detalles u información.
2. Navbar + Drawer (menú lateral): diseñé una barra superior (navbar) que se mantenga fija y un botón de menú que abre un Drawer lateral, el cual contiene la navegaión hacia otros sectores de la aplicación web, los cuales son "Agregar producto" y "Inventario de productos"
3. Inventario de productos: esta es la parte más administrativa de mi proyecto. Muestra una tabla de todos los productos, sus nombres, sus categorías, sus precios y sus cantidades disponibles (editables), así como también tiene la opción de eliminar productos y un searcher para agilizar la busqueda. También tiene un filtro para los productos (Ordenar de A-Z, Ordenar por precios).
4. Agregar producto: en esta sección ppodemos hayar un formulario simple para la carga de nuevos productos, hay casillas que te piden la información necesaria, la cual es obligatoria, y también está la opción para cargar una imagen. Si no llenas el formulario como corresponde, saltará un anuncio de error de carga. Además, los productos que se suban en este formulario aparecerán en el inicio con su respectiva Card y en el listado para el control de inventario. 
