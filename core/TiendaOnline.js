// Importamos la clase base Tienda (POO: herencia)
import Tienda from "./Tienda.js";
import ItemCarrito from "../domain/ItemCarrito.js";

// POO: Clase TiendaOnline hereda de Tienda (POO: herencia, polimorfismo)
// Permite extender funcionalidades, como calcular envío y sobreescribir finalizarCompra
export default class TiendaOnline extends Tienda {

  // Constructor de la subclase
  constructor(nombre, catalogo) {
    // POO: Llamada a constructor de la clase base
    super(nombre, catalogo);
  }

  // POO: Método de instancia que calcula el costo de envío
  calcularEnvio() {
    const subtotal = this.carrito.subtotal();              // método de instancia Carrito
    const descuento = this.carrito.descuentoEscalonado();  // método de instancia Carrito
    const totalConIGV = (subtotal - descuento) + this.carrito.igv(); // cálculo usando métodos de Carrito

    
    return totalConIGV >= 100 ? 0 : 10;
  }

  // POO: Polimorfismo: sobreescribe método finalizarCompra() de Tienda
  // Permite agregar envío al resumen de la compra
  finalizarCompra(cliente) {
    const items = this.carrito.items(); // obtener ítems del carrito (encapsulamiento)

    // Validación: carrito vacío
    if (items.length === 0) {
      console.log(" El carrito está vacío. No se puede finalizar la compra.");
      return null;
    }

    // POO: copia de ítems del carrito para registrar la venta sin afectar el carrito original (encapsulamiento)
    const copiaItems = items.map(item => ({
      producto: item.producto,   // acceso a atributo de clase Producto
      cantidad: item.cantidad,   // atributo de ItemCarrito
      subtotal: item.subtotal()  // método de instancia de ItemCarrito
    }));

    // Crear resumen de la compra (POO: composición con Carrito y Cliente)
    const resumen = {
      subtotal: this.carrito.subtotal(),             // método Carrito
      descuento: this.carrito.descuentoEscalonado(), // método Carrito
      igv: this.carrito.igv(),                       // método Carrito
      envio: this.calcularEnvio(),                   // método de TiendaOnline
      total: this.carrito.total(),                   // método Carrito
      items: copiaItems                              // encapsulamiento de items
    };

    // Registrar compra en historial del cliente (POO: composición)
    copiaItems.forEach(item => cliente.agregarCompra(item));

    // Registrar ventas en la tienda (POO: encapsulamiento)
    this.ventas.push(...copiaItems);

    // Vaciar el carrito después del registro (POO: método de instancia Carrito)
    this.carrito.vaciar();

    
    return resumen;
  }
}