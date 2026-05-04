/**
 * Módulo de Validación del Formulario en Tiempo Real
 */
const FormValidator = (() => {
    // 1. Caché del DOM
    const DOM = {
        form: document.getElementById('registro-form'),
        // Seleccionamos todos los inputs a la vez para iterar más fácil
        inputs: document.querySelectorAll('.form__input'), 
        mensajeExito: document.getElementById('mensaje-exito')
    };

    // 2. Utilidades para la UI
    const mostrarError = (input, mensaje) => {
        input.classList.add('is-invalid');
        const spanError = document.getElementById(`error-${input.id}`);
        spanError.textContent = mensaje;
    };

    // Ahora limpiamos los errores individualmente por cada input
    const limpiarError = (input) => {
        input.classList.remove('is-invalid');
        const spanError = document.getElementById(`error-${input.id}`);
        spanError.textContent = '';
    };

    // 3. Reglas de Validación Avanzadas
    const validaciones = {
        nombre: (valor) => {
            if (!valor.trim()) return 'El nombre es obligatorio.';
            if (valor.trim().length < 3) return 'Debe tener al menos 3 letras.';
            const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
            if (!regexLetras.test(valor)) return 'Solo puede contener letras y espacios.';
            return null;
        },
        email: (valor) => {
            if (!valor.trim()) return 'El correo es obligatorio.';
            const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!regexEmail.test(valor)) return 'Ingresa un correo válido (ej: usuario@mail.com).';
            return null;
        },
        telefono: (valor) => {
            if (!valor.trim()) return 'El teléfono es obligatorio.';
            const regexTelefono = /^09[0-9]{8}$/;
            if (!regexTelefono.test(valor)) return 'Debe tener 10 números y empezar con "09".';
            return null;
        },
        password: (valor) => {
            if (!valor.trim()) return 'La contraseña es obligatoria.';
            if (valor.length < 8) return 'Mínimo 8 caracteres.';
            if (!/[A-Z]/.test(valor)) return 'Debe incluir una letra mayúscula.';
            if (!/[a-z]/.test(valor)) return 'Debe incluir una letra minúscula.';
            if (!/[0-9]/.test(valor)) return 'Debe incluir un número.';
            return null;
        }
    };

    // 4. Función central para validar un solo input
    const validarInput = (input) => {
        // Primero limpiamos el estado visual de ese input
        limpiarError(input);
        DOM.mensajeExito.textContent = ''; // Ocultamos éxito si el usuario vuelve a escribir

        // Evaluamos la regla según el ID del input
        const error = validaciones[input.id](input.value);
        
        if (error) {
            mostrarError(input, error);
            return false; // Retorna false si hay error
        }
        return true; // Retorna true si pasó la validación
    };

    // 5. Manejador del Submit
    const manejarSubmit = (evento) => {
        evento.preventDefault();
        DOM.mensajeExito.textContent = '';

        let esValido = true;

        // Validamos todos los inputs al momento de enviar
        DOM.inputs.forEach(input => {
            const inputValido = validarInput(input);
            if (!inputValido) {
                esValido = false;
            }
        });

        // 6. Acción final si todo está perfecto
        if (esValido) {
            DOM.mensajeExito.textContent = '¡Cuenta creada con éxito!';
            DOM.form.reset(); // Limpia los inputs
            
            // Retirar las clases de error en caso de que queden rastros tras el reset
            DOM.inputs.forEach(input => limpiarError(input));
        }
    };

    // 7. Inicialización y Eventos en Tiempo Real
    const init = () => {
        if (!DOM.form) return;

        // Evento principal para enviar
        DOM.form.addEventListener('submit', manejarSubmit);

        // --- VALIDACIÓN EN TIEMPO REAL ---
        DOM.inputs.forEach(input => {
            // Se ejecuta mientras el usuario va tecleando
            input.addEventListener('input', () => {
                validarInput(input);
            });

            // Se ejecuta cuando el usuario hace clic fuera del input (pierde el foco)
            input.addEventListener('blur', () => {
                validarInput(input);
            });
        });
    };

    return { init };
})();

// Arrancamos la aplicación
document.addEventListener('DOMContentLoaded', FormValidator.init);
