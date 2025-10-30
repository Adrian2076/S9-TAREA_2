debugger

//1.ejercicio

let empleados = [
    {nombre: "Ana", nota: 65},
    {nombre: "Luis", nota: 80},
    {nombre: "Carla", nota: 90},
    {nombre: "José", nota: 50},
    {nombre: "Marta", nota: 75}
]

function Promediocalificaciones(empleados){

    let sumatoria = 0;
    let promedio = 0;
    let Nnota = 0;

    for(let i=0 ; i < empleados.length; i++){

        let notas= empleados[i].nota;
        
        if ( notas >= 70){
            Nnota ++;
            sumatoria += notas;
        }
    }
    promedio = (sumatoria / Nnota );
    
    let resultado = `Promedio de notas ≥ 70: ${promedio.toFixed(2)}`; //dos decimales

    return resultado;
}
console.log(Promediocalificaciones(empleados))


//2.ejercicio

let empleados2 = [
    {nombre: "Ana", edad: 22},
    {nombre: "Luis", edad: -5},
    {nombre: "Carla", edad: 0}
]

function Contarempleados(empleados2){

    let edadinvalida = 0;

    for (let i =0; i < empleados2.length; i++){

        let edades = empleados2[i].edad;

        if (edades <= 0){
            edadinvalida ++;
        }
    }

    let resultado2 = `Cantidad de edades inválidas: ${edadinvalida}`;

    return resultado2;
}

console.log(Contarempleados(empleados2));


//3. ejercicio 

let empleados3 = [
    {nombre: "Ana", edad: 17},
    {nombre: "Luis", edad: 20},
    {nombre: "Carla", edad: 35},
    {nombre: "José", edad: 15},
    {nombre: "Marta", edad: 18}
]

function mayoresvsmenores(empleados3){

    let sumatoria1 = 0;
    let promedio1 = 0;
    let Nedad1 = 0;
    let sumatoria2 = 0;
    let promedio2 = 0;
    let Nedad2 = 0;

    for(let i=0 ; i < empleados3.length; i++){

        let edad= empleados3[i].edad;
        
        if ( edad >= 18){
            Nedad1 ++;
            sumatoria1 += edad;
        } else{
            Nedad2 ++;
            sumatoria2 += edad;
        }
    }
    promedio1 = (sumatoria1 / Nedad1 );
    promedio2 = (sumatoria2 / Nedad2 );

    let resultado1 = `Promedio de edades ≥ 18: ${promedio1.toFixed(2)}`;
    let resultado2 = `Promedio de edades < 18: ${promedio2.toFixed(2)}`;


    return `${resultado1}\n${resultado2}`;
}
console.log(mayoresvsmenores(empleados3));


//4. ejercicio

let empleado4 = {nombre: "Luis", salario: 300};

function tablademultiplicar(empleado4){

    let resultado4 = ""
    let contadorvcs = 10;
    let salario = empleado4.salario; 

    for ( let i = 1; i <= contadorvcs; i++ ){

        let tablax = salario * i
        resultado4 += `${tablax}, `;
    }

    return resultado4;
}
console.log(tablademultiplicar(empleado4));

//5: ejercicio

let empleados5 = [
    {nombre: "Ana", salario: 450},
    {nombre: "Luis", salario: 500},
    {nombre: "Carla", salario: 625},
    {nombre: "José", salario: 800},
    {nombre: "Marta", salario: 705}
]

function salariospareseimpares(empleados5){

    let sumatoriasPar = 0;
    let promediosPar = 0;
    let SalarioPar = 0;
    let sumatoriasImpar = 0;
    let promediosimpar = 0;
    let SalarioImpar = 0;

    for(let i=0 ; i < empleados5.length; i++){

        let salario= empleados5[i].salario;
        
        if ( salario % 2 == 0){
            SalarioPar ++;
            sumatoriasPar += salario;
        } else{
            SalarioImpar ++;
            sumatoriasImpar += salario;
        }
    }
    promediosPar = (sumatoriasPar / SalarioPar );
    promediosimpar = (sumatoriasImpar / SalarioImpar );

    let resultados5 = `Promedio de Salario Par: ${promediosPar.toFixed(2)}`;
    let resultados6 = `Promedio de Salario Impar: ${promediosimpar.toFixed(2)}`;


    return `${resultados5}\n${resultados6}`;
}
console.log(salariospareseimpares(empleados5));