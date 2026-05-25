const promedio = (nota1, nota2, nota3) => {
    return (nota1 + nota2 + nota3) / 3;
}

console.log("El promedio es:", promedio(4.5, 3.8, 5.0));

//_----------------------------------------------

const nombre = "Andrés";
const edad = 20;

console.log("Mi nombre es " + nombre + " y tengo " + edad + " años");

//--------------------------------------------

const numeros = [2, 4, 6, 8];

const dobles = numeros.map(numero => numero * 2);

console.log("Números duplicados:", dobles);