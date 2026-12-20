
const API_URL = "http://127.0.0.1:8000/api";

// Escapar texto para evitar interpretar datos como HTML
function escaparHTML(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caracter]);
}

// Cargar todos los perfiles
async function cargarPerfiles() {
    try {
        const respuesta = await fetch(`${API_URL}/perfiles`);
        const resultado = await respuesta.json();

        if (!respuesta.ok || !resultado.success) {
            throw new Error("No se pudieron cargar los perfiles");
        }

        mostrarPerfiles(resultado.data);

    } catch (error) {
        console.error("Error:", error);

        document.getElementById("contenedor-perfiles").innerHTML =
            "<p>No fue posible cargar los currículums.</p>";
    }
}

// Mostrar las tarjetas de los integrantes
function mostrarPerfiles(perfiles) {
    const contenedor = document.getElementById("contenedor-perfiles");

    contenedor.innerHTML = "";

    // Fotografías de los integrantes
    const fotografias = {
        1: "../imagenes/ricardo.jpg",
        2: "../imagenes/constanza.jpg?v=2",
        3: "../imagenes/fernanda.jpg"
    };

    perfiles.forEach(perfil => {
        const tarjeta = document.createElement("article");

        const fotografia = fotografias[perfil.user_id];

        tarjeta.innerHTML = `
            <img
                src="${fotografia || "../imagenes/default.jpg"}"
                alt="Fotografía de ${escaparHTML(perfil.nombre_completo)}"
                class="foto-integrante"
            >

            <h3>${escaparHTML(perfil.nombre_completo)}</h3>

            <p>
                ${escaparHTML(
                    perfil.presentacion ||
                    "Presentación profesional próximamente."
                )}
            </p>

            <button onclick="verPerfil(${Number(perfil.id)})">
                Ver currículum
            </button>
        `;

        contenedor.appendChild(tarjeta);
    });
}

// Consultar un currículum individual
async function verPerfil(id) {
    try {
        const respuesta = await fetch(`${API_URL}/perfiles/${id}`);
        const resultado = await respuesta.json();

        if (!respuesta.ok || !resultado.success) {
            throw new Error("No se pudo obtener el currículum");
        }

        mostrarCurriculum(resultado.data);

    } catch (error) {
        console.error("Error:", error);
        alert("No fue posible cargar este currículum.");
    }
}

// Mostrar el currículum completo

function mostrarCurriculum(perfil) {
    const contenedor = document.getElementById("contenedor-perfiles");
    const seccion = document.getElementById("integrantes");

    const cursos = perfil.cursos || [];
    const habilidades = perfil.habilidades || [];
    const experiencias = perfil.experiencias || [];
    const proyectos = perfil.proyectos || [];

    const fotografias = {
       1: "../imagenes/ricardo.jpeg?v=2",
        2: "../imagenes/constanza.jpg",
        3: "../imagenes/fernanda.jpg"
    };

    const fotografia = fotografias[perfil.user_id];

    console.log("Nombre:", perfil.nombre_completo);
    console.log("User ID:", perfil.user_id);
    console.log("Fotografía:", fotografia);

    seccion.querySelector("h2").textContent = "Currículum profesional";

    contenedor.innerHTML = `
        <article class="curriculum">

            <button class="btn-volver" onclick="cargarPerfiles()">
                ← Volver al equipo
            </button>

            <header class="cv-encabezado">
                <img
                    src="${fotografia || ""}"
                    alt="Fotografía de ${escaparHTML(perfil.nombre_completo)}"
                    class="cv-foto"
                >

                <div>
                    <h3>${escaparHTML(perfil.nombre_completo)}</h3>
                    <p>Perfil profesional</p>
                </div>
            </header>

            <section class="cv-presentacion">
                <h4>Presentación profesional</h4>
                <p>${escaparHTML(perfil.presentacion || "Sin información registrada.")}</p>
            </section>

            <div class="cv-columnas">

                <div class="cv-columna">

                    <section class="cv-seccion">
                        <h4>Formación académica</h4>
                        <p>${escaparHTML(perfil.formacion_academica || "Sin información registrada.")}</p>
                    </section>

                    <section class="cv-seccion">
                        <h4>Cursos aprobados</h4>
                        ${
                            cursos.length
                            ? `<ul>${cursos.map(curso => `
                                <li>
                                    ${escaparHTML(curso.nombre)}
                                    - ${escaparHTML(curso.anio)}
                                    - ${escaparHTML(curso.semestre)}
                                </li>
                            `).join("")}</ul>`
                            : "<p>Sin cursos registrados.</p>"
                        }
                    </section>

                    <section class="cv-seccion">
                        <h4>Habilidades técnicas</h4>
                        ${
                            habilidades.length
                            ? `<ul>${habilidades.map(habilidad => `
                                <li>
                                    <strong>${escaparHTML(habilidad.nombre)}</strong>
                                    ${habilidad.nivel ? "- " + escaparHTML(habilidad.nivel) : ""}
                                    <p>${escaparHTML(habilidad.descripcion || "")}</p>
                                </li>
                            `).join("")}</ul>`
                            : "<p>Sin habilidades registradas.</p>"
                        }
                    </section>

                </div>

                <div class="cv-columna">

                    <section class="cv-seccion">
                        <h4>Experiencia laboral</h4>
                        ${
                            experiencias.length
                            ? `<ul>${experiencias.map(experiencia => `
                                <li>
                                    <strong>${escaparHTML(experiencia.cargo)}</strong>
                                    - ${escaparHTML(experiencia.empresa)}
                                    <p>${escaparHTML(experiencia.fecha_inicio)} -
                                    ${escaparHTML(experiencia.fecha_termino || "Actualidad")}</p>
                                    <p>${escaparHTML(experiencia.descripcion || "")}</p>
                                </li>
                            `).join("")}</ul>`
                            : "<p>Sin experiencias registradas.</p>"
                        }
                    </section>

                    <section class="cv-seccion">
                        <h4>Proyectos</h4>
                        ${
                            proyectos.length
                            ? `<ul>${proyectos.map(proyecto => `
                                <li>
                                    <strong>${escaparHTML(proyecto.nombre)}</strong>
                                    <p>${escaparHTML(proyecto.descripcion)}</p>
                                    <p>Tecnologías: ${escaparHTML(proyecto.tecnologias || "No especificadas")}</p>
                                    ${proyecto.url_repositorio ? `<p><a href="${escaparHTML(proyecto.url_repositorio)}" target="_blank" rel="noopener noreferrer">Ver repositorio</a></p>` : ""}
                                    ${proyecto.url_demo ? `<p><a href="${escaparHTML(proyecto.url_demo)}" target="_blank" rel="noopener noreferrer">Ver demostración</a></p>` : ""}
                                </li>
                            `).join("")}</ul>`
                            : "<p>Sin proyectos registrados.</p>"
                        }
                    </section>

                </div>
            </div>

        </article>
    `;
}


// Cargar perfiles al abrir la página
cargarPerfiles();
