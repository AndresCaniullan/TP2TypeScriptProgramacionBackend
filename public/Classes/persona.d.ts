import type { IPersona } from "../Interfaces/Ipersona.js";
export declare class Persona implements IPersona<Date> {
    nombre: string;
    apellido: string;
    edad: number;
    profesion: string;
    haceDeporte: boolean;
    fechaNacimiento: Date;
    constructor(nombre: string, apellido: string, edad: number, profesion: string, haceDeporte: boolean, fechaNacimiento: Date);
    presentarse(): void;
}
//# sourceMappingURL=persona.d.ts.map