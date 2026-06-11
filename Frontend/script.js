// URL base de nuestro servidor Flask
const API_URL = 'http://localhost:5000/formularios';

// Referencias a los elementos del DOM
const form = document.getElementById('contacto-form');
const formFeedback = document.getElementById('form-feedback');
const listFeedback = document.getElementById('list-feedback');
const btnCargar = document.getElementById('btn-cargar');
const cardsContainer = document.getElementById('cards-container');
const btnEnviar = document.getElementById('btn-enviar');

/**
 * Función para mostrar mensajes de feedback al usuario
 * @param {HTMLElement} element - El elemento donde se mostrará el mensaje
 * @param {string} message - El texto del mensaje
 * @param {string} type - Tipo de mensaje: 'success' o 'error'
 */
function showFeedback(element, message, type) {
    // Configuramos las clases del elemento
    element.className = `feedback-msg msg-${type}`;
    // Asignamos el texto
    element.textContent = message;
    
    // Ocultar automáticamente después de 5 segundos
    setTimeout(() => {
        element.classList.add('hidden');
    }, 5000);
}

/**
 * Función para enviar un nuevo formulario al servidor usando async/await
 */
async function enviarFormulario(evento) {
    // Prevenimos que la página se recargue al enviar el formulario
    evento.preventDefault();

    // Obtenemos los valores de los campos
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const asunto = document.getElementById('asunto').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    // Validación extra por si falla el "required" de HTML
    if (!nombre || !email || !asunto || !mensaje) {
        showFeedback(formFeedback, 'Por favor, rellena todos los campos.', 'error');
        return;
    }

    // Preparamos los datos en formato JSON
    const datos = {
        nombre: nombre,
        email: email,
        asunto: asunto,
        mensaje: mensaje
    };

    // Deshabilitar botón mientras envía
    btnEnviar.disabled = true;
    btnEnviar.textContent = 'Enviando...';

    try {
        // Realizamos la petición POST al servidor usando async/await
        const respuesta = await fetch(API_URL, {
            method: 'POST',
            headers: {
                // Indicamos que enviamos JSON
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        // Verificamos si la respuesta del servidor fue exitosa
        if (!respuesta.ok) {
            throw new Error(`Error en el servidor: ${respuesta.status}`);
        }

        // Si fue exitoso, mostramos mensaje y reseteamos el formulario
        showFeedback(formFeedback, '¡Formulario enviado con éxito!', 'success');
        form.reset();
        
        // Opcional: Recargar automáticamente la lista si ya hay tarjetas o queramos asegurar que se vea
        cargarFormularios();

    } catch (error) {
        // Capturamos cualquier error de conexión o del servidor
        console.error('Error al enviar:', error);
        showFeedback(formFeedback, 'Error al conectar con el servidor. Comprueba que Flask esté en ejecución.', 'error');
    } finally {
        // Volvemos a habilitar el botón siempre
        btnEnviar.disabled = false;
        btnEnviar.textContent = 'Enviar Formulario';
    }
}

/**
 * Función para obtener y mostrar los formularios guardados
 */
async function cargarFormularios() {
    // Mostrar estado de carga
    cardsContainer.innerHTML = '<p class="empty-state">Cargando formularios...</p>';

    try {
        // Realizamos la petición GET al servidor (usando async/await)
        const respuesta = await fetch(API_URL);

        // Verificamos la respuesta
        if (!respuesta.ok) {
            throw new Error(`Error en el servidor: ${respuesta.status}`);
        }

        // Convertimos la respuesta a JSON
        const formularios = await respuesta.json();

        // Limpiamos el contenedor
        cardsContainer.innerHTML = '';

        // Si no hay datos, mostramos un aviso
        if (formularios.length === 0) {
            cardsContainer.innerHTML = '<p class="empty-state">No hay formularios registrados en este momento.</p>';
            return;
        }

        // Usamos un bucle para generar cada tarjeta (card) HTML
        formularios.forEach(form => {
            // Formatear fecha
            let fechaTexto = 'Desconocida';
            if (form.fecha_creacion) {
                const fechaObj = new Date(form.fecha_creacion);
                fechaTexto = fechaObj.toLocaleString('es-ES');
            }

            // Creamos el elemento div de la tarjeta
            const card = document.createElement('div');
            card.classList.add('card');
            
            // Inyectamos el contenido HTML
            card.innerHTML = `
                <div class="card-header">
                    <span class="card-name">${escapeHTML(form.nombre)}</span>
                    <span class="card-date">${fechaTexto}</span>
                </div>
                <div class="card-email">${escapeHTML(form.email)}</div>
                <div class="card-subject">${escapeHTML(form.asunto)}</div>
                <div class="card-message">${escapeHTML(form.mensaje)}</div>
            `;

            // Agregamos la tarjeta al contenedor
            cardsContainer.appendChild(card);
        });

    } catch (error) {
        // Manejamos errores de red o servidor
        console.error('Error al cargar:', error);
        cardsContainer.innerHTML = '<p class="empty-state">Error al cargar datos.</p>';
        showFeedback(listFeedback, 'Error al conectar con el servidor. ¿El backend Flask está iniciado?', 'error');
    }
}

/**
 * Función de utilidad para proteger contra XSS (Inyección de código)
 * Escapa los caracteres especiales de HTML
 */
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag])
    );
}

// ==========================================
// Registro de Event Listeners
// ==========================================

// Evento para cuando se envía el formulario (submit)
form.addEventListener('submit', enviarFormulario);

// Evento para cargar los formularios al hacer clic en el botón
btnCargar.addEventListener('click', cargarFormularios);

// Opcional: cargar formularios automáticamente al inicio
// document.addEventListener('DOMContentLoaded', cargarFormularios);
