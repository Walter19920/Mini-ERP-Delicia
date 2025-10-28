export default class ItemCarrito {
  constructor(producto, cantidad) {
    // POO: atributos de instancia
    // Composición: cada ItemCarrito contiene un objeto Producto
    this.producto = producto; // Producto agregado al carrito
    this.cantidad = cantidad; // Cantidad del producto
  }

  // POO: método de instancia que calcula subtotal de este ítem
  subtotal() {
    // Multiplica el precio del producto por la cantidad
    return this.producto.precio * this.cantidad;
  }
}