// ==========================================
// 1. BANNER PRINCIPAL (CARRUSEL SUPERIOR)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".slide");
    const btnPrev = document.querySelector(".prev-btn");
    const btnNext = document.querySelector(".next-btn");
    
    let indiceActual = 0;
    const totalSlides = slides.length;
    let intervaloBanner;

    function mostrarSlide(index) {
        slides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.add("active");
            } else {
                slide.classList.remove("active");
            }
        });
    }

    function siguienteSlide() {
        indiceActual = (indiceActual + 1) % totalSlides;
        mostrarSlide(indiceActual);
    }

    function anteriorSlide() {
        indiceActual = (indiceActual - 1 + totalSlides) % totalSlides;
        mostrarSlide(indiceActual);
    }

    function iniciarIntervalo() {
        intervaloBanner = setInterval(siguienteSlide, 6000); 
    }

    function reiniciarIntervalo() {
        clearInterval(intervaloBanner);
        iniciarIntervalo();
    }

    if (btnNext) {
        btnNext.addEventListener("click", () => {
            siguienteSlide();
            reiniciarIntervalo();
        });
    }

    if (btnPrev) {
        btnPrev.addEventListener("click", () => {
            anteriorSlide();
            reiniciarIntervalo();
        });
    }

    iniciarIntervalo();
});

// ==========================================
// 2. FRASES DINÁMICAS DEL ENCABEZADO
// ==========================================
const frasesEncabezado = [
    "<em>¿A dónde nos vamos? Elige tu próximo destino.</em>",
    "<em>¡Escápate al Caribe, recorre Europa o celebra tus 15 con ofertas exclusivas!</em>"
];

let indiceFrase = 0;

setInterval(() => {
    const titulo = document.getElementById("titulo-principal");
    if (titulo) {
        indiceFrase = (indiceFrase + 1) % frasesEncabezado.length;
        titulo.innerHTML = frasesEncabezado[indiceFrase];
    }
}, 6000);

// ==========================================
// 3. MOTOR DE BÚSQUEDA Y PESTAÑAS
// ==========================================
const datosPestanas = {
    'hotel': {
        titulo: 'Busca un hotel',
        subtitulo: 'Increíbles alojamientos a precios incomparables',
        tipo: 'normal'
    },
    'vuelo-hotel': {
        titulo: 'Busca un plan vuelo + hotel',
        subtitulo: 'Increíbles paquetes vuelo + hotel a precios incomparables',
        tipo: 'normal'
    },
    'excursiones': {
        titulo: 'Busca un circuito',
        subtitulo: 'Increíbles recorridos a precios incomparables',
        tipo: 'excursiones'
    },
    'mis-15': {
        titulo: 'Tus 15 se viven en <strong>San Andrés</strong>',
        subtitulo: 'Salidas desde Pereira, Cali, Medellín y Bogotá',
        tipo: 'mis-15'
    }
};

function cambiarPestana(tipo) {
    const botones = document.querySelectorAll('.pestana-item');
    botones.forEach(btn => btn.classList.remove('activa'));
    
    const botonActivo = Array.from(botones).find(btn => {
        if (tipo === 'hotel' && btn.textContent.trim() === 'Hotel') return true;
        if (tipo === 'vuelo-hotel' && btn.textContent.includes('Vuelo')) return true;
        if (tipo === 'excursiones' && btn.textContent.includes('Excursiones')) return true;
        if (tipo === 'mis-15' && btn.textContent.includes('15')) return true;
        return false;
    });
    if (botonActivo) botonActivo.classList.add('activa');

    const info = datosPestanas[tipo];
    if (info) {
        document.getElementById('titulo-buscador').innerHTML = info.titulo;
        document.getElementById('subtitulo-buscador').innerHTML = `<em>${info.subtitulo}</em>`;

        const inputsNormales = document.getElementById('inputs-normales');
        const infoExcursiones = document.getElementById('info-excursiones');
        const infoMis15 = document.getElementById('info-mis-15');
        const contenedorCaja = document.getElementById('contenedor-caja');

        const inputDestino = document.getElementById('input-destino');
        const inputCircuito = document.getElementById('input-circuito');

        if (inputDestino) inputDestino.value = "";
        if (inputCircuito) inputCircuito.value = "Europa 2027 (Salida: 20 Feb · 19 días, 17 noches)";

        if (tipo === 'hotel' || tipo === 'vuelo-hotel') {
            if (inputsNormales) inputsNormales.style.display = 'flex';
            if (infoExcursiones) infoExcursiones.style.display = 'none';
            if (infoMis15) infoMis15.style.display = 'none';
            if (contenedorCaja) contenedorCaja.classList.remove('modo-degradado-15');
        } else if (tipo === 'excursiones') {
            if (inputsNormales) inputsNormales.style.display = 'none';
            if (infoExcursiones) infoExcursiones.style.display = 'flex';
            if (infoMis15) infoMis15.style.display = 'none';
            if (contenedorCaja) contenedorCaja.classList.remove('modo-degradado-15');
        } else if (tipo === 'mis-15') {
            if (inputsNormales) inputsNormales.style.display = 'none';
            if (infoExcursiones) infoExcursiones.style.display = 'none';
            if (infoMis15) infoMis15.style.display = 'flex';
            if (contenedorCaja) contenedorCaja.classList.add('modo-degradado-15');
        }
    }
}

