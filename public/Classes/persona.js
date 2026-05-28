export class Persona {
    constructor(nombre, apellido, edad, profesion, haceDeporte, fechaNacimiento) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
        this.profesion = profesion;
        this.haceDeporte = haceDeporte;
        this.fechaNacimiento = fechaNacimiento;
    }
    presentarse() {
        console.log(`Hola, mi nombre es ${this.nombre} ${this.apellido} y nací el ${this.fechaNacimiento.toLocaleDateString()}.`);
    }
}
//# sourceMappingURL=persona.js.map