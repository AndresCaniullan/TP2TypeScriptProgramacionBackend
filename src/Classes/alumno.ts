import{ Persona } from "./persona.js";

export class Alumno extends Persona {
   constructor (
        nombre: string,
        apellido: string,
        edad: number,
        profesion: string,
        haceDeporte: boolean,
        fechaNacimiento: Date,
        public carrera: string
    ) {
        super(nombre, apellido, edad, profesion, haceDeporte, fechaNacimiento);
    }

    presentarse() {
        console.log(`Soy el alumno ${this.nombre} ${this.apellido} y estudio la carrera de ${this.carrera}`);
    }
}
