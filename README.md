# 📝 Gestión de Formularios - Proyecto DAW

**Alumno:** [Jhon Alexander Sánchez Ospina]  
**Módulo:** Desarrollo de Aplicaciones Web (DAW)  
**Fecha:** Junio 2026

---

## 📖 Descripción General

Este proyecto es una aplicación web full-stack diseñada para la recolección, almacenamiento y visualización de formularios de contacto. Consiste en un ecosistema cliente-servidor donde un frontend completamente personalizado interactúa de forma asíncrona con una API RESTful desarrollada en Python, la cual almacena y recupera información de manera persistente haciendo uso de una base de datos relacional robusta.

---

## 🛠️ Tecnologías Utilizadas

### Frontend
* **HTML5:** Estructuración semántica del contenido de la web.
* **CSS3:** Diseño responsivo (Grid/Flexbox), variables de color, micro-interacciones. Desarrollo completamente a medida (sin frameworks como Bootstrap o Tailwind).
* **JavaScript (ES6+):** Lógica de negocio (Fetch API combinada con `async/await`), manipulación del DOM, validaciones nativas y dinámicas por eventos.

### Backend & Base de Datos
* **Python 3:** Lenguaje principal utilizado del lado del servidor.
* **Flask:** Microframework de desarrollo web para la creación rápida y eficiente de la API REST.
* **Flask-CORS:** Utilizado para permitir y gestionar correctamente las peticiones de origen cruzado (CORS) realizadas desde el frontend.
* **PostgreSQL:** Sistema de gestión de bases de datos relacional basado en objetos.
* **psycopg2:** Driver (adaptador) oficial de PostgreSQL para Python, encargado de ejecutar las transacciones SQL.

---

## 📁 Estructura del Proyecto

```text
ProyectoFormularios/
├── Backend/
│   └── server.py          # Servidor de Flask, config BD y enrutamiento de la API
├── Frontend/
│   ├── index.html         # Maquetación de la interfaz principal (formulario y lista)
│   ├── style.css          # Estilos generales del proyecto
│   └── script.js          # Acciones asíncronas de la app cliente
└── README.md              # Documentación técnica actual
```

---

## 🏗️ Arquitectura del Sistema

### Base de Datos
La persistencia de los registros confía en PostgreSQL para garantizar transacciones fiables y estructuradas. 
Se utiliza una base de datos denominada `formularios_db` con una tabla principal `formularios`, que registra en cada fila: un identificador único (ID), nombre, email, asunto, el cuerpo del mensaje y el momento temporizado de creación del registro.

### Backend (API REST)
Construido de una forma límpida a través de **Flask**, opera como intermediario entre la vista y los datos subyacentes. Expone *endpoints* HTTP mediante los cuales transita y se procesa información con formato estándar JSON. Su función también intercepta posibles fallos a nivel de base de datos antes de devolver el error al cliente de una manera manejable.

### Frontend
Diseñado bajo el patrón de **Single Page Application (SPA)** sencillo. No depende de redireccionamientos entre vistas HTML. Únicamente se apoya en JavaScript "Vanilla" para capturar los eventos del usuario (como enviar un nuevo mensaje o refrescar la lista) e inyectar visualmente los resultados al recibir las resoluciones asíncronas de la API, manteniendo en todo momento retroalimentación visual (mensajes de éxito/error).

---

## 🔌 Endpoints Disponibles

### 1. Obtener los formularios
* **Método HTTP:** `GET`
* **Ruta:** `/formularios`
* **Descripción:** Extrae de la base de datos todos los registros de contacto almacenados.
* **Respuesta Exitosa:** `200 OK` (Devuelve un array de objetos tipo formulario).

### 2. Registrar un formulario
* **Método HTTP:** `POST`
* **Ruta:** `/formularios`
* **Cabecera HTTP:** `Content-Type: application/json`
* **Descripción:** Recibe un objeto JSON desde el cliente validado e inserta una nueva fila en la base de datos.
* **Respuesta Exitosa:** `201 Created`

**Ejemplo de Petición JSON:**
```json
{
  "nombre": "jhon",
  "email": "jhoniesharia@gmail.com",
  "asunto": "prueba",
  "mensaje": "hola"
}
```

---

## ⚙️ Instrucciones de Instalación

Sigue minuciosamente los siguientes pasos para preparar el entorno de tu máquina local y levantar de manera satisfactoria ambos componentes.

