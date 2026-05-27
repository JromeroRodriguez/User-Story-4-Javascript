# Gestión de Productos - Historia de Usuario M3S4

Este proyecto es una aplicación web completa que permite gestionar un inventario o lista de productos. Su objetivo principal es integrar y demostrar el dominio de todos los conceptos fundamentales exigidos en el Módulo 3 de JavaScript.

## ✨ Características Principales
- **Operaciones CRUD Completas**: Capacidad total para crear (`POST`), leer (`GET`), actualizar (`PUT`) y eliminar (`DELETE`) productos interactuando directamente con el DOM y el servidor.
- **Fetch API**: Comunicación asíncrona segura con un servidor local (`JSON Server`) utilizando sintaxis moderna `async/await` y bloques `try/catch`.
- **Doble Persistencia**: Uso de **Local Storage** como sistema de respaldo (offline y sincronización inmediata visual) interconectado con la base de datos de la API.
- **Manipulación Dinámica del DOM**: Creación, actualización y eliminación de nodos HTML al vuelo (usando `createElement`, `innerHTML` y `appendChild`).
- **Validaciones Rigurosas**: Protección de interfaz contra el envío de campos vacíos o tipos de datos numéricos incorrectos.

## 🛠️ Requisitos e Instalación

Para que las funcionalidades de conexión al servidor (API) operen correctamente, necesitas levantar un `JSON Server` local.

1. Instala JSON Server de manera global en tu terminal (si no lo tienes): 
   ```bash
   npm install -g json-server
   ```
2. Abre la terminal en esta misma carpeta y ejecuta la base de datos simulada apuntando al archivo `db.json`: 
   ```bash
   json-server --watch db.json --port 3000
   ```
3. Abre el archivo `index.html` en tu navegador de preferencia.

## 💡 Cómo usar la aplicación
- **Crear**: Rellena el formulario y presiona "Register Product".
- **Editar**: Presiona el botón "Edit" de un producto; el formulario se rellenará. Cambia los datos y presiona "Update Product".
- **Eliminar**: Presiona "Delete" para borrar instantáneamente un producto.
- **Sincronizar**: Si haces cambios directos en el servidor o hubo errores de red, presiona "Synchronize with API" para que la pantalla y el LocalStorage descarguen los datos más frescos del servidor.
