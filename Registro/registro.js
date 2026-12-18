// Selecciona los elementos a manipular
const formRegistro = document.getElementById("form-registro");
const inputNombre = document.getElementById("nombre");
const inputCorreo = document.getElementById("correo");
const inputEdad = document.getElementById("edad");
const mensaje = document.getElementById("mensaje");
const listaUsuarios = document.getElementById("lista-usuarios");

// guarda los registros
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

// guardar el arreglo actual
function guardarUsuarios() {
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

// mostrar mensaje (error o éxito)
function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = "mensaje " + tipo;
}

// elimina un usuario según su posición
function eliminarUsuario(indice) {
    usuarios.splice(indice, 1);
    guardarUsuarios();
    renderizarLista();
    mostrarMensaje("Usuario eliminado correctamente.", "exito");
}

// Crea lista de usuarios guardados en el HTML
function renderizarLista() {
    
    listaUsuarios.innerHTML = "";
    usuarios.forEach((usuario, indice) => {
        const li = document.createElement("li");
        li.className = "item-usuario";

        
        const info = document.createElement("span");
        info.innerHTML = `<strong>${usuario.nombre}</strong> ${usuario.correo} Edad: ${usuario.edad} años`;

        // Botón "×" para eliminar registro
        const btnEliminar = document.createElement("button");
        btnEliminar.className = "btn-eliminar";
        btnEliminar.textContent = "×";
        btnEliminar.title = "Eliminar usuario";
        btnEliminar.addEventListener("click", () => eliminarUsuario(indice));

        // Inserta la info
        li.appendChild(info);
        li.appendChild(btnEliminar);
        listaUsuarios.appendChild(li);
    });
}

//  presiona "REGISTRAR"
formRegistro.addEventListener("submit", (evento) => {
    
    evento.preventDefault();

    // limpiando espacios
    const nombre = inputNombre.value.trim();
    const correo = inputCorreo.value.trim();
    const edad = parseInt(inputEdad.value, 10);

    // Validación de edad
    if (isNaN(edad) || edad < 18 || edad > 120) {
        mostrarMensaje("La edad debe estar entre 18 y 120 años.", "error");
        return; 
    }

    // Agrega usuario
    usuarios.push({ nombre, correo, edad });

    // Guarda y actualiza lista
    guardarUsuarios();
    renderizarLista();

    // Limpia el formulario
    formRegistro.reset();
    mostrarMensaje("Usuario registrado con éxito.", "exito");
});

// Lista a los usuarios existentes 
renderizarLista();