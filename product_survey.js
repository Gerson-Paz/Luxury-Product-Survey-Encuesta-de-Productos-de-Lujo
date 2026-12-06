const formulario = document.getElementById("surveyForm");
const themeBtn = document.getElementById("themeBtn");
const deleteBtn = document.getElementById("deleteBtn");
const userInfo = document.getElementById("userInfo");
const message = document.getElementById("message");

// Agregue esta funcion para mostrar los mensajes.
function mostrarMensaje(texto, tipo) {
    message.textContent = texto;
    message.className = tipo;
}

// Separe esta parte para reutilizarla al recuperar los datos.
function mostrarDatos(datos) {

    document.getElementById("userName").textContent = datos.name;
    document.getElementById("userAge").textContent = datos.age;
    document.getElementById("userEmail").textContent = datos.email;
    document.getElementById("userJob").textContent = datos.job;
    document.getElementById("userDesignation").textContent = datos.designation;
    document.getElementById("userProductChoice").textContent = datos.productType;
    document.getElementById("userFeedback").textContent = datos.feedback;

    userInfo.hidden = false;
}

// Funcion del formulario original con algunas validaciones.
function submitFeedback(event) {

    event.preventDefault();

    const username = document.getElementById("name").value.trim();
    const age = Number(document.getElementById("age").value);
    const email = document.getElementById("email").value.trim();
    const job = document.getElementById("job").value.trim();
    const designation = document.getElementById("designation").value.trim();
    const productType = document.getElementById("productType").value;
    const feedback = document.getElementById("feedbackText").value.trim();

    // Aqui agregue condiciones para evitar datos incorrectos.
    if (username == "" || email == "" || job == "" ||
        designation == "" || productType == "" || feedback == "") {

        mostrarMensaje("Completa todos los campos.", "error");

    } else if (age < 1 || age > 120 || !Number.isInteger(age)) {

        mostrarMensaje("Ingresa una edad valida.", "error");

    } else if (email.includes("@") == false) {

        mostrarMensaje("Ingresa un correo valido.", "error");

    } else if (feedback.length < 10) {

        mostrarMensaje("Escribe una opinion de al menos 10 caracteres.", "error");

    } else {

        // Organice los datos en un objeto para guardarlos juntos.
        const datos = {
            name: username,
            age: age,
            email: email,
            job: job,
            designation: designation,
            productType: productType,
            feedback: feedback
        };

        // Ahora los datos no se pierden al recargar la pagina.
        try {

            localStorage.setItem("luxurySurvey", JSON.stringify(datos));

            mostrarDatos(datos);

            mostrarMensaje("Encuesta guardada correctamente.", "success");

        } catch (error) {

            mostrarMensaje("No se pudo guardar la encuesta.", "error");

        }
    }
}

// Recupero los datos de la ultima encuesta.
function cargarEncuesta() {

    try {

        let datosGuardados = localStorage.getItem("luxurySurvey");

        if (datosGuardados != null) {

            let datos = JSON.parse(datosGuardados);

            mostrarDatos(datos);
        }

    } catch (error) {

        mostrarMensaje("No se pudo recuperar la encuesta.", "error");
    }
}

// Agregue una confirmacion para no borrar los datos por accidente.
function eliminarEncuesta() {

    let respuesta = confirm("¿Quieres eliminar la encuesta guardada?");

    if (respuesta == true) {

        try {

            localStorage.removeItem("luxurySurvey");

            userInfo.hidden = true;

            mostrarMensaje("Encuesta eliminada correctamente.", "success");

        } catch (error) {

            mostrarMensaje("No se pudo eliminar la encuesta.", "error");
        }
    }
}

// Aqui manejo los dos temas usando classList.
function aplicarTema(tema) {

    if (tema == "dark") {

        document.body.classList.add("dark-mode");

        themeBtn.textContent = "☀️ Modo claro";

    } else {

        document.body.classList.remove("dark-mode");

        themeBtn.textContent = "🌙 Modo oscuro";
    }
}

// Agregue el cambio de tema y guardo la opcion elegida.
function cambiarTema() {

    let tema;

    if (document.body.classList.contains("dark-mode")) {

        tema = "light";

    } else {

        tema = "dark";
    }

    aplicarTema(tema);

    try {

        localStorage.setItem("luxuryTheme", tema);

    } catch (error) {

        mostrarMensaje("No se pudo guardar el tema.", "error");
    }
}

// Esto mantiene el tema aunque se recargue la pagina.
function cargarTema() {

    try {

        let tema = localStorage.getItem("luxuryTheme");

        aplicarTema(tema);

    } catch (error) {

        aplicarTema("light");
    }
}

// Limpio tambien el mensaje al limpiar el formulario.
function limpiarFormulario() {

    message.textContent = "";
    message.className = "";
}

// Cambie esta parte para manejar los eventos desde JavaScript.
formulario.addEventListener("submit", submitFeedback);
formulario.addEventListener("reset", limpiarFormulario);
themeBtn.addEventListener("click", cambiarTema);
deleteBtn.addEventListener("click", eliminarEncuesta);

// Recupero los datos y el tema al abrir la pagina.
cargarTema();
cargarEncuesta();