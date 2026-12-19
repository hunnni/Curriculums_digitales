
const API_URL = "http://127.0.0.1:8000/api";

// ==================================================
// 1. CONFIGURACIÓN
// ==================================================

const token = localStorage.getItem("token");
let perfilActualId = null;

// Si no existe un token, volver al login
if (!token) {
    window.location.href = "login.html";
}

// Encabezados para solicitudes protegidas
const encabezados = {
    "Authorization": `Bearer ${token}`,
    "Accept": "application/json"
};

// ==================================================
// 2. FUNCIONES GENERALES
// ==================================================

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

// Cargar el panel principal
async function cargarPanel() {
    document.getElementById("admin-bienvenida").style.display = "";
    document.getElementById("admin-contenido").classList.remove("viendo-curriculum");
    document.getElementById("titulo-equipo").style.display = "";

    try {
        const respuesta = await fetch(`${API_URL}/me`, {
            headers: encabezados
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok || !resultado.success) {
            throw new Error("Sesión inválida");
        }

        const usuario = resultado.data;

        document.getElementById("nombre-usuario").textContent =
            usuario.name;

        const respuestaPerfiles = await fetch(`${API_URL}/perfiles`);
        const resultadoPerfiles = await respuestaPerfiles.json();

        if (!respuestaPerfiles.ok || !resultadoPerfiles.success) {
            throw new Error("No se pudieron cargar los perfiles");
        }

        const miPerfil = resultadoPerfiles.data.find(
            perfil => Number(perfil.user_id) === Number(usuario.id)
        );

        if (!miPerfil) {
            throw new Error("No se encontró tu currículum");
        }

        // Mostrar los tres currículums
        mostrarTodosLosPerfiles(resultadoPerfiles.data, usuario.id);

    } catch (error) {
        console.error("Error:", error);
        localStorage.removeItem("token");
        window.location.href = "login.html";
    }
}

// ==================================================
// 3. GESTIÓN DE PERFILES
// ==================================================

// Mostrar los tres currículums en el panel
function mostrarTodosLosPerfiles(perfiles, usuarioId) {
    const contenedor = document.getElementById("informacion-perfil");
    

    contenedor.innerHTML = `
        <div class="lista-curriculums">
            ${perfiles.map(perfil => {
                const esPropio =
                    Number(perfil.user_id) === Number(usuarioId);

                return `
                    <article class="tarjeta-admin">
                        <h4>${escaparHTML(perfil.nombre_completo)}</h4>

                        <p>
                            ${escaparHTML(
                                perfil.presentacion ||
                                "Sin presentación profesional registrada."
                            )}
                        </p>

                        <button onclick="verCurriculumAdmin(${Number(perfil.id)})">
                            Ver currículum
                        </button>

                        ${esPropio ? `
                            <button onclick="editarMiPerfil(${Number(perfil.id)})">
                                Editar mi currículum
                            </button>

                            <button onclick="administrarCursos(${Number(perfil.id)})">
                                Administrar mis cursos
                            </button>

                            <button onclick="administrarHabilidades(${Number(perfil.id)})">
                                Administrar mis habilidades
                            </button>

                            <button onclick="administrarExperiencias(${Number(perfil.id)})">
                                Administrar mis experiencias
                            </button>

                            <button onclick="administrarProyectos(${Number(perfil.id)})">
                                Administrar mis proyectos
                            </button>

                            <span class="etiqueta-propio">
                                Mi currículum
                            </span>
                        ` : ""}
                    </article>
                `;
            }).join("")}
        </div>
    `;
}

// Mostrar un currículum individual

function mostrarMiPerfil(perfil) {
    const contenedor = document.getElementById("informacion-perfil");
    document.getElementById("admin-bienvenida").style.display = "none";
    document.getElementById("admin-contenido").classList.add("viendo-curriculum");
    document.getElementById("titulo-equipo").style.display = "none";

    contenedor.innerHTML = `
        <button type="button" class="btn-volver"
            onclick="cargarPanel()">
            Volver al panel
        </button>

        <div class="curriculum-contenedor">

            <div class="curriculum-encabezado">
                <h2>${escaparHTML(perfil.nombre_completo)}</h2>
                <p>Currículum profesional</p>
            </div>

            <section class="bloque-curriculum">
                <h3>Presentación profesional</h3>
                <p>${escaparHTML(perfil.presentacion || "Sin información registrada.")}</p>
            </section>

            <section class="bloque-curriculum">
                <h3>Formación académica</h3>
                <p>${escaparHTML(perfil.formacion_academica || "Sin información registrada.")}</p>
            </section>

            <section class="bloque-curriculum">
                <h3>Cursos aprobados</h3>
                ${
                    perfil.cursos?.length
                    ? `<ul>${perfil.cursos.map(curso => `
                        <li>
                            ${escaparHTML(curso.nombre)} -
                            ${escaparHTML(curso.anio)} -
                            ${escaparHTML(curso.semestre)}
                        </li>
                    `).join("")}</ul>`
                    : "<p>Sin cursos registrados.</p>"
                }
            </section>

            <section class="bloque-curriculum">
                <h3>Habilidades técnicas</h3>
                ${
                    perfil.habilidades?.length
                    ? `<ul>${perfil.habilidades.map(habilidad => `
                        <li>
                            <strong>${escaparHTML(habilidad.nombre)}</strong>
                            ${habilidad.nivel ? "- " + escaparHTML(habilidad.nivel) : ""}
                        </li>
                    `).join("")}</ul>`
                    : "<p>Sin habilidades registradas.</p>"
                }
            </section>

            <section class="bloque-curriculum">
                <h3>Experiencia laboral</h3>
                ${
                    perfil.experiencias?.length
                    ? `<ul>${perfil.experiencias.map(experiencia => `
                        <li>
                            <strong>${escaparHTML(experiencia.cargo)}</strong>
                            - ${escaparHTML(experiencia.empresa)}
                            <p>${escaparHTML(experiencia.descripcion || "")}</p>
                        </li>
                    `).join("")}</ul>`
                    : "<p>Sin experiencias registradas.</p>"
                }
            </section>

            <section class="bloque-curriculum">
                <h3>Proyectos</h3>
                ${
                    perfil.proyectos?.length
                    ? `<ul>${perfil.proyectos.map(proyecto => `
                        <li>
                            <strong>${escaparHTML(proyecto.nombre)}</strong>
                            <p>${escaparHTML(proyecto.descripcion)}</p>
                        </li>
                    `).join("")}</ul>`
                    : "<p>Sin proyectos registrados.</p>"
                }
            </section>

        </div>
    `;
}


// Consultar un currículum individual
async function verCurriculumAdmin(id) {
    try {
        const respuesta = await fetch(`${API_URL}/perfiles/${id}`, {
            headers: encabezados
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok || !resultado.success) {
            throw new Error("No se pudo cargar el currículum");
        }

        mostrarMiPerfil(resultado.data);

    } catch (error) {
        console.error("Error:", error);
        alert("No fue posible cargar el currículum.");
    }
}

// Mostrar formulario para editar el perfil propio
async function editarMiPerfil(id) {
    try {
        const respuesta = await fetch(`${API_URL}/perfiles/${id}`, {
            headers: encabezados
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok || !resultado.success) {
            throw new Error("No se pudo cargar el perfil");
        }

        const perfil = resultado.data;
        perfilActualId = id;

        const contenedor = document.getElementById("informacion-perfil");

        contenedor.innerHTML = `
            <div class="formulario-edicion">
                <h3>Editar mi currículum</h3>

                <form id="formulario-perfil">

                    <div class="campo">
                        <label for="nombre_completo">Nombre completo</label>
                        <input
                            type="text"
                            id="nombre_completo"
                            value="${escaparHTML(perfil.nombre_completo)}"
                            required
                        >
                    </div>

                    <div class="campo">
                        <label for="presentacion">Presentación profesional</label>
                        <textarea id="presentacion" rows="5">${escaparHTML(perfil.presentacion || "")}</textarea>
                    </div>

                    <div class="campo">
                        <label for="formacion_academica">Formación académica</label>
                        <textarea id="formacion_academica" rows="5">${escaparHTML(perfil.formacion_academica || "")}</textarea>
                    </div>

                    <button type="submit">Guardar cambios</button>

                    <button type="button" class="btn-volver"
                        onclick="cargarPanel()">
                        Volver al panel
                    </button>

                    <p id="mensaje-edicion"></p>
                </form>
            </div>
        `;

        document.getElementById("formulario-perfil")
            .addEventListener("submit", guardarMiPerfil);

    } catch (error) {
        console.error("Error:", error);
        alert("No fue posible cargar el formulario.");
    }
}

// Guardar los cambios del perfil propio
async function guardarMiPerfil(event) {
    event.preventDefault();

    const mensaje = document.getElementById("mensaje-edicion");

    const datos = {
        nombre_completo: document.getElementById("nombre_completo").value,
        presentacion: document.getElementById("presentacion").value,
        formacion_academica: document.getElementById("formacion_academica").value
    };

    mensaje.textContent = "Guardando cambios...";
    mensaje.style.color = "#24558A";

    try {
        const perfilId = perfilActualId;

        const respuesta = await fetch(`${API_URL}/perfiles/${perfilId}`, {
            method: "PUT",
            headers: {
                ...encabezados,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok || !resultado.success) {
            throw new Error(resultado.message || "No se pudieron guardar los cambios");
        }

        alert("¡Tu currículum se actualizó correctamente!");
        cargarPanel();

    } catch (error) {
        console.error("Error:", error);
        mensaje.textContent = error.message;
        mensaje.style.color = "red";
    }
}

 // ==================================================
 // 4. CRUD DE CURSOS
 // ==================================================

 // Mostrar los cursos registrados y el formulario para agregar
 async function administrarCursos(perfilId) {
     try {
         const respuesta = await fetch(
             `${API_URL}/perfiles/${perfilId}/cursos`,
             { headers: encabezados }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error("No se pudieron cargar los cursos");
         }

         const cursos = resultado.data;
         const contenedor = document.getElementById("informacion-perfil");

         contenedor.innerHTML = `
             <div class="formulario-edicion">
                 <h3>Administrar mis cursos</h3>

                 <button type="button" class="btn-volver"
                     onclick="cargarPanel()">
                     Volver al panel
                 </button>

                 <h4>Mis cursos registrados</h4>

                 <div id="lista-cursos">
                     ${
                         cursos.length
                         ? cursos.map(curso => `
                             <article class="tarjeta-admin">
                                 <h4>${escaparHTML(curso.nombre)}</h4>
                                 <p>Año: ${escaparHTML(curso.anio)}</p>
                                 <p>Semestre: ${escaparHTML(curso.semestre)}</p>

                                 <button type="button"
                                     onclick="editarCurso(${curso.id}, ${perfilId})">
                                     Editar
                                 </button>

                                 <button type="button"
                                     onclick="eliminarCurso(${curso.id}, ${perfilId})">
                                     Eliminar
                                 </button>
                             </article>
                         `).join("")
                         : "<p>Aún no tienes cursos registrados.</p>"
                     }
                 </div>

                 <h4>Agregar un curso</h4>

                 <form id="formulario-curso">
                     <div class="campo">
                         <label for="curso-nombre">Nombre del curso</label>
                         <input type="text" id="curso-nombre" required>
                     </div>

                     <div class="campo">
                         <label for="curso-anio">Año</label>
                         <input type="number" id="curso-anio"
                             min="2000" max="2100" required>
                     </div>

                     <div class="campo">
                         <label for="curso-semestre">Semestre</label>
                         <select id="curso-semestre" required>
                             <option value="">Selecciona un semestre</option>
                             <option value="Primero">Primero</option>
                             <option value="Segundo">Segundo</option>
                         </select>
                     </div>

                     <button type="submit">Agregar curso</button>
                     <p id="mensaje-curso"></p>
                 </form>
             </div>
         `;

         document.getElementById("formulario-curso")
             .addEventListener("submit", function(event) {
                 guardarCurso(event, perfilId);
             });

     } catch (error) {
         console.error("Error:", error);
         alert(error.message);
     }
 }

 // Agregar un curso
 async function guardarCurso(event, perfilId) {
     event.preventDefault();

     const mensaje = document.getElementById("mensaje-curso");

     const datos = {
         nombre: document.getElementById("curso-nombre").value,
         anio: document.getElementById("curso-anio").value,
         semestre: document.getElementById("curso-semestre").value
     };

     mensaje.textContent = "Guardando curso...";
     mensaje.style.color = "#24558A";

     try {
         const respuesta = await fetch(
             `${API_URL}/perfiles/${perfilId}/cursos`,
             {
                 method: "POST",
                 headers: {
                     ...encabezados,
                     "Content-Type": "application/json"
                 },
                 body: JSON.stringify(datos)
             }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error(resultado.message || "No se pudo guardar el curso");
         }

         alert("¡Curso agregado correctamente!");
         administrarCursos(perfilId);

     } catch (error) {
         console.error("Error:", error);
         mensaje.textContent = error.message;
         mensaje.style.color = "red";
     }
 }

 // Mostrar formulario para editar un curso
 async function editarCurso(cursoId, perfilId) {
     try {
         const respuesta = await fetch(
             `${API_URL}/perfiles/${perfilId}/cursos`,
             { headers: encabezados }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error("No se pudieron cargar los cursos");
         }

         const curso = resultado.data.find(
             item => Number(item.id) === Number(cursoId)
         );

         if (!curso) {
             throw new Error("No se encontró el curso");
         }

         const contenedor = document.getElementById("informacion-perfil");

         contenedor.innerHTML = `
             <div class="formulario-edicion">
                 <h3>Editar curso</h3>

                 <button type="button" class="btn-volver"
                     onclick="cargarPanel()">
                     Volver al panel
                 </button>

                 <form id="formulario-editar-curso">

                     <div class="campo">
                         <label for="editar-nombre">Nombre del curso</label>
                         <input type="text" id="editar-nombre"
                             value="${escaparHTML(curso.nombre)}" required>
                     </div>

                     <div class="campo">
                         <label for="editar-anio">Año</label>
                         <input type="number" id="editar-anio"
                             min="2000" max="2100"
                             value="${escaparHTML(curso.anio)}" required>
                     </div>

                     <div class="campo">
                         <label for="editar-semestre">Semestre</label>
                         <select id="editar-semestre" required>
                             <option value="Primero"
                                 ${curso.semestre === "Primero" ? "selected" : ""}>
                                 Primero
                             </option>
                             <option value="Segundo"
                                 ${curso.semestre === "Segundo" ? "selected" : ""}>
                                 Segundo
                             </option>
                         </select>
                     </div>

                     <button type="submit">Guardar cambios</button>

                     <button type="button" class="btn-volver"
                         onclick="administrarCursos(${perfilId})">
                         Cancelar
                     </button>

                     <p id="mensaje-editar-curso"></p>
                 </form>
             </div>
         `;

         document.getElementById("formulario-editar-curso")
             .addEventListener("submit", function(event) {
                 actualizarCurso(event, cursoId, perfilId);
             });

     } catch (error) {
         console.error("Error:", error);
         alert(error.message);
     }
 }

 // Guardar los cambios de un curso
 async function actualizarCurso(event, cursoId, perfilId) {
     event.preventDefault();

     const mensaje = document.getElementById("mensaje-editar-curso");

     const datos = {
         nombre: document.getElementById("editar-nombre").value,
         anio: document.getElementById("editar-anio").value,
         semestre: document.getElementById("editar-semestre").value
     };

     mensaje.textContent = "Actualizando curso...";
     mensaje.style.color = "#24558A";

     try {
         const respuesta = await fetch(`${API_URL}/cursos/${cursoId}`, {
             method: "PUT",
             headers: {
                 ...encabezados,
                 "Content-Type": "application/json"
             },
             body: JSON.stringify(datos)
         });

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error(resultado.message || "No se pudo actualizar el curso");
         }

         alert("¡Curso actualizado correctamente!");
         administrarCursos(perfilId);

     } catch (error) {
         console.error("Error:", error);
         mensaje.textContent = error.message;
         mensaje.style.color = "red";
     }
 }

 // Eliminar un curso
 async function eliminarCurso(cursoId, perfilId) {
     const confirmar = confirm(
         "¿Estás seguro de que deseas eliminar este curso?"
     );

     if (!confirmar) {
         return;
     }

     try {
         const respuesta = await fetch(`${API_URL}/cursos/${cursoId}`, {
             method: "DELETE",
             headers: encabezados
         });

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error(resultado.message || "No se pudo eliminar el curso");
         }

         alert("¡Curso eliminado correctamente!");
         administrarCursos(perfilId);

     } catch (error) {
         console.error("Error:", error);
         alert(error.message);
     }
 }

 // ==================================================
 // 5. CRUD DE HABILIDADES
 // ==================================================

 // Mostrar habilidades y formulario para agregar
 async function administrarHabilidades(perfilId) {
     try {
         const respuesta = await fetch(
             `${API_URL}/perfiles/${perfilId}/habilidades`,
             { headers: encabezados }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error("No se pudieron cargar las habilidades");
         }

         const habilidades = resultado.data;
         const contenedor = document.getElementById("informacion-perfil");

         contenedor.innerHTML = `
             <div class="formulario-edicion">
                 <h3>Administrar mis habilidades</h3>

                 <button type="button" class="btn-volver"
                     onclick="cargarPanel()">
                     Volver al panel
                 </button>

                 <h4>Mis habilidades registradas</h4>

                 <div id="lista-habilidades">
                     ${
                         habilidades.length
                         ? habilidades.map(habilidad => `
                             <article class="tarjeta-admin">
                                 <h4>${escaparHTML(habilidad.nombre)}</h4>
                                 <p>Nivel: ${escaparHTML(habilidad.nivel || "No especificado")}</p>
                                 <p>${escaparHTML(habilidad.descripcion || "Sin descripción")}</p>

                                 <button type="button"
                                     onclick="editarHabilidad(${habilidad.id}, ${perfilId})">
                                     Editar
                                 </button>

                                 <button type="button"
                                     onclick="eliminarHabilidad(${habilidad.id}, ${perfilId})">
                                     Eliminar
                                 </button>
                             </article>
                         `).join("")
                         : "<p>Aún no tienes habilidades registradas.</p>"
                     }
                 </div>

                 <h4>Agregar una habilidad</h4>

                 <form id="formulario-habilidad">
                     <div class="campo">
                         <label for="habilidad-nombre">Nombre</label>
                         <input type="text" id="habilidad-nombre" required>
                     </div>

                     <div class="campo">
                         <label for="habilidad-nivel">Nivel</label>
                         <input type="text" id="habilidad-nivel"
                             placeholder="Ejemplo: Básico, Intermedio o Avanzado">
                     </div>

                     <div class="campo">
                         <label for="habilidad-descripcion">Descripción</label>
                         <textarea id="habilidad-descripcion" rows="3"></textarea>
                     </div>

                     <button type="submit">Agregar habilidad</button>
                     <p id="mensaje-habilidad"></p>
                 </form>
             </div>
         `;

         document.getElementById("formulario-habilidad")
             .addEventListener("submit", function(event) {
                 guardarHabilidad(event, perfilId);
             });

     } catch (error) {
         console.error("Error:", error);
         alert(error.message);
     }
 }

 // Agregar una habilidad
 async function guardarHabilidad(event, perfilId) {
     event.preventDefault();

     const mensaje = document.getElementById("mensaje-habilidad");

     const datos = {
         nombre: document.getElementById("habilidad-nombre").value,
         nivel: document.getElementById("habilidad-nivel").value,
         descripcion: document.getElementById("habilidad-descripcion").value
     };

     mensaje.textContent = "Guardando habilidad...";
     mensaje.style.color = "#24558A";

     try {
         const respuesta = await fetch(
             `${API_URL}/perfiles/${perfilId}/habilidades`,
             {
                 method: "POST",
                 headers: {
                     ...encabezados,
                     "Content-Type": "application/json"
                 },
                 body: JSON.stringify(datos)
             }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error(resultado.message || "No se pudo guardar la habilidad");
         }

         alert("¡Habilidad agregada correctamente!");
         administrarHabilidades(perfilId);

     } catch (error) {
         console.error("Error:", error);
         mensaje.textContent = error.message;
         mensaje.style.color = "red";
     }
 }

 // Mostrar formulario para editar una habilidad
 async function editarHabilidad(habilidadId, perfilId) {
     try {
         const respuesta = await fetch(
             `${API_URL}/perfiles/${perfilId}/habilidades`,
             { headers: encabezados }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error("No se pudieron cargar las habilidades");
         }

         const habilidad = resultado.data.find(
             item => Number(item.id) === Number(habilidadId)
         );

         if (!habilidad) {
             throw new Error("No se encontró la habilidad");
         }

         const contenedor = document.getElementById("informacion-perfil");

         contenedor.innerHTML = `
             <div class="formulario-edicion">
                 <h3>Editar habilidad</h3>

                 <button type="button" class="btn-volver"
                     onclick="cargarPanel()">
                     Volver al panel
                 </button>

                 <form id="formulario-editar-habilidad">

                     <div class="campo">
                         <label for="editar-habilidad-nombre">Nombre</label>
                         <input type="text" id="editar-habilidad-nombre"
                             value="${escaparHTML(habilidad.nombre)}" required>
                     </div>

                     <div class="campo">
                         <label for="editar-habilidad-nivel">Nivel</label>
                         <input type="text" id="editar-habilidad-nivel"
                             value="${escaparHTML(habilidad.nivel || "")}">
                     </div>

                     <div class="campo">
                         <label for="editar-habilidad-descripcion">Descripción</label>
                         <textarea id="editar-habilidad-descripcion" rows="3">${escaparHTML(habilidad.descripcion || "")}</textarea>
                     </div>

                     <button type="submit">Guardar cambios</button>

                     <button type="button" class="btn-volver"
                         onclick="administrarHabilidades(${perfilId})">
                         Cancelar
                     </button>

                     <p id="mensaje-editar-habilidad"></p>
                 </form>
             </div>
         `;

         document.getElementById("formulario-editar-habilidad")
             .addEventListener("submit", function(event) {
                 actualizarHabilidad(event, habilidadId, perfilId);
             });

     } catch (error) {
         console.error("Error:", error);
         alert(error.message);
     }
 }

 // Guardar cambios de una habilidad
 async function actualizarHabilidad(event, habilidadId, perfilId) {
     event.preventDefault();

     const mensaje = document.getElementById("mensaje-editar-habilidad");

     const datos = {
         nombre: document.getElementById("editar-habilidad-nombre").value,
         nivel: document.getElementById("editar-habilidad-nivel").value,
         descripcion: document.getElementById("editar-habilidad-descripcion").value
     };

     mensaje.textContent = "Actualizando habilidad...";
     mensaje.style.color = "#24558A";

     try {
         const respuesta = await fetch(`${API_URL}/habilidades/${habilidadId}`, {
             method: "PUT",
             headers: {
                 ...encabezados,
                 "Content-Type": "application/json"
             },
             body: JSON.stringify(datos)
         });

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error(resultado.message || "No se pudo actualizar la habilidad");
         }

         alert("¡Habilidad actualizada correctamente!");
         administrarHabilidades(perfilId);

     } catch (error) {
         console.error("Error:", error);
         mensaje.textContent = error.message;
         mensaje.style.color = "red";
     }
 }

 // Eliminar una habilidad
 async function eliminarHabilidad(habilidadId, perfilId) {
     const confirmar = confirm(
         "¿Estás segura de que deseas eliminar esta habilidad?"
     );

     if (!confirmar) {
         return;
     }

     try {
         const respuesta = await fetch(
             `${API_URL}/habilidades/${habilidadId}`,
             {
                 method: "DELETE",
                 headers: encabezados
             }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error(resultado.message || "No se pudo eliminar la habilidad");
         }

         alert("¡Habilidad eliminada correctamente!");
         administrarHabilidades(perfilId);

     } catch (error) {
         console.error("Error:", error);
         alert(error.message);
     }
 }

 // ==================================================
 // 6. CRUD DE EXPERIENCIAS
 // ==================================================

 // Mostrar experiencias y formulario para agregar
 async function administrarExperiencias(perfilId) {
     try {
         const respuesta = await fetch(
             `${API_URL}/perfiles/${perfilId}/experiencias`,
             { headers: encabezados }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error("No se pudieron cargar las experiencias");
         }

         const experiencias = resultado.data;
         const contenedor = document.getElementById("informacion-perfil");

         contenedor.innerHTML = `
             <div class="formulario-edicion">
                 <h3>Administrar mis experiencias</h3>

                 <button type="button" class="btn-volver"
                     onclick="cargarPanel()">
                     Volver al panel
                 </button>

                 <h4>Mis experiencias laborales</h4>

                 <div id="lista-experiencias">
                     ${
                         experiencias.length
                         ? experiencias.map(experiencia => `
                             <article class="tarjeta-admin">
                                 <h4>${escaparHTML(experiencia.cargo)}</h4>
                                 <p>Empresa: ${escaparHTML(experiencia.empresa)}</p>
                                 <p>Inicio: ${escaparHTML(experiencia.fecha_inicio)}</p>
                                 <p>Fin: ${escaparHTML(experiencia.fecha_termino || "Actualmente")}</p>
                                 <p>${escaparHTML(experiencia.descripcion || "Sin descripción")}</p>

                                 <button type="button"
                                     onclick="editarExperiencia(${experiencia.id}, ${perfilId})">
                                     Editar
                                 </button>

                                 <button type="button"
                                     onclick="eliminarExperiencia(${experiencia.id}, ${perfilId})">
                                     Eliminar
                                 </button>
                             </article>
                         `).join("")
                         : "<p>Aún no tienes experiencias registradas.</p>"
                     }
                 </div>

                 <h4>Agregar una experiencia</h4>

                 <form id="formulario-experiencia">

                     <div class="campo">
                         <label for="experiencia-cargo">Cargo</label>
                         <input type="text" id="experiencia-cargo" required>
                     </div>

                     <div class="campo">
                         <label for="experiencia-empresa">Empresa</label>
                         <input type="text" id="experiencia-empresa" required>
                     </div>

                     <div class="campo">
                         <label for="experiencia-inicio">Fecha de inicio</label>
                         <input type="date" id="experiencia-inicio" required>
                     </div>

                     <div class="campo">
                         <label for="experiencia-termino">Fecha de término</label>
                         <input type="date" id="experiencia-termino">
                     </div>

                     <div class="campo">
                         <label for="experiencia-descripcion">Descripción</label>
                         <textarea id="experiencia-descripcion" rows="3"></textarea>
                     </div>

                     <button type="submit">Agregar experiencia</button>
                     <p id="mensaje-experiencia"></p>
                 </form>
             </div>
         `;

         document.getElementById("formulario-experiencia")
             .addEventListener("submit", function(event) {
                 guardarExperiencia(event, perfilId);
             });

     } catch (error) {
         console.error("Error:", error);
         alert(error.message);
     }
 }

 // Agregar una experiencia
 async function guardarExperiencia(event, perfilId) {
     event.preventDefault();

     const mensaje = document.getElementById("mensaje-experiencia");

     const datos = {
         cargo: document.getElementById("experiencia-cargo").value,
         empresa: document.getElementById("experiencia-empresa").value,
         fecha_inicio: document.getElementById("experiencia-inicio").value,
         fecha_termino: document.getElementById("experiencia-termino").value || null,
         descripcion: document.getElementById("experiencia-descripcion").value
     };

     mensaje.textContent = "Guardando experiencia...";
     mensaje.style.color = "#24558A";

     try {
         const respuesta = await fetch(
             `${API_URL}/perfiles/${perfilId}/experiencias`,
             {
                 method: "POST",
                 headers: {
                     ...encabezados,
                     "Content-Type": "application/json"
                 },
                 body: JSON.stringify(datos)
             }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error(resultado.message || "No se pudo guardar la experiencia");
         }

         alert("¡Experiencia agregada correctamente!");
         administrarExperiencias(perfilId);

     } catch (error) {
         console.error("Error:", error);
         mensaje.textContent = error.message;
         mensaje.style.color = "red";
     }
 }

 // Mostrar formulario para editar una experiencia
 async function editarExperiencia(experienciaId, perfilId) {
     try {
         const respuesta = await fetch(
             `${API_URL}/perfiles/${perfilId}/experiencias`,
             { headers: encabezados }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error("No se pudieron cargar las experiencias");
         }

         const experiencia = resultado.data.find(
             item => Number(item.id) === Number(experienciaId)
         );

         if (!experiencia) {
             throw new Error("No se encontró la experiencia");
         }

         const contenedor = document.getElementById("informacion-perfil");

         contenedor.innerHTML = `
             <div class="formulario-edicion">
                 <h3>Editar experiencia</h3>

                 <button type="button" class="btn-volver"
                     onclick="cargarPanel()">
                     Volver al panel
                 </button>

                 <form id="formulario-editar-experiencia">

                     <div class="campo">
                         <label for="editar-experiencia-cargo">Cargo</label>
                         <input type="text" id="editar-experiencia-cargo"
                             value="${escaparHTML(experiencia.cargo)}" required>
                     </div>

                     <div class="campo">
                         <label for="editar-experiencia-empresa">Empresa</label>
                         <input type="text" id="editar-experiencia-empresa"
                             value="${escaparHTML(experiencia.empresa)}" required>
                     </div>

                     <div class="campo">
                         <label for="editar-experiencia-inicio">Fecha de inicio</label>
                         <input type="date" id="editar-experiencia-inicio"
                             value="${escaparHTML(experiencia.fecha_inicio)}" required>
                     </div>

                     <div class="campo">
                         <label for="editar-experiencia-termino">Fecha de término</label>
                         <input type="date" id="editar-experiencia-termino"
                             value="${escaparHTML(experiencia.fecha_termino || "")}">
                     </div>

                     <div class="campo">
                         <label for="editar-experiencia-descripcion">Descripción</label>
                         <textarea id="editar-experiencia-descripcion" rows="3">${escaparHTML(experiencia.descripcion || "")}</textarea>
                     </div>

                     <button type="submit">Guardar cambios</button>

                     <button type="button" class="btn-volver"
                         onclick="administrarExperiencias(${perfilId})">
                         Cancelar
                     </button>

                     <p id="mensaje-editar-experiencia"></p>
                 </form>
             </div>
         `;

         document.getElementById("formulario-editar-experiencia")
             .addEventListener("submit", function(event) {
                 actualizarExperiencia(event, experienciaId, perfilId);
             });

     } catch (error) {
         console.error("Error:", error);
         alert(error.message);
     }
 }

 // Guardar cambios de una experiencia
 async function actualizarExperiencia(event, experienciaId, perfilId) {
     event.preventDefault();

     const mensaje = document.getElementById("mensaje-editar-experiencia");

     const datos = {
         cargo: document.getElementById("editar-experiencia-cargo").value,
         empresa: document.getElementById("editar-experiencia-empresa").value,
         fecha_inicio: document.getElementById("editar-experiencia-inicio").value,
         fecha_termino: document.getElementById("editar-experiencia-termino").value || null,
         descripcion: document.getElementById("editar-experiencia-descripcion").value
     };

     mensaje.textContent = "Actualizando experiencia...";
     mensaje.style.color = "#24558A";

     try {
         const respuesta = await fetch(
             `${API_URL}/experiencias/${experienciaId}`,
             {
                 method: "PUT",
                 headers: {
                     ...encabezados,
                     "Content-Type": "application/json"
                 },
                 body: JSON.stringify(datos)
             }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error(resultado.message || "No se pudo actualizar la experiencia");
         }

         alert("¡Experiencia actualizada correctamente!");
         administrarExperiencias(perfilId);

     } catch (error) {
         console.error("Error:", error);
         mensaje.textContent = error.message;
         mensaje.style.color = "red";
     }
 }

 // Eliminar una experiencia
 async function eliminarExperiencia(experienciaId, perfilId) {
     const confirmar = confirm(
         "¿Estás segura de que deseas eliminar esta experiencia?"
     );

     if (!confirmar) {
         return;
     }

     try {
         const respuesta = await fetch(
             `${API_URL}/experiencias/${experienciaId}`,
             {
                 method: "DELETE",
                 headers: encabezados
             }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error(resultado.message || "No se pudo eliminar la experiencia");
         }

         alert("¡Experiencia eliminada correctamente!");
         administrarExperiencias(perfilId);

     } catch (error) {
         console.error("Error:", error);
         alert(error.message);
     }
 }

 // ==================================================
 // 7. CRUD DE PROYECTOS
 // ==================================================

 // Mostrar proyectos y formulario para agregar
 async function administrarProyectos(perfilId) {
     try {
         const respuesta = await fetch(
             `${API_URL}/perfiles/${perfilId}/proyectos`,
             { headers: encabezados }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error("No se pudieron cargar los proyectos");
         }

         const proyectos = resultado.data;
         const contenedor = document.getElementById("informacion-perfil");

         contenedor.innerHTML = `
             <div class="formulario-edicion">
                 <h3>Administrar mis proyectos</h3>

                 <button type="button" class="btn-volver"
                     onclick="cargarPanel()">
                     Volver al panel
                 </button>

                 <h4>Mis proyectos registrados</h4>

                 <div id="lista-proyectos">
                     ${
                         proyectos.length
                         ? proyectos.map(proyecto => `
                             <article class="tarjeta-admin">
                                 <h4>${escaparHTML(proyecto.nombre)}</h4>
                                 <p>${escaparHTML(proyecto.descripcion || "Sin descripción")}</p>
                                 <p>Tecnologías: ${escaparHTML(proyecto.tecnologias || "No especificadas")}</p>

                                 ${proyecto.url_repositorio ? `
                                     <p>
                                         Repositorio:
                                         <a href="${escaparHTML(proyecto.url_repositorio)}"
                                             target="_blank" rel="noopener noreferrer">
                                             Ver repositorio
                                         </a>
                                     </p>
                                 ` : ""}

                               
                                 <button type="button"
                                     onclick="editarProyecto(${proyecto.id}, ${perfilId})">
                                     Editar
                                 </button>

                                 <button type="button"
                                     onclick="eliminarProyecto(${proyecto.id}, ${perfilId})">
                                     Eliminar
                                 </button>
                             </article>
                         `).join("")
                         : "<p>Aún no tienes proyectos registrados.</p>"
                     }
                 </div>

                 <h4>Agregar un proyecto</h4>

                 <form id="formulario-proyecto">

                     <div class="campo">
                         <label for="proyecto-nombre">Nombre</label>
                         <input type="text" id="proyecto-nombre" required>
                     </div>

                     <div class="campo">
                         <label for="proyecto-descripcion">Descripción</label>
                         <textarea id="proyecto-descripcion" rows="3"></textarea>
                     </div>

                     <div class="campo">
                         <label for="proyecto-tecnologias">Tecnologías utilizadas</label>
                         <input type="text" id="proyecto-tecnologias">
                     </div>

                     <div class="campo">
                         <label for="proyecto-repositorio">URL del repositorio</label>
                         <input type="url" id="proyecto-repositorio">
                     </div>

                     <button type="submit">Agregar proyecto</button>
                     <p id="mensaje-proyecto"></p>
                 </form>
             </div>
         `;

         document.getElementById("formulario-proyecto")
             .addEventListener("submit", function(event) {
                 guardarProyecto(event, perfilId);
             });

     } catch (error) {
         console.error("Error:", error);
         alert(error.message);
     }
 }

 // Agregar un proyecto
 
async function guardarProyecto(event, perfilId) {
    event.preventDefault();

    const mensaje = document.getElementById("mensaje-proyecto");

    const datos = {
        nombre: document.getElementById("proyecto-nombre").value,
        descripcion: document.getElementById("proyecto-descripcion").value,
        tecnologias: document.getElementById("proyecto-tecnologias").value,
        url_repositorio: document.getElementById("proyecto-repositorio").value || null
    };

    mensaje.textContent = "Guardando proyecto...";
    mensaje.style.color = "#24558A";

    try {
        const respuesta = await fetch(
            `${API_URL}/perfiles/${perfilId}/proyectos`,
            {
                method: "POST",
                headers: {
                    ...encabezados,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datos)
            }
        );

        const resultado = await respuesta.json();

        if (!respuesta.ok || !resultado.success) {
            throw new Error(resultado.message || "No se pudo guardar el proyecto");
        }

        alert("¡Proyecto agregado correctamente!");
        administrarProyectos(perfilId);

    } catch (error) {
        console.error("Error:", error);
        mensaje.textContent = error.message;
        mensaje.style.color = "red";
    }
}

 // Mostrar formulario para editar un proyecto
 async function editarProyecto(proyectoId, perfilId) {
     try {
         const respuesta = await fetch(
             `${API_URL}/perfiles/${perfilId}/proyectos`,
             { headers: encabezados }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error("No se pudieron cargar los proyectos");
         }

         const proyecto = resultado.data.find(
             item => Number(item.id) === Number(proyectoId)
         );

         if (!proyecto) {
             throw new Error("No se encontró el proyecto");
         }

         const contenedor = document.getElementById("informacion-perfil");

         contenedor.innerHTML = `
             <div class="formulario-edicion">
                 <h3>Editar proyecto</h3>

                 <button type="button" class="btn-volver"
                     onclick="cargarPanel()">
                     Volver al panel
                 </button>

                 <form id="formulario-editar-proyecto">

                     <div class="campo">
                         <label for="editar-proyecto-nombre">Nombre</label>
                         <input type="text" id="editar-proyecto-nombre"
                             value="${escaparHTML(proyecto.nombre)}" required>
                     </div>

                     <div class="campo">
                         <label for="editar-proyecto-descripcion">Descripción</label>
                         <textarea id="editar-proyecto-descripcion" rows="3">${escaparHTML(proyecto.descripcion || "")}</textarea>
                     </div>

                     <div class="campo">
                         <label for="editar-proyecto-tecnologias">Tecnologías utilizadas</label>
                         <input type="text" id="editar-proyecto-tecnologias"
                             value="${escaparHTML(proyecto.tecnologias || "")}">
                     </div>

                     <div class="campo">
                         <label for="editar-proyecto-repositorio">URL del repositorio</label>
                         <input type="url" id="editar-proyecto-repositorio"
                             value="${escaparHTML(proyecto.url_repositorio || "")}">
                     </div>

                     <button type="submit">Guardar cambios</button>

                     <button type="button" class="btn-volver"
                         onclick="administrarProyectos(${perfilId})">
                         Cancelar
                     </button>

                     <p id="mensaje-editar-proyecto"></p>
                 </form>
             </div>
         `;

         document.getElementById("formulario-editar-proyecto")
             .addEventListener("submit", function(event) {
                 actualizarProyecto(event, proyectoId, perfilId);
             });

     } catch (error) {
         console.error("Error:", error);
         alert(error.message);
     }
 }

 // Guardar cambios de un proyecto
 
async function actualizarProyecto(event, proyectoId, perfilId) {
    event.preventDefault();

    const mensaje = document.getElementById("mensaje-editar-proyecto");

    const datos = {
        nombre: document.getElementById("editar-proyecto-nombre").value,
        descripcion: document.getElementById("editar-proyecto-descripcion").value,
        tecnologias: document.getElementById("editar-proyecto-tecnologias").value,
        url_repositorio: document.getElementById("editar-proyecto-repositorio").value || null
    };

    mensaje.textContent = "Actualizando proyecto...";
    mensaje.style.color = "#24558A";

    try {
        const respuesta = await fetch(
            `${API_URL}/proyectos/${proyectoId}`,
            {
                method: "PUT",
                headers: {
                    ...encabezados,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datos)
            }
        );

        const resultado = await respuesta.json();

        if (!respuesta.ok || !resultado.success) {
            throw new Error(resultado.message || "No se pudo actualizar el proyecto");
        }

        alert("¡Proyecto actualizado correctamente!");
        administrarProyectos(perfilId);

    } catch (error) {
        console.error("Error:", error);
        mensaje.textContent = error.message;
        mensaje.style.color = "red";
    }
}


 // Eliminar un proyecto
 async function eliminarProyecto(proyectoId, perfilId) {
     const confirmar = confirm(
         "¿Estás segura de que deseas eliminar este proyecto?"
     );

     if (!confirmar) {
         return;
     }

     try {
         const respuesta = await fetch(
             `${API_URL}/proyectos/${proyectoId}`,
             {
                 method: "DELETE",
                 headers: encabezados
             }
         );

         const resultado = await respuesta.json();

         if (!respuesta.ok || !resultado.success) {
             throw new Error(resultado.message || "No se pudo eliminar el proyecto");
         }

         alert("¡Proyecto eliminado correctamente!");
         administrarProyectos(perfilId);

     } catch (error) {
         console.error("Error:", error);
         alert(error.message);
     }
 }

// ==================================================
// 8. CIERRE DE SESIÓN
// ==================================================

async function cerrarSesion() {
    try {
        await fetch(`${API_URL}/logout`, {
            method: "POST",
            headers: encabezados
        });
    } catch (error) {
        console.error("Error al cerrar sesión:", error);
    }

    localStorage.removeItem("token");
    window.location.href = "login.html";
}

// ==================================================
// 9. INICIALIZACIÓN
// ==================================================

document.getElementById("btn-cerrar-sesion")
    .addEventListener("click", cerrarSesion);

cargarPanel();