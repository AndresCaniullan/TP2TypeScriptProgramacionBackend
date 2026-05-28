import { Persona } from "./persona.js";
export class Profesor extends Persona {
    constructor(nombre, apellido, edad, profesion, haceDeporte, fechaNacimiento, materia) {
        super(nombre, apellido, edad, profesion, haceDeporte, fechaNacimiento);
        this.materia = materia;
    }
    presentarse() {
        console.log(`Soy el profesor ${this.nombre} ${this.apellido} y dicto la materia de ${this.materia}`);
    }
}
//# sourceMappingURL=profesor.js.map