// SELECCIÓN DE DESTINOS
const itemsDestino = document.querySelectorAll("#lista-destinos .destino-item");
const inputDestino = document.getElementById("input-destino");
const listaDestinos = document.getElementById("lista-destinos");

if (itemsDestino.length && inputDestino) {
    itemsDestino.forEach((item) => {
        item.addEventListener("mousedown", (e) => {
            e.preventDefault();
            const textoSeleccionado = item.querySelector("span") ? item.querySelector("span").textContent : item.textContent;
            inputDestino.value = textoSeleccionado;
            if (listaDestinos) listaDestinos.style.display = "none";
        });
    });

    inputDestino.addEventListener("focus", () => {
        if (listaDestinos) listaDestinos.style.display = "block";
    });
}

// SELECCIÓN DE CIRCUITOS
const inputCircuito = document.getElementById("input-circuito");
const listaCircuitos = document.getElementById("lista-circuitos");
const itemsCircuito = document.querySelectorAll("#lista-circuitos .circuito-opcion");

if (inputCircuito && listaCircuitos) {
    inputCircuito.addEventListener("click", () => {
        listaCircuitos.style.display = listaCircuitos.style.display === "block" ? "none" : "block";
    });

    itemsCircuito.forEach((item) => {
        item.addEventListener("mousedown", (e) => {
            e.preventDefault();
            const textoCircuito = item.querySelector("span") ? item.querySelector("span").textContent : item.textContent;
            inputCircuito.value = textoCircuito.replace("🗺️ ", "");
            listaCircuitos.style.display = "none";
        });
    });

    document.addEventListener("click", (e) => {
        if (!inputCircuito.contains(e.target) && !listaCircuitos.contains(e.target)) {
            listaCircuitos.style.display = "none";
        }
    });
}

// SELECCIÓN DE FECHAS (MIS 15)
const inputFecha15 = document.getElementById("input-fecha-15");
const listaFechas15 = document.getElementById("lista-fechas-15");
const itemsFecha15 = document.querySelectorAll("#lista-fechas-15 .fecha-item-15");

if (inputFecha15 && listaFechas15) {
    inputFecha15.addEventListener("click", () => {
        listaFechas15.style.display = listaFechas15.style.display === "block" ? "none" : "block";
    });

    itemsFecha15.forEach((item) => {
        item.addEventListener("mousedown", (e) => {
            e.preventDefault();
            const textoFecha = item.querySelector("span") ? item.querySelector("span").textContent : item.textContent;
            inputFecha15.value = textoFecha.replace("✨ ", "").replace("🌸 ", "");
            listaFechas15.style.display = "none";
        });
    });

    document.addEventListener("click", (e) => {
        if (!inputFecha15.contains(e.target) && !listaFechas15.contains(e.target)) {
            listaFechas15.style.display = "none";
        }
    });
}

// ==========================================
// 4. BARAJAR FLYERS ALEATORIAMENTE AL CARGAR
// ==========================================
function barajarFlyers() {
    const idsPaneles = ['flyers-nacionales', 'flyers-europaes', 'flyers-internacionales', 'flyers-cruceros'];
    
    idsPaneles.forEach(id => {
        const contenedor = document.getElementById(id);
        if (contenedor) {
            let items = Array.from(contenedor.querySelectorAll('.flyer-item'));
            for (let i = items.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                contenedor.appendChild(items[j]);
            }
        }
    });
}

