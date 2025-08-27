
function capturarNotas() {
    let nota = parseFloat(prompt("Ingrese la nota de la evaluación:"));
    evaluarResultado(nota); 
}

function evaluarResultado(nota) {
    if (nota >= 3.0) {
        alert(`Tu nota fue ${nota} → Aprobaste`);
    } else {
        alert(`Tu nota fue ${nota} → Tienes derecho a recuperación`);
        let recuperacion = parseFloat(prompt("Ingrese la nota de recuperación:"));

        if (recuperacion >= 3.0) {
            alert(`Tu nota de recuperación fue ${recuperacion} → Aprobaste en recuperación`);
        } else {
            alert(`Tu nota de recuperación fue ${recuperacion} → Reprobaste`);
        }
    }
}

capturarNotas();
