// ReporteService es una clase de servicio que agrupa métodos estáticos relacionados con reportes
export default class ReporteService {

  // POO: método estático que obtiene los productos más caros del catálogo
  // Usa: encapsulamiento de Catalogo y su método listar() para obtener productos
  static topMasCaros(catalogo, n = 3) {
    const productos = catalogo.listar(); // invocación de método de instancia de otra clase
    return productos
      .sort((a, b) => b.precio - a.precio) 
      .slice(0, n); // Devuelve los primeros Top
  }

  // POO: método estático que calcula los productos más vendidos a partir de las ventas
  // Usa: objetos ItemCarrito (POO: composición de Producto en ItemCarrito)
  static masVendidos(ventas) {
    const resumen = [];

    ventas.forEach(i => {
      const existente = resumen.find(r => r.producto.id === i.producto.id);
      if (existente) {
        existente.cantidad += i.cantidad;
        existente.subtotal += i.producto.precio * i.cantidad; // acceso a atributos de instancia de Producto
      } else {
        resumen.push({
          producto: i.producto,
          cantidad: i.cantidad,
          subtotal: i.producto.precio * i.cantidad
        });
      }
    });

    
    return resumen.sort((a, b) => b.cantidad - a.cantidad);
  }

  // POO: método estático que genera un resumen del carrito actual
  // Usa: encapsulamiento de Carrito para acceder a items()
  static resumenCarrito(carrito) {
    const items = carrito.items(); // invocación de método de instancia
    const totalItems = items.reduce((acc, i) => acc + i.cantidad, 0); // Suma de cantidades
    const montoAcumulado = items.reduce((acc, i) => acc + i.subtotal(), 0); // Suma de subtotales

    // Retorna un objeto con información del carrito
    return {
      totalItems,
      montoAcumulado,
      detalle: items.map(i => ({
        id: i.producto.id,
        nombre: i.producto.nombre,
        cantidad: i.cantidad,
        precio: i.producto.precio,
        subtotal: i.subtotal() // POO: invocación de método de instancia
      }))
    };
  }
}