// ==========================================
// 5. MOVIMIENTO DEL CARRUSEL CON FLECHAS
// ==========================================
function moverCarrusel(categoria, direccion) {
    const contenedor = document.getElementById(`flyers-${categoria}`);
    if (contenedor) {
        const tarjeta = contenedor.querySelector('.flyer-item');
        if (!tarjeta) return;
        const anchoDesplazamiento = tarjeta.offsetWidth + 20; 
        contenedor.scrollBy({
            left: anchoDesplazamiento * 3 * direccion,
            behavior: 'smooth'
        });
    }
}

// ==========================================
// 6. CAMBIO DE CATEGORÍAS SUPERIORES (PESTAÑAS)
// ==========================================
function seleccionarCategoria(categoria, elementoClickeado) {
    const botones = document.querySelectorAll('.tarjeta-destino-btn');
    botones.forEach(b => b.classList.remove('activa'));
    elementoClickeado.classList.add('activa');

    const bloques = document.querySelectorAll('.bloque-categoria-carrusel');
    bloques.forEach(b => b.style.display = 'none');

    const bloqueActivo = document.getElementById(`bloque-${categoria}`);
    if (bloqueActivo) {
        bloqueActivo.style.display = 'block';
    }
}

// ==========================================
// 7. ACTUALIZAR PUNTOS VISUALES SEGÚN EL SCROLL
// ==========================================
function actualizarPuntosVisuales(categoria) {
    const contenedor = document.getElementById(`flyers-${categoria}`);
    const contenedorPuntos = document.getElementById(`puntos-${categoria}`);
    
    if (!contenedor || !contenedorPuntos) return;

    const scrollLeft = contenedor.scrollLeft;
    const tarjeta = contenedor.querySelector('.flyer-item');
    if (!tarjeta) return;

    const anchoGrupo = (tarjeta.offsetWidth + 20) * 3;
    const indexActivo = Math.round(scrollLeft / anchoGrupo);

    const puntos = contenedorPuntos.querySelectorAll('.punto');
    puntos.forEach((punto, i) => {
        if (i === indexActivo) {
            punto.classList.add('activo');
        } else {
            punto.classList.remove('activo');
        }
    });
}

// ==========================================
// 8. INICIALIZACIÓN GLOBAL Y PUNTOS FUNCIONALES
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Barajar los flyers aleatoriamente al cargar
    barajarFlyers();

    // Abrir flyer en alta resolución al hacer clic
    const flyersImgs = document.querySelectorAll('.flyer-item img');
    flyersImgs.forEach(img => {
        img.addEventListener('click', () => {
            window.open(img.src, '_blank');
        });
    });

    // Configurar puntos dinámicos e interactivos en cada carrusel
    const carruselesConfig = [
        { id: 'flyers-nacionales', puntosId: 'puntos-nacionales', cat: 'nacionales' },
        { id: 'flyers-europaes', puntosId: 'puntos-europaes', cat: 'europaes' },
        { id: 'flyers-internacionales', puntosId: 'puntos-internacionales', cat: 'internacionales' },
        { id: 'flyers-cruceros', puntosId: 'puntos-cruceros', cat: 'cruceros' }
    ];

    carruselesConfig.forEach(c => {
        const contenedor = document.getElementById(c.id);
        const contenedorPuntos = document.getElementById(c.puntosId);
        
        if (contenedor && contenedorPuntos) {
            const items = contenedor.querySelectorAll('.flyer-item');
            contenedorPuntos.innerHTML = ''; 
            
            const totalPuntos = Math.ceil(items.length / 3);
            
            for (let i = 0; i < totalPuntos; i++) {
                const span = document.createElement('span');
                span.classList.add('punto');
                if (i === 0) span.classList.add('activo');
                
                // Clic en el punto para saltar al grupo de tarjetas
                span.addEventListener('click', () => {
                    const tarjeta = contenedor.querySelector('.flyer-item');
                    if (tarjeta) {
                        const anchoGrupo = (tarjeta.offsetWidth + 20) * 3;
                        contenedor.scrollTo({
                            left: anchoGrupo * i,
                            behavior: 'smooth'
                        });
                    }
                });

                contenedorPuntos.appendChild(span);
            }

            // Sincronizar puntos con el movimiento del scroll o flechas
            contenedor.addEventListener('scroll', () => {
                actualizarPuntosVisuales(c.cat);
            });
        }
    });
});

