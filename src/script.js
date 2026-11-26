let pantalla = document.getElementById("pantalla");

let numeroActual = "";
let numeroAnterior = "";
let operador = "";
let resultadoMostrado = false;

let botones = document.querySelectorAll(".botones button");

for (let i = 0; i < botones.length; i++) {

    botones[i].addEventListener("click", function() {

        let valor = botones[i].innerText;

        if (valor >= "0" && valor <= "9") {

            if (resultadoMostrado) {
                numeroActual = "";
                resultadoMostrado = false;
            }

            numeroActual += valor;

            pantalla.innerText = numeroActual;

        }

        else if (valor === "AC") {

            numeroActual = "";
            numeroAnterior = "";
            operador = "";
            resultadoMostrado = false;

            pantalla.innerText = "0";

        }

        else if (valor === "DEL") {

            numeroActual = numeroActual.slice(0, -1);
            resultadoMostrado = false;

            pantalla.innerText = numeroActual || "0";

        }

        else if (valor === ".") {

            if (resultadoMostrado) {

                numeroActual = "0.";
                resultadoMostrado = false;

                pantalla.innerText = numeroActual;

            } else if (!numeroActual.includes(".")) {

                if (numeroActual === "") {
                    numeroActual = "0.";
                } else {
                    numeroActual += ".";
                }

                pantalla.innerText = numeroActual;

            }

        }

        else if (valor === "+" || valor === "-" || valor === "*" || valor === "/") {

            if (numeroActual !== "") {

                numeroAnterior = numeroActual;
                operador = valor;
                numeroActual = "";
                resultadoMostrado = false;

            } else if (numeroAnterior !== "") {

                operador = valor;

            }

        }

        else if (valor === "=") {

            if (numeroAnterior === "" || operador === "" || numeroActual === "") {
                return;
            }

            let num1 = Number(numeroAnterior);
            let num2 = Number(numeroActual);
            let resultado;

            switch (operador) {

                case "+":
                    resultado = num1 + num2;
                    break;

                case "-":
                    resultado = num1 - num2;
                    break;

                case "*":
                    resultado = num1 * num2;
                    break;

                case "/":

                    if (num2 === 0) {
                        resultado = "Error";
                    } else {
                        resultado = num1 / num2;
                    }

                    break;

            }

            pantalla.innerText = resultado;

            if (resultado === "Error") {
                numeroActual = "";
            } else {
                numeroActual = resultado.toString();
            }

            numeroAnterior = "";
            operador = "";
            resultadoMostrado = true;

        }

    });

}