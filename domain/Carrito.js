import ItemCarrito from "./ItemCarrito.js"; // Importa la clase ItemCarrito (POO: composición, un Carrito tiene varios ItemCarrito)
import chalk from "chalk"; // Importa chalk para colores en consola

export default class Carrito {
  #items; // POO: encapsulamiento, propiedad privada que guarda los ítems del carrito

  constructor() {
    this.#items = new Map(); // Inicializa Map privado para almacenar ItemCarrito, clave: producto.id, valor: ItemCarrito
  }

  // método para agregar productos al carrito
  // Si ya existe el producto, acumula la cantidad (comportamiento de objetos)
  agregar(producto, cantidad) {
    if (isNaN(cantidad) || cantidad <= 0) { // Validación de cantidad
      console.log(chalk.red(" Cantidad inválida. Debe ser mayor a 0."));
      return;
    }

    if (this.#items.has(producto.id)) { // Verifica si ya existe en el carrito
      const item = this.#items.get(producto.id);
      item.cantidad += cantidad; // modificando el estado interno del objeto ItemCarrito
    } else {
      this.#items.set(producto.id, new ItemCarrito(producto, cantidad)); // Crea nuevo ItemCarrito (POO: composición)
    }

    console.log(
      chalk.green(
        ` ${producto.nombre} agregado al carrito (${cantidad} unidades). ` +
        chalk.cyan(`Precio: S/${producto.precio.toFixed(2)}`)
      )
    );
  }

  // método para eliminar un producto del carrito por ID o nombre
  eliminar(identificador) {
    identificador = identificador.toString().trim().toLowerCase();
    let eliminado = false;

    for (const [key, item] of this.#items.entries()) { // Recorre los ItemCarrito (POO: iteración sobre objetos)
      if (
        item.producto.id.toString() === identificador ||
        item.producto.nombre.toLowerCase() === identificador
      ) {
        this.#items.delete(key); // Elimina el ItemCarrito del Map
        console.log(chalk.yellow(`  ${item.producto.nombre} eliminado del carrito.`));
        eliminado = true;
        break;
      }
    }

    if (!eliminado) { // Mensaje si no se encontró
      console.log(chalk.red(` Producto "${identificador}" no encontrado en el carrito.`));
    }

    return eliminado; // Devuelve true si se eliminó
  }

  // método para vaciar el carrito (modifica estado interno)
  vaciar() {
    this.#items.clear(); 
    console.log(chalk.yellow(" Carrito vaciado."));
  }

  // POO: método que devuelve los ItemCarrito como array (encapsulamiento)
  items() {
    return Array.from(this.#items.values());
  }

  // POO: calcula subtotal usando métodos de cada ItemCarrito (polimorfismo: subtotal() de ItemCarrito)
  subtotal() {
    return this.items().reduce((acc, item) => acc + item.subtotal(), 0);
  }

  // método para calcular descuento escalonado basado en subtotal
  descuentoEscalonado() {
    const sub = this.subtotal();
    if (sub >= 100) return sub * 0.15;
    if (sub >= 50) return sub * 0.10;
    if (sub >= 20) return sub * 0.05;
    return 0;
  }

  // calcula IGV basado en subtotal y descuento (uso de métodos internos de la clase)
  igv() {
    return (this.subtotal() - this.descuentoEscalonado()) * 0.18;
  }

  // calcula total final combinando subtotal, descuento e IGV
  total() {
    return this.subtotal() - this.descuentoEscalonado() + this.igv();
  }
}