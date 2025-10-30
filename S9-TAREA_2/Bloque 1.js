debugger
//1.ejercicio
let empleado = {nombre: "Ana", edad: 25}

function contarCaracteresEmpleado(empleado){
    let nombre= empleado.nombre;
    let cantidadcaracteres = nombre.length;
    return `El nombre ${empleado.nombre} tiene ${cantidadcaracteres} caracteres.`;
}
let resultado = contarCaracteresEmpleado(empleado);
console.log(resultado);

//2.ejercicio
let producto = {nombre: "Programador", "precio": 100}

function Contaraparicionesvocal(producto){
    let nombre = producto.nombre;
    let letra = "o";
    let aparicionvocal = 0;

    for(let i=0; i < nombre.length; i++){
        if (nombre[i] === letra){
            aparicionvocal++;
        }
    }
        return `La vocal ${letra} aparece ${aparicionvocal} veces en ${nombre}.`
}

 let resultado2 = Contaraparicionesvocal(producto);
 console.log(resultado2)

//3.ejercicio
let persona = {nombre: "Carlos", edad: 30}

function  Invertirnombre(persona){
    let Invertido = "";
    let nombre = persona.nombre;
    let Lon= nombre.length -1;

    for(let i = Lon; i >= 0; i--){
        Invertido += (nombre[i])
    }
    return `Nombre Invertido: ${Invertido}`
}
 let resultado3 = Invertirnombre(persona)
 console.log(resultado3)

//4. ejercicio

function Compararlongitudes(){
    let empleado1 = {nombre: "María", "edad": 28};
    let empleado2 = {nombre: "Guillermo", "edad": 35};

    let longitud1 = empleado1.nombre.length;
    let longitud2 = empleado2.nombre.length;

    if ( longitud1 > longitud2){
        return `El empleado con el nombre más largo es ${empleado1.nombre}, ${longitud1}.`
    } else {
        return `El empleado con el nombre más largo es ${empleado2.nombre}, ${longitud2}.`
    }
}

let resultado4 = Compararlongitudes();
console.log(resultado4);

//5.ejercicio

let empleado3 = {cargo: "Director General Académico"};

function Obteneriniciales(empleado3){

    let cargo = empleado3.cargo;
    let palabras = cargo.split(" "); //Dividir en palabras: ["Director", "General", "Académico"]
    let iniciales = "";

    for (let i=0; i < palabras.length; i++){
        
        iniciales += palabras[i][0] + "."; //Recorrer cada palabra y tomar primera letra
    }
    return iniciales
}
let resultado5 = Obteneriniciales(empleado3);
console.log(resultado5);







