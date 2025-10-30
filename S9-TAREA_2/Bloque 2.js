debugger
//1.ejrcicio
let empleados = [
    {nombre: "Ana", edad: 22},
    {nombre: "Santiago", edad: 30},
    {nombre: "Rosa", edad: 27}
]

function Contarcaracteres(empleados){

    let resultado = "";

    for(let i=0 ; i < empleados.length; i++){

        let nombre= empleados[i].nombre;
        let cantidadcaracteres = nombre.length;

        resultado += `${nombre} → ${cantidadcaracteres} carateres\n`; // \n salto de linea
    }
    return resultado
}

console.log(Contarcaracteres(empleados))

//2.ejercicio

let empleados1 = [
    {nombre: "Andrea"},
    {nombre: "Marcos"},
    {nombre: "Lucía"}
]

function Contaraparicionesvocal(empleados1){
    
    let resultado2 = "";

    for(let i=0; i < empleados1.length; i++){

        let nombreempleado = empleados1[i].nombre;
        let vocal = "a";
        let aparicionvocal = 0; // Resetear contador para cada empleado

        for (let j =0; j < nombreempleado.length; j++){

            if (nombreempleado[j] === vocal){  // para convertir letra a minuscula usamos: toLowerCase()
                aparicionvocal++;
            }
        }
            resultado2 += `La vocal ${vocal} aparece ${aparicionvocal} veces en ${nombreempleado}.\n`
    }
        return resultado2
}
console.log(Contaraparicionesvocal(empleados1))

//3. ejercicio

let empleados3 = [
    {nombre: "Luis"},
    {nombre: "Carmen"},
    {nombre: "Pedro"}
]

function Invertirnombres(empleados3){

    let resultado3 = "";

    for (let i =0; i < empleados3.length; i++){
        
        let Invertido = "";
        let nombre = empleados3[i].nombre;
        let Lon= nombre.length -1;
        
        for(let h = Lon; h >= 0; h--){
            Invertido += (nombre[h])
    }
    resultado3 += `${nombre} → ${Invertido}\n`
}
       return resultado3
}
 console.log(Invertirnombres(empleados3))


//4. ejercicio

let empleados4 = [
    {nombre: "Carlos", ciudad: "Milagro"},
    {nombre: "Andrea", ciudad: "Guayaquil"},
    {nombre: "José", ciudad: "Quito"}
]

function Compararlongitudes(empleados4){

    let resultado4 = "";
    let ciudadMasLarga = "";
    let longitudMaxima = 0;

    for (let i = 0; i < empleados4.length; i ++){

         let ciudad = empleados4[i].ciudad;
         let longuitud = ciudad.length;

         if (longuitud > longitudMaxima){
            longitudMaxima = longuitud;
            ciudadMasLarga = ciudad;
         }
    }
    resultado4 = `La ciudad con más letras es '${ciudadMasLarga}' (${longitudMaxima} letras).`;
    return resultado4;
}
console.log(Compararlongitudes(empleados4));

//5.ejercicio

empleados5 = [
    {cargo: "Director General Académico"},
    {cargo: "Jefe de Laboratorio"},
    {cargo: "Asistente Administrativo"}
]

function Obteneriniciales(empleados5){

    let resultado5 = "";

    for (let i =0; i < empleados5.length; i ++){

        let cargo = empleados5[i].cargo;
        let palabras = cargo.split(" "); //Dividir en palabras: ["Director", "General", "Académico"]
        let iniciales = "";

        
        for (let j=0; j < palabras.length; j++){
            
            iniciales += palabras[j][0] + "."; //Recorrer cada palabra y tomar primera letra
        }
        resultado5 += `${cargo} → ${iniciales}\n`;
    }
    return resultado5
}
console.log(Obteneriniciales(empleados5));
