import { Persona } from "./Classes/persona.js";
import { Alumno } from "./Classes/alumno.js";
import { Profesor } from "./Classes/profesor.js";
// Crear una instancia de PersonaYO, la cual es un objeto de la clase Persona, con mis datos personales.
const PersonaYo = new Persona("Andrés", "Caniullan", 26, "Profesor", true, new Date(2000, 0, 20));
//Creo las instancias de Alumno y Profesor, las cuales son objetos de las clases Alumno y Profesor respectivamente, con datos personales inventados.
const Alumno1 = new Alumno("Hector", "González", 20, "Estudiante", true, new Date(2003, 5, 15), "Ingeniería en Sistemas");
const Profesor1 = new Profesor("Juan", "Perez", 45, "Profesor", false, new Date(1980, 2, 10), "Matemáticas");
//Muestro por consola la presentación de cada uno de los objetos creados, utilizando el método presentarse() de cada clase.
PersonaYo.presentarse();
console.log(PersonaYo);
console.log("--------------------------------------------------");
console.log("--------------------------------------------------");
Profesor1.presentarse();
console.log(Profesor1);
console.log("--------------------------------------------------");
console.log("--------------------------------------------------");
Alumno1.presentarse();
console.log(Alumno1);
//# sourceMappingURL=main.js.map