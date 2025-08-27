
const Año_ACTUAL = 2025;

function calcularEdad() {
    const nacimiento = parseInt(prompt("Ingrese su año de nacimiento:"));
    const edad = Año_ACTUAL - nacimiento;
    clasificarEdad(edad); 
}

const clasificarEdad = (edad) => {
    if (edad < 18) {
        alert(`Tienes ${edad} años → Eres menor de edad`);
    } else if (edad >= 18 && edad < 60) {
        alert(`Tienes ${edad} años → Eres adulto`);
    } else {
        alert(`Tienes ${edad} años → Eres adulto mayor`);
    }
};


calcularEdad();
