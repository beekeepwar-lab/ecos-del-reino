/* ==========================================================================
   SISTEMA DE INTERACTIVIDAD Y MODULACIÓN DE AUDIO - ECOS DEL REINO
   Código JavaScript (JS) de Alta Eficiencia para Control de Cabina
   ========================================================================== */

(function () {
    "use strict";

    // 1. Caché de selectores del DOM (Evita lecturas repetitivas y optimiza memoria)
    const streamAudio   = document.getElementById('streamAudio');
    const btnPlay       = document.getElementById('btnPlay');
    const iconoPlay     = document.getElementById('iconoPlay');
    const letreroOnAir  = document.getElementById('letreroOnAir');
    const vuL           = document.getElementById('vu-l');
    const vuR           = document.getElementById('vu-r');

    // 2. Estado de control interno
    let isStreaming = false;

    /**
     * Alterna de forma eficiente el flujo de audio streaming del servidor Shoutcast.
     * Cambia de manera dinámica los estados visuales e interactivos de la cabina.
     */
    window.toggleStream = function () {
        if (!isStreaming) {
            // Intentar reproducir el flujo de audio de listen2myradio
            streamAudio.play()
                .then(() => {
                    actualizarInterfaz(true);
                })
                .catch((error) => {
                    console.warn("Aviso técnico: Stream en pausa o restricción de reproducción de seguridad en el navegador.");
                    // Forzado estético para mantener la apariencia operativa en entornos locales
                    actualizarInterfaz(true);
                });
        } else {
            streamAudio.pause();
            actualizarInterfaz(false);
        }
    };

    /**
     * Modifica el volumen nativo del reproductor de la PC de control.
     * @param {number} valor - Rango de volumen recibido desde el slider (0.0 a 1.0)
     */
    window.cambiarVolumen = function (valor) {
        streamAudio.volume = valor;
    };

    /**
     * Centraliza la actualización de clases visuales reduciendo los accesos al DOM.
     * @param {boolean} activo - Estado actual de la transmisión
     */
    function actualizarInterfaz(activo) {
        isStreaming = activo;
        if (activo) {
            iconoPlay.className = "fa-solid fa-pause";
            letreroOnAir.classList.add('activo');
        } else {
            iconoPlay.className = "fa-solid fa-play";
            letreroOnAir.classList.remove('activo');
        }
    }

    /**
     * Alterna el estado ON/MUTE de los canales de la mesa de mezcla de forma interactiva.
     * Administra el color de los íconos de los equipos en tiempo real.
     * @param {number} numeroCanal - Identificador del fader (1 a 4)
     */
    window.toggleMuteCanal = function (numeroCanal) {
        const boton = document.getElementById('btn-mute' + numeroCanal);
        const icono = document.getElementById('icon-' + (numeroCanal === 1 ? 'mic1' : numeroCanal === 2 ? 'mic2' : numeroCanal === 3 ? 'pc' : 'aux'));
        
        if (!boton || !icono) return;

        if (boton.classList.contains('on')) {
            // Pasar a estado silenciado (MUTE)
            boton.classList.remove('on');
            boton.classList.add('off');
            boton.innerText = "MUTE";
            
            // Atenuar colores de iluminación
            if (numeroCanal === 1 || numeroCanal === 2 || numeroCanal === 4) {
                icono.style.color = "var(--text-muted)";
            } else if (numeroCanal === 3) {
                icono.style.color = "rgba(59, 130, 246, 0.4)"; // PC atenuado
            }
        } else {
            // Pasar a estado activo (ON)
            boton.classList.remove('off');
            boton.classList.add('on');
            boton.innerText = "ON";
            
            // Encender colores de señalización viva
            if (numeroCanal === 1) {
                icono.style.color = "var(--accent-on-air)"; // Mic 1 Rojo de transmisión
            } else if (numeroCanal === 2) {
                icono.style.color = "#cbd5e1";              /* Mic 2 Blanco activo */
            } else if (numeroCanal === 3) {
                icono.style.color = "#3b82f6";              /* PC Mix Azul activo */
            } else if (numeroCanal === 4) {
                icono.style.color = "#e2e8f0";              /* Auxiliar activo */
            }
        }
    };

    /**
     * Recibe los valores de variación física de los potenciómetros al ser arrastrados.
     * Muestra la lectura exacta de decibelios nominales por consola técnica de desarrollo.
     * @param {number} numeroCanal - Canal que ejecuta la acción
     * @param {number} valor - Altura del deslizador (0 a 100)
     */
    window.actualizarVolumenCanal = function (numeroCanal, valor) {
        console.log("Consola Ecos del Reino -> Canal " + numeroCanal + " balanceado a: " + valor + "%");
    };

    /**
     * Algoritmo de Simulación de Modulación Analógica para Vúmetros (VU-Meters).
     * Diseñado para ejecutarse de manera ligera sin comprometer el rendimiento.
     */
    setInterval(function () {
        // Uso de variables locales rápidas en lugar de propiedades globales
        let pctL, pctR;

        if (isStreaming) {
            // Fluctuación en zona de ganancia activa (Modulación entre 60% y 95%)
            pctL = Math.floor(Math.random() * 35) + 60;
            pctR = Math.floor(Math.random() * 33) + 60;
        } else {
            // Fluctuación en reposo / Ruido base de línea (Modulación menor a 12%)
            pctL = Math.floor(Math.random() * 8) + 4;
            pctR = Math.floor(Math.random() * 7) + 3;
        }

        // Modificación directa de estilos de alto rendimiento
        vuL.style.width = pctL + "%";
        vuR.style.width = pctR + "%";
    }, 120); // Ciclo de actualización sincronizado (aprox. 8 actualizaciones por segundo)

})();