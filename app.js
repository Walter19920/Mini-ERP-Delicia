// ======================= IMPORTACIONES =======================

import promptSync from "prompt-sync";
import { productos } from "./data/productos.js";  // Importa la lista de productos semilla (objetos de la clase Producto)
import Producto from "./domain/Producto.js";  // Clase Producto
import Catalogo from "./domain/Catalogo.js";  // Clase Catalogo que gestiona productos
import Cliente from "./domain/Cliente.js";   // Clase Cliente con historial de compras
import TiendaOnline from "./core/TiendaOnline.js"; // Clase que hereda de Tienda
import TicketService from "./services/TicketService.js"; // Servicio para generar tickets
import ReporteService from "./services/ReporteService.js"; // Servicio para reportes
import chalk from "chalk";

// Configurar prompt para leer entradas del usuario
const prompt = promptSync({ sigint: true });

// Crea un objeto Catalogo (encapsulación)
const catalogo = new Catalogo();
productos.forEach(p => catalogo.agregar(p));

const tienda = new TiendaOnline("Delicia Online", catalogo); // Crear tienda online
const cliente = new Cliente(prompt("Ingrese el nombre del cliente: ")); // Crear cliente

let opcion = "0";  // Inicializar variable para menú


// ======================= MENÚ PRINCIPAL =======================
do {
  
  console.log(chalk.cyan("\n===== MINI-ERP DELICIA ====="));
  console.log("1. Registrar venta");
  console.log("2. Listar productos");
  console.log("3. Buscar producto");
  console.log("4. Ver carrito");
  console.log("5. Calcular total");
  console.log("6. Generar ticket");
  console.log("7. Reportes");
  console.log("8. Salir");

  opcion = prompt("Seleccione una opción: ");

  switch (opcion) {
  // Registrar venta
  case "1":
  console.log(chalk.yellow("\n Registrar venta"));
  let continuar = true;
  // Solicitar ID o nombre del producto
  while (continuar) {
    const idONombre = prompt("Ingrese ID o nombre completo del producto a agregar: ").trim();
    const cantidadStr = prompt("Ingrese cantidad: ").trim();
    const cantidad = parseInt(cantidadStr);

    if (!idONombre || isNaN(cantidad) || cantidad <= 0) {
      console.log(chalk.red(" Datos inválidos. Intente nuevamente."));
    } else {
      // POO: llamar método de TiendaOnline -> Carrito para agregar producto
      tienda.agregarAlCarritoPorId(idONombre, cantidad);
    }
    // Preguntar si desea agregar otro producto
    const respuesta = prompt("¿Desea agregar otro producto? (s/n): ").trim().toLowerCase();
    if (respuesta !== "s") continuar = false; // Salir del bucle si no desea seguir
  }
  break;

  // ------------------- OPCIÓN 2: LISTAR PRODUCTOS -------------------
  case "2":
  console.log(chalk.yellow("\n Productos disponibles:"));
  console.log(chalk.yellow("--------------------------------------------------------"));
  console.log(
    chalk.white.bold("ID".padEnd(4)) +
    chalk.white.bold("Nombre".padEnd(20)) +
    chalk.white.bold("Precio".padEnd(10)) +
    chalk.white.bold("Categoría")
  );
  console.log(chalk.yellow("--------------------------------------------------------"));
// POO: uso de método Catalogo.listar() para obtener todos los productos (encapsulamiento)
  catalogo.listar().forEach(p => {
    let categoriaColor;
    switch (p.categoria.toLowerCase()) {
      case "panadería":
        categoriaColor = chalk.magenta;
        break;
      case "lácteos":
        categoriaColor = chalk.cyan;
        break;
      case "bebidas":
        categoriaColor = chalk.blue;
        break;
      case "snacks":
        categoriaColor = chalk.green;
        break;
      default:
        categoriaColor = chalk.white;
    }
    // Mostrar cada producto con colores según categoría
    console.log(
      chalk.yellow(p.id.toString().padEnd(4)) +
      chalk.green(p.nombre.padEnd(20)) +
      chalk.magenta(`S/${p.precio.toFixed(2)}`.padEnd(10)) +
      categoriaColor(p.categoria)
    );
  });
  break;
// ------------------- OPCIÓN 3: BUSCAR PRODUCTO -------------------
       case "3":
      let seguirBuscando = true;
      while (seguirBuscando) {
        console.log(chalk.cyan.bold(" BÚSQUEDA DE PRODUCTO"));
        const nombre = prompt(chalk.yellow("Ingrese nombre del producto a buscar: ")).trim();
        // POO: uso de Catalogo.buscarPorNombre() (encapsulamiento de lógica de búsqueda)
        const encontrados = catalogo.buscarPorNombre(nombre);

        if (encontrados.length > 0) {
          console.log(chalk.green.bold(" Producto(s) encontrado(s):"));
          console.log(chalk.white("------------------------------------------"));
          encontrados.forEach(p => {
            console.log(
              `${chalk.blueBright(p.nombre.padEnd(20))}  ` +
              `${chalk.magenta("S/" + p.precio.toFixed(2).padEnd(8))}  ` +
              `${chalk.gray("(" + p.categoria + ")")}`
            );
          });
          console.log(chalk.white("------------------------------------------"));
        } else {
          console.log(chalk.red.bold(" Producto no encontrado."));
        }
        // Preguntar si desea seguir buscando
        const respuesta = prompt(chalk.yellow("¿Desea buscar otro producto? (s/n): ")).trim().toLowerCase();
        if (respuesta !== "s") seguirBuscando = false;
        
      }
      break;
   // ------------------- OPCIÓN 4: VER CARRITO -------------------
  case "4":
  let seguirCarrito = true;

  while (seguirCarrito) {
    // POO: uso de Carrito.items() (encapsulamiento de la colección de ItemCarrito)
    const items = tienda.carrito.items();
    if (items.length === 0) {
      console.log(chalk.red("\n El carrito está vacío"));
      break;
    }

    // Encabezado del carrito
    console.log(chalk.cyan.bold("\n Carrito actual:"));
    console.log(
      chalk.white( "ID".padEnd(4) + "Producto".padEnd(20) + "Cant.".padEnd(8) + "Precio".padEnd(10) + "Subtotal")
    );
    console.log(chalk.gray("------------------------------------------"));

    // Mostrar cada ítem del carrito
    items.forEach(i => {
      console.log(
        chalk.cyan(i.producto.id.toString().padEnd(4)) +
        chalk.blue(i.producto.nombre.padEnd(20)) +
        chalk.yellow(i.cantidad.toString().padEnd(8)) +
        chalk.magenta(`S/${i.producto.precio.toFixed(2).padEnd(10)}`) +
        chalk.green(`S/${i.subtotal().toFixed(2)}`)
      );
    });
    console.log(chalk.gray("------------------------------------------"));

    // Submenú carrito
    console.log(chalk.cyan("\nOpciones del carrito:"));
    console.log(chalk.yellow("1. Eliminar un producto"));
    console.log(chalk.yellow("2. Vaciar carrito"));
    console.log(chalk.yellow("3. Volver al menú principal"));

    const opcionCarrito = prompt(chalk.cyan("Seleccione una opción: ")).trim();

    switch (opcionCarrito) {
      case "1":
        const idONombre = prompt(chalk.yellow("Ingrese ID o nombre del producto a eliminar: ")).trim();
        tienda.carrito.eliminar(idONombre); // POO: Carrito.eliminar() usa encapsulamiento para manipular #items internamente
        break;
      case "2":
        tienda.carrito.vaciar(); // POO: Carrito.vaciar() limpia los ítems; encapsulamiento de la colección privada
        break;
      case "3":
        seguirCarrito = false; // Volver al menú principal
        break;
      default:
        console.log(chalk.red(" Opción no válida, intente nuevamente."));
    }
  }
  break;
// ------------------- OPCIÓN 5: CALCULAR TOTAL -------------------
    case "5":
      // Obtener valores usando métodos de Carrito
      const sub = tienda.carrito.subtotal();   // Subtotal sin descuentos
      const desc = tienda.carrito.descuentoEscalonado(); // Descuento aplicado
      const igv = tienda.carrito.igv(); // IGV 18%
      const total = tienda.carrito.total(); // Total final
      console.log(chalk.yellow(`Subtotal: S/${sub.toFixed(2)}`));
      console.log(chalk.yellow(`Descuento: S/${desc.toFixed(2)}`));
      console.log(chalk.yellow(`IGV (18%): S/${igv.toFixed(2)}`));
      console.log(chalk.blue.bold(`Total: S/${total.toFixed(2)}`));
      break;
// ------------------- OPCIÓN 6: GENERAR TICKET -------------------
    case "6":
      // POO: resumenPreview usa métodos de Carrito y TiendaOnline (composición y herencia)
      const resumenPreview = {
      items: tienda.carrito.items(),
      subtotal: tienda.carrito.subtotal(),
      descuento: tienda.carrito.descuentoEscalonado(),
      igv: tienda.carrito.igv(),
      total: tienda.carrito.total(),
      envio: tienda instanceof TiendaOnline ? tienda.calcularEnvio() : 0,
  };
  // POO: TicketService es clase con métodos estáticos, encapsula lógica de tickets
  TicketService.renderTicket(tienda, cliente, resumenPreview);
  // Confirmar si se desea finalizar la compra
  const confirmar = prompt(chalk.yellow("¿Desea finalizar la compra? (s/n): ")).trim().toLowerCase();

  if (confirmar === "s") {
    const resumenFinal = tienda.finalizarCompra(cliente); // POO: TiendaOnline.finalizarCompra() sobrescribe método de Tienda (polimorfismo)
    console.log(chalk.green(` Compra finalizada con éxito para ${cliente.nombre}.`));
  } else {
    console.log(chalk.cyan("  Compra no finalizada. Puede seguir agregando productos."));
  }
  break;
// ------------------- OPCIÓN 7: REPORTES -------------------
    case "7":
  console.log(chalk.cyan("\n REPORTES DEL DÍA\n"));

  // POO: ReporteService es clase con métodos estáticos, encapsula lógica de reportes
  console.log(chalk.magenta(" Top 3 productos más caros:"));
  const topCaros = ReporteService.topMasCaros(tienda.catalogo, 3); // POO: uso de Catalogo (composición)
  if (topCaros.length === 0) {
    console.log(chalk.red("No hay productos en el catálogo."));
  } else {
    topCaros.forEach((p, idx) => {
      console.log(
        chalk.yellow(`${idx + 1}.`) + " " +
        chalk.green(p.nombre.padEnd(20)) +
        chalk.cyan(`S/${p.precio.toFixed(2)}`)
      );
    });
  }
  console.log();

  // Productos más vendidos
  console.log(chalk.magenta(" Más vendidos en la sesión:"));
  const masVendidos = ReporteService.masVendidos(tienda.ventas); // POO: acceso a array de ventas (composición)
  if (masVendidos.length === 0) {
    console.log(chalk.red("No hay ventas registradas aún."));
  } else {
    masVendidos.forEach(item => {
  const subtotal = item.producto.precio * item.cantidad; // POO: uso de ItemCarrito y Producto (composición)
  console.log(
    chalk.green(item.producto.nombre.padEnd(20)) +
    chalk.yellow(` Cant.: ${item.cantidad.toString().padEnd(3)}`) +
    chalk.cyan(` Subtotal: S/${subtotal.toFixed(2)}`)
  );
});
  }
  console.log();

  // Resumen del carrito actual
  console.log(chalk.magenta(" Resumen del carrito actual:"));
  const itemsCarrito = tienda.carrito.items();  // POO: método de instancia (encapsulamiento)
  if (itemsCarrito.length === 0) {
    console.log(chalk.red("El carrito está vacío."));
  } else {
    console.log(
      chalk.white(
        "ID".padEnd(4) +
        "Producto".padEnd(20) +
        "Cant.".padEnd(8) +
        "Precio".padEnd(10) +
        "Subtotal"
      )
    );
    console.log("-".repeat(60));
    itemsCarrito.forEach(i => {
      console.log(
        chalk.blue(i.producto.id.toString().padEnd(4)) +
        chalk.green(i.producto.nombre.padEnd(20)) +
        chalk.yellow(i.cantidad.toString().padEnd(8)) +
        chalk.cyan(`S/${i.producto.precio.toFixed(2).padEnd(10)}`) +
        chalk.magenta(`S/${i.subtotal().toFixed(2)}`)
      );
    });
    console.log("-".repeat(60));

    const totalItems = itemsCarrito.reduce((acc, i) => acc + i.cantidad, 0);
    const montoAcumulado = itemsCarrito.reduce((acc, i) => acc + i.subtotal(), 0);
    console.log(
      chalk.yellow(`Total ítems: ${totalItems.toString().padEnd(5)} Monto acumulado: S/${montoAcumulado.toFixed(2)}`)
    );
  }
  console.log();
  break;
    // ------------------- OPCIÓN 8: SALIR -------------------
    case "8":
      console.log(chalk.green(" Gracias por usar el sistema Mini‑ERP Delicia"));
      break;

    default:
      console.log(chalk.red("Opción no válida, por favor intente nuevamente."));
  }
} while (opcion !== "8");