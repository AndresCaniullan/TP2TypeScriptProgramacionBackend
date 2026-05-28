import { Persona } from "./persona.js";
export class Alumno extends Persona {
    constructor(nombre, apellido, edad, profesion, haceDeporte, fechaNacimiento, carrera) {
        super(nombre, apellido, edad, profesion, haceDeporte, fechaNacimiento);
        this.carrera = carrera;
    }
    presentarse() {
        console.log(`Soy el alumno ${this.nombre} ${this.apellido} y estudio la carrera de ${this.carrera}`);
    }
}
//# sourceMappingURL=alumno.js.map