// NTROS DESTACADOS
document.addEventListener("DOMContentLoaded", () => {
    const tarjetas = document.querySelectorAll(".carrusel-tarjetas-contenedor .tarjeta-modulo");
    let indiceActual = 0;
    const intervaloTiempo = 8000; // 8 seg

    function cambiarTarjeta() {
        // Oculta la tarjeta actual
        tarjetas[indiceActual].classList.remove("tarjeta-activa");

        // Avanza al siguiente índice de forma circular
        indiceActual = (indiceActual + 1) % tarjetas.length;

        // Muestra la nueva tarjeta activa
        tarjetas[indiceActual].classList.add("tarjeta-activa");
    }

    // Inicia el carrusel automáticamente
    if (tarjetas.length > 0) {
        setInterval(cambiarTarjeta, intervaloTiempo);
    }
});

// COOKIES
function manejarCookies(decision) {
    localStorage.setItem('cookieConsent', decision);
    const banner = document.getElementById('cookie-banner');
    if (banner) {
        banner.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const decisionGuardada = localStorage.getItem('cookieConsent');
    if (decisionGuardada === 'aceptado' || decisionGuardada === 'rechazado') {
        const banner = document.getElementById('cookie-banner');
        if (banner) {
            banner.style.display = 'none';
        }
    }
});

// FETCH  COMPONENTES
document.addEventListener("DOMContentLoaded", () => {

    // 1. FUNCIÓN REUTILIZABLE PARA CARGAR COMPONENTES POR FETCH
    function cargarComponente(idContenedor, archivo) {
        const contenedor = document.getElementById(idContenedor);
        if (contenedor) {
            fetch(archivo)
                .then(res => res.text())
                .then(html => contenedor.innerHTML = html)
                .catch(err => console.error(`Error cargando ${archivo}:`, err));
        }
    }

    // 2.  FUNCIÓN PARA CADA UNO 
    cargarComponente('encabezado-container', '/encabezado.html');
    cargarComponente('whatsapp-container', '/whatsapp.html');
    cargarComponente('cookies-container', '/cookies.html');

    // 3. El Footer 
// 3. El Footer 
const footerContainer = document.getElementById('footer-container');
if (footerContainer) {
    footerContainer.innerHTML = `
    <footer class="footer-principal" style="background-color: #002147; color: #ffffff; padding: 60px 20px 30px 20px; font-family: 'Poppins', sans-serif; box-sizing: border-box; position: relative; overflow: hidden;">
        <!-- Ilustración decorativa flotando en la esquina inferior izquierda -->
        <div class="footer-ilustracion" style="position: absolute; left: 0; bottom: 0; pointer-events: none; opacity: 0.9; z-index: 1;">
            <img src="image/footer.webp" alt="Ilustración viajes" style="width: 200px; height: auto; display: block;">
        </div>

        <div style="max-width: 1200px; width: 100%; margin: 0 auto; position: relative; z-index: 2; box-sizing: border-box;">
            <!-- Grid de 4 Columnas (Escritorio) / Columna única (Móvil controlado por CSS) -->
            <div class="footer-grid-columnas" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin-bottom: 40px; align-items: start;">
                
                <!-- COLUMNA 1: Contáctanos -->
                <div style="display: flex; flex-direction: column; gap: 14px;">
                    <h3 class="footer-titulo-movil" style="color: #ffffff; font-size: 14px; font-weight: 700; margin-bottom: 4px;">Contáctanos</h3>
                    <div style="display: flex; align-items: flex-start; gap: 6px; font-size: 12px; color: #cbd5e1;">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0; margin-top: 2px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        <span>Calle 85 # 22A-39</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: #cbd5e1;">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                        <span>318 385 0654</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: #cbd5e1;">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                        <span style="word-break: break-all;">reservas@paquetesdeviajesw.com</span>
                    </div>
                </div>

                <!-- COLUMNA 2: Términos y Condiciones -->
                <div>
                    <h3 class="footer-titulo-movil" style="color: #ffffff; font-size: 14px; font-weight: 700; margin-bottom: 16px;">Términos y Condiciones</h3>
                    <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; font-size: 12px;">
                        <li><a href="retracto.html" style="color: #cbd5e1; text-decoration: none;">Ley de Retracto</a></li>
                        <li><a href="terminos-condiciones.html" style="color: #cbd5e1; text-decoration: none;">Términos y Condiciones</a></li>
                        <li><a href="aviso-legal.html" style="color: #cbd5e1; text-decoration: none;">Aviso legal y Tratamiento datos</a></li>
                    </ul>
                </div>

                <!-- COLUMNA 3: Nuestras Políticas -->
                <div>
                    <h3 class="footer-titulo-movil" style="color: #ffffff; font-size: 14px; font-weight: 700; margin-bottom: 16px;">Nuestras Políticas</h3>
                    <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; font-size: 12px;">
                        <li><a href="politica-pago.html" style="color: #cbd5e1; text-decoration: none;">Política Formas de Pago</a></li>
                        <li><a href="politica-menores.html" style="color: #cbd5e1; text-decoration: none;">Protección de menores (Ley 1336)</a></li>
                        <li><a href="politica-turismo.html" style="color: #cbd5e1; text-decoration: none;">Política Turismo</a></li>
                    </ul>
                </div>

                <!-- COLUMNA 4: Entes de Control -->
                <div>
                    <h3 class="footer-titulo-movil" style="color: #ffffff; font-size: 14px; font-weight: 700; margin-bottom: 16px;">Entes de Control</h3>
                    <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; font-size: 12px;">
                        <li><a href="https://www.sic.gov.co" target="_blank" rel="noopener noreferrer" style="color: #cbd5e1; text-decoration: none;">SIC</a></li>
                        <li><a href="https://www.aerocivil.gov.co" target="_blank" rel="noopener noreferrer" style="color: #cbd5e1; text-decoration: none;">AeroCivil</a></li>
                        <li><a href="https://www.supersociedades.gov.co" target="_blank" rel="noopener noreferrer" style="color: #cbd5e1; text-decoration: none;">Super Sociedades</a></li>
                    </ul>
                </div>

            </div>

            <!-- SECCIÓN INFERIOR -->
            <div style="border-top: 1px solid rgba(255, 255, 255, 0.15); padding-top: 20px; margin-top: 20px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px;">
                <div style="font-size: 11px; color: #94a3b8; line-height: 1.4; text-align: center; flex: 1; min-width: 280px; max-width: 700px; margin: 0 auto;">
                    <p style="margin: 0 0 4px 0; color: #cbd5e1; font-weight: 600;">Blanquita Viajes - RNT 113710 | Todos los derechos reservados © 2026</p>
                    <p style="margin: 0;">Estamos comprometidos con: Ley 679 de 2001 y Ley 1336 de 2009 (Explotación y turismo sexual de menores). Decreto 2737 de 1989 (Código del menor / explotación laboral infantil). Ley 397 de 1997 (Patrimonio Cultural).</p>
                </div>

                <div class="footer-redes-movil" style="display: flex; gap: 12px; align-items: center; flex-shrink: 0;">
                    <a href="#" target="_blank" rel="noopener noreferrer"><img src="image/i-tik-tok.png" alt="TikTok" style="width: 22px; height: 22px; display: block;"></a>
                    <a href="#" target="_blank" rel="noopener noreferrer"><img src="image/i-faceb.png" alt="Facebook" style="width: 22px; height: 22px; display: block;"></a>
                    <a href="#" target="_blank" rel="noopener noreferrer"><img src="image/i-inst.png" alt="Instagram" style="width: 22px; height: 22px; display: block;"></a>
                    <a href="#" target="_blank" rel="noopener noreferrer"><img src="image/i-youtu.png" alt="YouTube" style="width: 22px; height: 22px; display: block;"></a>
                </div>
            </div>
        </div>
    </footer>`;
}
});

