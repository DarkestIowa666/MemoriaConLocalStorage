const matrizSolucion = [
    [1, 2, 3, 4],
    [5, 6, 1, 2],
    [3, 4, 5, 6]
];

const matrizUsuario = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0]
];

const imagenes = document.querySelectorAll("img");
let evaluar = [];
let contador = 0;
let parejasDescubiertas = [];

if (localStorage.getItem('contador')) {
    contador = parseInt(localStorage.getItem('contador'));
    document.querySelector("#intentos").textContent = contador;
}

if (localStorage.getItem('parejasDescubiertas')) {
    parejasDescubiertas = JSON.parse(localStorage.getItem('parejasDescubiertas'));
        parejasDescubiertas.forEach(coordenadas => {
            if (coordenadas.length === 2) {
                const [fila, columna] = coordenadas;
                const imagen = document.getElementById(`${fila},${columna}`);
                const imagenSolucion = matrizSolucion[fila][columna];
                    imagen.src = `./img/${imagenSolucion}.jpeg`;
            }
        });
}

const sleep = (delay) => new Promise((resolve) => setTimeout(resolve, delay));
const botonReiniciar = document.getElementById("reiniciarJuego");

    botonReiniciar.addEventListener("click", () => {
        localStorage.setItem("contador", "0");
        localStorage.setItem("parejasDescubiertas", JSON.stringify([]));

        location.reload();
    });


imagenes.forEach(element => {
    element.addEventListener('click', async () => {
        if (contador < 5 && parejasDescubiertas.length < 12) {
            const coordenadasString = element.id;
            const coordenadasArray = coordenadasString.split(",")
            const [fila, columna] = coordenadasArray;
            const imagenSolucion = matrizSolucion[fila][columna];

            evaluar.push({
                imagenSolucion: imagenSolucion,
                imagen: element,
                coordenadas: coordenadasArray
            });

            console.log(coordenadasArray);
            element.src = "./img/" + imagenSolucion + ".jpeg";

            if (evaluar.length == 2) {
                if (evaluar[0].imagenSolucion == evaluar[1].imagenSolucion) {
                    alert("¡Pareja encontrada!");
                        parejasDescubiertas.push(evaluar[0].coordenadas);
                        parejasDescubiertas.push(evaluar[1].coordenadas);
                        
                        localStorage.setItem('parejasDescubiertas', JSON.stringify(parejasDescubiertas));
                } else {
                    await sleep(300);
                    evaluar[0].imagen.src = "./img/0.jpeg";
                    evaluar[1].imagen.src = "./img/0.jpeg";

                    contador++;
                    localStorage.setItem('contador', contador);
                    document.querySelector("#intentos").textContent = contador;
                }

                evaluar = [];
            }
        } else {
            alert("Ya no tienes más intentos");
            localStorage.setItem("contador", "0");
            localStorage.setItem("parejasDescubiertas", JSON.stringify([]));
            location.reload();
        }
    });
});
