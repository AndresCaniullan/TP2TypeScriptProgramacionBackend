import type { IPersona } from "../Interfaces/Ipersona.js";

export class Persona implements IPersona<Date> {
    constructor(
        public nombre: string,
        public apellido: string,
        public edad: number,
        public profesion: string,
        public haceDeporte: boolean,
        public fechaNacimiento: Date
    ) {}

    presentarse() {
        console.log(`Hola, mi nombre es ${this.nombre} ${this.apellido} y nací el ${this.fechaNacimiento.toLocaleDateString()}.`);
    }
}