// Función para activar el autoplay en los carruseles de ofertas
function iniciarAutoplayCarruseles() {
    // Definimos los IDs de tus bloques de carruseles
    const categorias = ['nacionales', 'europaes'];

    categorias.forEach(categoria => {
        // Hace que cada carrusel se mueva automáticamente cada 4 segundos (4000 milisegundos)
        setInterval(() => {
            // Llama a tu función existente 'moverCarrusel' moviéndolo 1 espacio a la derecha
            if (typeof moverCarrusel === 'function') {
                moverCarrusel(categoria, 1);
            }
        }, 4000); // Puedes cambiar el 4000 por el tiempo que quieras (ej: 3000 para 3 segundos, 5000 para 5)
    });
}

// Ejecutamos la función cuando cargue la página
window.addEventListener('DOMContentLoaded', () => {
    iniciarAutoplayCarruseles();
});

// ========================================== */
// CONÓCENOS          */
// ========================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Carrusel automático de agentes cada 5 segundos
    const slides = document.querySelectorAll('.carrusel-slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length > 0 && dots.length > 0) {
        let slideIndex = 0;

        function cambiarCarruselAutomatico() {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slideIndex = (slideIndex + 1) % slides.length;
            
            slides[slideIndex].classList.add('active');
            dots[slideIndex].classList.add('active');
        }

        setInterval(cambiarCarruselAutomatico, 5000);
    }

    // 2. Efecto Máquina de Escribir en el título de ¿Por qué preferirnos?
    const elementoTexto = document.getElementById("textoMaquinaria");
    
    if (elementoTexto) {
        const fraseCompleta = elementoTexto.innerHTML;
        elementoTexto.innerHTML = "";
        let caracterIndex = 0;

        function escribirTexto() {
            if (caracterIndex < fraseCompleta.length) {
                elementoTexto.innerHTML += fraseCompleta.charAt(caracterIndex);
                caracterIndex++;
                setTimeout(escribirTexto, 100);
            }
        }

        escribirTexto();
    }
});

