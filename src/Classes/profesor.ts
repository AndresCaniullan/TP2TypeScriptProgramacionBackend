import{ Persona } from "./persona.js";

export class Profesor extends Persona {
   constructor (
        nombre: string,
        apellido: string,
        edad: number,
        profesion: string,
        haceDeporte: boolean,
        fechaNacimiento: Date,
        public materia: string
    ) {
        super(nombre, apellido, edad, profesion, haceDeporte, fechaNacimiento);
    }

    presentarse() {
        console.log(`Soy el profesor ${this.nombre} ${this.apellido} y dicto la materia de ${this.materia}`);
    }
}
