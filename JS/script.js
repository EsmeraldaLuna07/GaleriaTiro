// Declaración de variables, capturamos los elemntos por su ID
const objetivo = document.getElementById('objetivo');
const pantalla = document.getElementById('pantalla');
const textoPuntos = document.getElementById('puntos');
const textoVidas = document.getElementById('vidas');
const textoJugador = document.getElementById('jugador');

// Contadores
let puntos = 0;
let vidas = 3;
let nombreJugador = '';
let tamanioActual = 100; // Tamaño inicial del objetivo

// Solicitar nombre del jugador al inicio
window.addEventListener('load', function() {
    nombreJugador = prompt('¿Cuál es tu nombre?');
    if (nombreJugador === null || nombreJugador.trim() === '') {
        nombreJugador = 'Jugador';
    }
    textoJugador.innerText = nombreJugador;
});

// Definición de la función de movimiento 
function mover(){
    // Multiplicamos por el ancho y alto disponible para que el azar sea relativo a la pantalla
    // Math.random() genera un número aleatorio 
    const x = Math.floor(Math.random()*(pantalla.offsetWidth - tamanioActual));
    const y = Math.floor(Math.random()*(pantalla.offsetHeight - tamanioActual));
    // Restamos el tamaño actual del objetivo para mantener límites correctos

    // Asiganmos as coordenadas al estilo del elemnto
    objetivo.style.left = x + 'px';
    objetivo.style.top = y + 'px';
}

// Bucle de tiempo 
setInterval(mover, 3000); 

//Contador de puntos 
objetivo.addEventListener('click', function(evento){
    // Detener la propagación. Sin esto, el click también dispararía el 
    // evento del fondo (pantalla) restando una vida.
    evento.stopPropagation();
    puntos = puntos +1;

    // Actualizamos el nodo de texto HTML
    textoPuntos.innerText = puntos;

    // Llamamos a la función mover para que se siga moviendo el objetivo 
    // luego del click
    mover()
}); 

// Contador de vidas 
pantalla.addEventListener('click', function(){

    //Contador de resta
    vidas = vidas -1;
    textoVidas.innerText = vidas; 

    // Actualizamos el nodo de texto HTML
    textoVidas.innerText = vidas;

    // Feedback visual de daño: cambiar fondo a rojo por 200ms
    const colorOriginal = pantalla.style.backgroundColor;
    pantalla.style.backgroundColor = 'red';
    setTimeout(function() {
        pantalla.style.backgroundColor = colorOriginal;
    }, 200);

    // Condiciones de Game Over
    if(vidas === 0){
        alert('Game Over, ' + nombreJugador + '!\n\nPuntuación Final: ' + puntos + ' puntos');
        location.reload()
    }
});

