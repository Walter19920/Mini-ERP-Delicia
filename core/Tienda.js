import chalk from "chalk";
import Carrito from "../domain/Carrito.js";

export default class Tienda {
  constructor(nombre, catalogo) {
    this.nombre = nombre;     // Atributo público: nombre de la tienda
    this.catalogo = catalogo; // Atributo público: catálogo de productos (composición)
    this.carrito = new Carrito(); // composición, cada tienda tiene su carrito (instancia de Carrito)
    this.ventas = [];              // Array para registrar ventas de la tienda (encapsulamiento de estado)
  }
  // método de instancia, agrega un producto al catálogo
  agregarProducto(producto) {
    this.catalogo.agregar(producto);
  }
  // POO: método de instancia
  // Permite agregar productos al carrito usando ID o nombre exacto
  // Demuestra uso de composición: Carrito como atributo y métodos de instancia
  // Permite agregar producto tanto por ID como por nombre exacto
  agregarAlCarritoPorId(identificador, cantidad) {
  let producto = null;

  const id = Number(identificador);
  if (!isNaN(id)) {
    producto = this.catalogo.buscarPorId(id);  // uso de método Catalogo.buscarPorId() (encapsulamiento)
  }

  if (!producto) {
    producto = this.catalogo.listar().find(
      p => p.nombre.toLowerCase() === identificador.toLowerCase()
    );
  }
  // Validación: producto no encontrado
  if (!producto) {
    console.log(chalk.red(` Producto "${identificador}" no encontrado.`));
    return null;
  }
  // Validación: cantidad correcta
  if (isNaN(cantidad) || cantidad <= 0) {
    console.log(chalk.red(" Cantidad inválida. Debe ser mayor a 0."));
    return null;
  }
  // usar método de instancia Carrito.agregar() (encapsulamiento de la colección items)
  this.carrito.agregar(producto, cantidad);  
  return producto;
}

  finalizarCompra(cliente) {
    const items = this.carrito.items(); // Obtiene los ítems del carrito (método de instancia)
    if (items.length === 0) {
      console.log(chalk.red(" El carrito está vacío. No se puede finalizar la compra."));
      return;
    }

    items.forEach(item => cliente.agregarCompra(item)); //agregamos cada ItemCarrito al historial del cliente (composición)
    this.ventas.push(...items);  // Registrar ventas de la tienda (encapsulamiento de array ventas)
    // Confirmación al usuario
    console.log(chalk.green(` Compra finalizada para ${cliente.nombre}.`));
    // Vaciar carrito tras finalizar compra (POO: método de instancia Carrito.vaciar())
    this.carrito.vaciar();
  }
}