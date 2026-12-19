
const API_URL = "http://127.0.0.1:8000/api";

// Obtener el formulario
const formulario = document.getElementById("formulario-login");

// Escuchar el envío del formulario
formulario.addEventListener("submit", async function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const mensaje = document.getElementById("mensaje-login");

    mensaje.textContent = "Iniciando sesión...";
    mensaje.style.color = "#24558A";

    try {

        const respuesta = await fetch(`${API_URL}/login`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },

            body: JSON.stringify({
                email: email,
                password: password
            })

        });

        const resultado = await respuesta.json();

        if (!respuesta.ok || !resultado.success) {
            throw new Error(
                resultado.message || "Credenciales incorrectas"
            );
        }

        // Guardar el token JWT
        localStorage.setItem("token", resultado.token);

        mensaje.textContent = "¡Inicio de sesión exitoso!";
        mensaje.style.color = "green";

        // Redirigir al panel de administración
        setTimeout(() => {
            window.location.href = "admin.html";
        }, 1000);

    } catch (error) {

        mensaje.textContent = error.message;
        mensaje.style.color = "red";

        console.error("Error:", error);

    }

});