// ========================================== */
// MIS 15        */
// ========================================== */

document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll('.galeria-slide');
    
    if (slides.length > 0) {
        let galeriaIndex = 0;

        function mostrarGaleriaSlide(n) {
            slides.forEach(slide => slide.classList.remove('active'));
            galeriaIndex = (n + slides.length) % slides.length;
            slides[galeriaIndex].classList.add('active');
        }

        window.cambiarGaleriaSlide = function(n) {
            mostrarGaleriaSlide(galeriaIndex + n);
        }
    }
});

// franja de redes 
function cargarRedesComunidad() {
    const contenedor = document.getElementById('redes-comunidad-container');
    if (contenedor) {
        contenedor.innerHTML = `
<section style="background: linear-gradient(135deg, #dc2626, #b91c1c); padding: 45px 20px; text-align: center; border-top: 1px solid #fca5a5; margin-top: 85px; margin-bottom: 60px; color: #ffffff;">                
<h3 style="font-size: 22px; font-weight: 700; margin: 0 0 20px 0; font-family: 'Poppins', sans-serif;">
                    Te invitamos a formar parte de la comunidad de viajeros W ;)
                </h3>
                <div style="display: flex; justify-content: center; gap: 20px;">
                    <!-- Facebook -->
                    <a href="#" target="_blank" aria-label="Facebook" style="width: 44px; height: 44px; background: #ffffff; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); color: #dc2626; text-decoration: none; transition: transform 0.3s ease, background 0.3s ease, color 0.3s ease;" onmouseover="this.style.transform='translateY(-5px)'; this.style.background='#001529'; this.style.color='#ffffff';" onmouseout="this.style.transform='translateY(0)'; this.style.background='#ffffff'; this.style.color='#dc2626';">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                    </a>
                    <!-- Instagram -->
                    <a href="#" target="_blank" aria-label="Instagram" style="width: 44px; height: 44px; background: #ffffff; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); color: #dc2626; text-decoration: none; transition: transform 0.3s ease, background 0.3s ease, color 0.3s ease;" onmouseover="this.style.transform='translateY(-5px)'; this.style.background='#001529'; this.style.color='#ffffff';" onmouseout="this.style.transform='translateY(0)'; this.style.background='#ffffff'; this.style.color='#dc2626';">
                        <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    </a>
                    <!-- TikTok -->
                    <a href="#" target="_blank" aria-label="TikTok" style="width: 44px; height: 44px; background: #ffffff; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); color: #dc2626; text-decoration: none; transition: transform 0.3s ease, background 0.3s ease, color 0.3s ease;" onmouseover="this.style.transform='translateY(-5px)'; this.style.background='#001529'; this.style.color='#ffffff';" onmouseout="this.style.transform='translateY(0)'; this.style.background='#ffffff'; this.style.color='#dc2626';">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"></path></svg>
                    </a>
                </div>
            </section>
        `;
    }
}

// Ejecutar cuando cargue la página
document.addEventListener("DOMContentLoaded", () => {
    cargarRedesComunidad();
});

// Flyer flotante

document.addEventListener("DOMContentLoaded", () => {
    const flyer = document.getElementById("flyer-flotante");
    const botonCerrar = document.getElementById("cerrar-flyer-flotante");

    if (!flyer) return;

    // Abre el flyer apenas carga la página
    flyer.classList.add("activo");

    const cerrarFlyer = () => {
        flyer.classList.remove("activo");
    };

    if (botonCerrar) {
        botonCerrar.addEventListener("click", cerrarFlyer);
    }

    // Cierra si haces clic por fuera de la ventana
    flyer.addEventListener("click", (e) => {
        if (e.target === flyer) {
            cerrarFlyer();
        }
    });

    // Cierra con la tecla Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            cerrarFlyer();
        }
    });
});