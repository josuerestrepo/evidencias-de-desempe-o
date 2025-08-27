
function calcularPromedio(nota1, nota2, nota3) {
    return (nota1 + nota2 + nota3) / 3;
}

const nota1 = parseFloat(prompt("Ingrese la primera nota:"));
const nota2 = parseFloat(prompt("Ingrese la segunda nota:"));
const nota3 = parseFloat(prompt("Ingrese la tercera nota:"));


const promedio = calcularPromedio(nota1, nota2, nota3);


if (promedio >= 3.0) {
    alert("El promedio es " + promedio.toFixed(2) + " Aprobado");
} else {
    alert("El promedio es " + promedio.toFixed(2) + " Reprobado ");
}
