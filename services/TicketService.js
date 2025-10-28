import chalk from "chalk";

// POO: TicketService es una clase de servicio con métodos estáticos
// Se encarga de renderizar el ticket de compra en consola
export default class TicketService {

  // POO: método estático, no requiere instancia
  // recibe objetos de tipo Tienda (POO: composición con Carrito) y Cliente
  static renderTicket(tienda, cliente, resumen) {

    const items = tienda.carrito.items(); // uso de método de instancia de Carrito para acceder a los ItemCarrito

    // Encabezado del ticket
    console.log(chalk.cyan("\n RESUMEN DE COMPRA"));
    console.log(chalk.white("------------------------------------------"));
    console.log(
      `${chalk.bold("Producto".padEnd(20))}${chalk.bold("Cant.".padEnd(6))}${chalk.bold("Precio".padEnd(8))}${chalk.bold("Subtotal")}`
    );
    console.log(chalk.white("------------------------------------------"));

    // POO: iteración sobre ItemCarrito para mostrar datos (encapsulamiento)
    items.forEach(item => {
      console.log(
        `${item.producto.nombre.padEnd(20)}${item.cantidad.toString().padEnd(6)}S/${item.producto.precio.toFixed(2).padEnd(7)}S/${item.subtotal().toFixed(2)}`
      );
    });

    console.log(chalk.white("------------------------------------------"));

    // Totales y cálculos: se pasan como resumen, calculados por Carrito y TiendaOnline
    console.log(chalk.yellow(`Subtotal: S/${resumen.subtotal.toFixed(2)}`));
    console.log(chalk.yellow(`Descuento: S/${resumen.descuento.toFixed(2)}`));
    console.log(chalk.yellow(`IGV (18%): S/${resumen.igv.toFixed(2)}`));
    console.log(chalk.yellow(`Envío: S/${resumen.envio.toFixed(2)}`));
    console.log(chalk.blue.bold(`TOTAL FINAL: S/${(resumen.total + resumen.envio).toFixed(2)}`));

    // Mensaje de éxito
    console.log(chalk.green("\n¡Gracias por su compra!"));
  }
}