export default class Catalogo {
  constructor() {
    // POO: atributo de clase, estructura interna para almacenar productos (encapsulamiento)
    // Map clave: producto.id, valor: objeto Producto (composición)
    this.productos = new Map();
  }

  // POO: método para agregar producto al catálogo (encapsulamiento)
  agregar(producto) {
    this.productos.set(producto.id, producto); // Inserta objeto Producto en Map
  }

  // POO: método que devuelve todos los productos (encapsulamiento)
  listar() {
    return Array.from(this.productos.values()); // Convierte Map a array de objetos Producto
  }

  // método para buscar producto por ID 
  buscarPorId(id) {
    return this.productos.get(id); // Devuelve un objeto Producto
  }

  // POO: método para buscar producto por nombre (uso de composición)
  buscarPorNombre(nombre) {
    const nombreNormalizado = nombre.trim().toLowerCase();
    return Array.from(this.productos.values()).filter(
      p => p.nombre.toLowerCase() === nombreNormalizado // Filtra objetos Producto
    );
  }

  // POO: método que devuelve los top productos más caros (polimorfismo)
  topMasCaros(n = 3) {
    return this.listar() // Llama al método listar() de esta clase
      .sort((a, b) => b.precio - a.precio) // Ordena objetos Producto por atributo precio
      .slice(0, n); // Devuelve los primeros productos
  }
}