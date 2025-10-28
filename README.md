#  Mini-ERP **Delicia**
#  Sistema de Gestión de Ventas en Consola — Panadería & Pastelería

---

## Descripción del Proyecto

**Mini-ERP Delicia** es una aplicación de consola interactiva desarrollada en **JavaScript (ES Modules)** que simula el funcionamiento de un pequeño sistema de gestión de ventas para una panadería-pastelería.  
El sistema implementa de forma práctica los principios de la **Programación Orientada a Objetos (POO)**, utilizando clases, herencia, modularidad y servicios especializados.

Su propósito es servir como herramienta didáctica y demostrativa de un flujo completo de ventas —desde el registro de productos hasta la generación de reportes— todo ejecutado directamente en consola con una interfaz visual amigable.

---

###  Objetivo general
Desarrollar un **Mini-ERP modular** que gestione ventas simuladas, aplicando conceptos de POO y buenas prácticas.
###  Objetivos específicos
- Aplicar encapsulación, herencia y composición de clases.  
- Implementar servicios de negocio independientes (tickets y reportes).  
- Manejar estructuras dinámicas con arreglos y objetos.  
- Mejorar la experiencia en consola usando colores con `chalk`.  
- Simular un flujo real de tienda en línea, con descuentos, IGV y envío.

---

## Estructura del Sistema

mini-erp-delicia/
│
├─ package.json             # Configuración del proyecto y dependencias
│
├─ app.js                   # Punto de entrada (controla el menú principal)
│
├─ domain/ 
│ ├─ Producto.js            # Define atributos y métodos de un producto
│ ├─ ItemCarrito.js         # Representa un ítem dentro del carrito
│ ├─ Carrito.js             # Gestiona productos, subtotal, IGV y descuentos
│ ├─ Catalogo.js            # Almacena y administra la lista de productos
│ └─ Cliente.js             # Representa al cliente y sus compras realizadas
│
├─ services/ 
│ ├─ TicketService.js       # Crea y muestra el resumen detallado de compra
│ └─ ReporteService.js      # Genera reportes del día 
│
├─ core/ 
│ ├─ Tienda.js              # Clase base para registrar ventas
│ └─ TiendaOnline.js        # Extiende Tienda e implementa cálculo de envío y compra final
│
├─ data/ 
│ └─ productos.js           # Lista semilla con más de 10 productos disponibles
│
└─ README.md                # Documentación general del proyecto

## Principales Características

- Sistema totalmente modular con **ES Modules**  
- Menú interactivo y dinámico  
- Gestión completa del **carrito de compras**  
- Cálculo automático de:
- Subtotal  
- Descuento escalonado  
- IGV (18%)  
- Envío (gratis desde S/100)  
- Generación de tickets visuales con `chalk`  
- Reportes en tiempo real
- Top 3 productos más caros  
- Productos más vendidos  
- Resumen del carrito actual  

---
## Ejemplo de Ticket de Compra

---- RESUMEN DE COMPRA -----
Producto            Cant.    Precio   Subtotal
Pan francés          2       S/2.00    S/4.00
Torta de chocolate   3       S/25.00   S/75.00
Galleta de vainilla  2       S/3.00    S/6.00
Subtotal: S/85.00
Descuento: S/8.50
IGV (18%): S/13.77
Envío: S/10.00
TOTAL FINAL: S/100.27

¡Gracias por su compra!

## Reportes del Día
Top 3 productos más caros:

Torta de chocolate S/25.00

Café molido S/12.00

Mantequilla S/10.00

Más vendidos en la sesión:
Torta de chocolate Cant.: 3 Subtotal: S/75.00
Pan francés Cant.: 2 Subtotal: S/4.00
Galleta de vainilla Cant.: 2 Subtotal: S/6.00

Resumen del carrito actual:
El carrito está vacío.

## Descuentos

| Monto del Carrito | Descuento Aplicado |
|:-----------------:|:------------------:|
| Menor a S/50      | 0%                 |
| De S/50 a S/100   | 5%                 |
| Mayor a S/100     | 10%                |

El IGV del 18% se calcula después del descuento.

---

## Tecnologías Utilizadas

| Tipo      | Herramienta                            |
| --------- | -------------------------------------- |
| Lenguaje  | JavaScript                             |
| Entorno   | Node.js                                |
| Librerías | `chalk`, `prompt-sync`                 |
| Paradigma | Programación Orientada a Objetos (POO) |

---

## Cómo Ejecutarlo

1. Clonar el repositorio:

Abre tu terminal o consola y ejecuta los siguientes comandos:
   git clone            #Clonar el repositorio
   cd Mini-ERP-Delicia  #Entrar en la carpeta del proyecto
Instalar dependencias:
npm install 

Ejecutar el programa:
node app.js
Seguir el menú interactivo para registrar ventas y generar reportes.
