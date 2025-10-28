export default class Producto {
  constructor(id, nombre, precio, categoria) {
    // POO: atributos de instancia de la clase Producto
    this.id = id;             // Identificador único
    this.nombre = nombre;     // Nombre del producto
    this.precio = precio;     // Precio unitario
    this.categoria = categoria; // Categoría (panadería, lácteos, etc.)
  }

  // POO: método de instancia que devuelve el precio formateado como string
  precioFormateado() {
    return this.precio.toFixed(2); // Formatea a 2 decimales
  }

  // POO: método de instancia que retorna un objeto JSON del producto
  toJSON() {
    return {
      id: this.id,
      nombre: this.nombre,
      precio: this.precio,
      categoria: this.categoria
    };
  }
}