### 1. Base de Datos (PostgreSQL)
1. Instala el motor de PostgreSQL en tu sistema operativo, en caso de no disponer del mismo.
2. Abre tu terminal de postgres (`psql`), o aprovecha un cliente gráfico habilitado (pgAdmin/DBeaver) y ejecuta el siguiente comando SQL:
   ```sql
   CREATE DATABASE formularios_db;
   ```
3. Conéctate a la nueva base de datos (`\c formularios_db` en psql) e inicializa la tabla requerida:
   ```sql
   CREATE TABLE formularios (
       id SERIAL PRIMARY KEY,
       nombre VARCHAR(100) NOT NULL,
       email VARCHAR(100) NOT NULL,
       asunto VARCHAR(200),
       mensaje TEXT,
       fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

### 2. Backend (Entorno y Servidor Flask)
Inicia una consola o terminal en la ruta de tu proyecto.

1. **Crear un entorno virtual de Python:**
   ```bash
   python -m venv venv
   ```
2. **Activar el entorno virtual:**
   * Si estás en Windows: `venv\Scripts\activate`
   * Si estás en macOS/Linux: `source venv/bin/activate`
3. **Instalar los paquetes y dependencias en el entorno:**
   ```bash
   pip install flask flask-cors psycopg2
   ```
4. **Ejecutar el Servidor:**
   * Con la terminal activa, dirígete dentro del subdirectorio: `cd Backend`
   * Si tus credenciales de PostgreSQL son distintas (ej. otra contraseña en local), modifícalo en la función de conexión situada en `server.py`.
   * Empieza a escuchar las peticiones de red lanzando tu App:
   ```bash
   python server.py
   ```
   *El servidor deberá mostrar en la terminal que se ha iniciado en la dirección http://127.0.0.1:5000 (o 0.0.0.0:5000).*

### 3. Ejecutar y Probar el Frontend
Con tu Backend operando adecuadamente de fondo:
1. Abre tu gestor de archivos y explora la carpeta `Frontend/`.
2. Simplemente realiza un "doble clic" sobre `index.html`. Se abrirá en tu navegador y estará listo.
3. *(Opcional):* Al ya disponer de `CORS` habilitado en Flask (el cual has añadido recientemente), puedes también alojar tu vista momentáneamente usando Live Server de VSCode (para testeo de red simulado).

---

## 📸 Capturas de Pantalla

*(Nota: Enlaza aquí las capturas reales de tu proyecto sustituyendo el comentario)*

### Vistas de la Aplicación
* **Formulario Principal:**
  <!-- ![Formulario Principal](./ruta_imagen_formulario.png) -->
  [Añadir una captura de pantalla clara de la interfaz del formulario aquí]

* **Registros y Sistema de Tarjetas (Listado):**
  <!-- ![Registros Renderizados](./ruta_imagen_tarjetas.png) -->
  [Añadir captura al pulsar sobre "Cargar Formularios" visualizando algunos registros insertados]

---

## ✨ Funcionalidades Implementadas
* [x] Validación local estricta antes de mandar datos a la API (prevención básica del envío).
* [x] Persistencia de información sólida al conectarlo en tiempo real a tabla PostgreSQL.
* [x] Listado asíncrono y reconstrucción de elementos con manipulación del DOM y sanitización simple de inyecciones XSS.
* [x] Prevención y respuesta estructurada tanto para el registro exitoso de mensajes, como para situaciones de error al interactuar con el servidor (Flask inactivo, etc.).
* [x] Diseño estético libre de librerías de estilos. Accesible y compatible desde cualquier dispositivo con una resolución flexible inteligente.

---

## 🚀 Posibles Mejoras Futuras
* Implementar seguridad en la vista del listado de formularios, como autenticación JWT (JSON Web Tokens) mediante un panel de administrador para restringir el acceso del GET `/formularios`.
* Integrar sistemas de paginación o 'scroll' infinito desde Backend para minimizar la sobrecarga cuando el volumen de mensajes incremente sustancialmente.
* Funcionalidad de eliminación de formularios ya solucionados usando un nuevo endpoint (ej. `DELETE /formularios/<id>`).
* Validaciones robustas cruzadas: tanto como si el email cuenta con un formato adecuado en JavaScript, como rechazar consultas con campos inválidos desde Python por nivel de seguridad redundante.

---

## 🎓 Conclusiones
El desarrollo del presente *ProyectoFormularios* integra y pone en práctica todo el ciclo de desarrollo web explorado durante el curso de **Diseño de Aplicaciones Web**. Se pone énfasis no solo en el diseño estructural de las capas lógicas y bases de datos, sino también en el aseguramiento de la experiencia de usuario y fiabilidad a través del buen manejo lógico (async/try/catch) de las API en el ecosistema real.
