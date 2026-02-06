console.log("Conexión exitosa");

let temperaturaCelsius = Number(prompt("Ingresa la temperatura en grados Celsius"));


// Nos indica si es o no es un número
let esNaN = isNaN(temperaturaCelsius);



//Si el resultado es true, se repite el ciclo hasta que se ponga un resultado diferente
while(esNaN == true){ 


    temperaturaCelsius = Number(prompt("No ingresaste un número, ingresa un número"));
    esNaN = isNaN(temperaturaCelsius);
    
}

const gradosKevin = temperaturaCelsius + 274.15;
const gradosFahrenheit = temperaturaCelsius * 1.8 + 32;

alert(`Grados Celcius: ${temperaturaCelsius}\n Grados Fahrenheit ${gradosFahrenheit}\n Grados Kelvin ${gradosKevin}`);

console.log(`Grados Celcius: ${temperaturaCelsius}\n Grados Fahrenheit ${gradosFahrenheit}\n Grados Kelvin ${gradosKevin}`);





    


