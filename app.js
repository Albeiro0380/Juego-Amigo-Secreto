// Lista donde se guardaran los nombres
let amigos = []; 

function agregarAmigo() {
    const input = document.getElementById("amigo");
    let nombre = input.value;

    if (!esNombreValido(nombre)) {
        alert("Introduce un nombre válido.");
        input.value = "";
        input.focus();
        return;
    }

    // buscar nombres repetidos
    for (let i = 0; i < amigos.length; i++) {
        if (amigos[i] === nombre) {
            alert("Ese nombre ya está.");
            input.value = "";
            input.focus();
            return;
        }
    }

    amigos.push(nombre);
    mostrarLista();
    input.value = "";
    input.focus();
}

function esNombreValido(nombre) {
    return nombre.length >= 1;
}

function mostrarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Ya no quedan amigos por sortear.");
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSecreto = amigos[indiceAleatorio];
    amigos.splice(indiceAleatorio, 1);

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    const li = document.createElement("li");
    li.textContent = "Tu amigo secreto es: " + amigoSecreto;
    resultado.appendChild(li);
}
