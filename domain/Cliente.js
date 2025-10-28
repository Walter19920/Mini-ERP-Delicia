export default class Cliente {
  constructor(nombre) {
    // POO: atributos de instancia (encapsulamiento)
    this.nombre = nombre;       // Nombre del cliente
    this.historial = [];        // Historial de compras (composición con ItemCarrito)
  }

  // POO: método de instancia para agregar una compra al historial
  agregarCompra(item) {
    this.historial.push(item); // Composición: guarda objetos ItemCarrito
  }

  // POO: método de instancia para calcular total gastado por el cliente
  totalGastado() {
    // Itera sobre el historial de compras y suma los subtotales de cada ItemCarrito
    return this.historial.reduce((acc, i) => acc + i.subtotal(), 0);
  }
}