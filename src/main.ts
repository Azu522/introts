import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);

  ////let y const
  let nombre = "luis"
  console.log(nombre)
  nombre= "juan"
  console.log(nombre)

  const edad=2
  console.log(edad)
  
  ///let en typescrip
  let nombrel: string = "Luis"
let edad2: number = 30
let activo: boolean = true

//string
let nombrem: string = "Maria"
let mensaje = `Hola ${nombrem}`
console.log(mensaje)

//objetos
const usuario = {
nombre: "Luis",
edadñ: 30}

///objetos tipados
type Usuario = {
nombre: string
edad: number
}
///También se pueden declarar objetos con propiedades opcionales empleando el signo de ?
type Product = {
nombre: string;
precio: number;
descripcion?: string;
}
///objetos compuestos
const usuario2 = {
nombre: "Luis",
direccion: {
ciudad: "Toluca",
pais: "Mexico"
},
cursos: ["Node","NestJS","TypeScript"]
}
//operador ternario
let eda = 20 
let mendsaje = edad >= 18 ? "Mayor de edad" : "Menor de edad" 
//areglos
const numeros: number[] = [1,2,3,4] 
 
//También pueden almacenar objetos. 
type Productos={ 
nombre:string, 
precio:number 
} 
const produc: Productos[] = [ 
{ nombre: "Laptop", precio: 15000 }, 
{ nombre: "Mouse", precio: 250 }, 
{ nombre: "Teclado", precio: 800 }, 
{ nombre: "Monitor", precio: 3500 } 
]; 
 
console.log(produc); 

///recorrido de arreglo
for(let i=0;i<numeros.length;i++){ 
 console.log(numeros[i]) 
} 
 
numeros.forEach(n => console.log(n)) 

//operador spread
const h = [1,2,3] 
const b = [...h,4,5] 
///También se puede agregar otro arreglo completo. 

const a = [1, 2, 3]; 
const c = [4, 5, 6]; 
 
const resultado = [...a, ...c]; 
 
console.log(resultado);
///Ejemplo con objetos: 
const usuario3 = {...usuario, edad:30} 

///desestructuracion de objetos
const numeros5 = [10,20,30] 
const [n, v, m] = numeros 

//desestrucion de arreglos
const numeros6 = [10,20,30] 
const [k,ñ,t] = numeros 
///ejercicios
///ejercicio1
function saludar(nombre: string): string {
    return `Hola ${nombre}`;
}

console.log(saludar("Karen"));

///ejercicio2
const multiplicar = (a: number, b: number): number => {
    return a * b;
}

console.log(multiplicar(4, 5));

///ejercicio3
const producto = {
    nombre: "Laptop",
    precio: 15000,
    disponible: true
};

console.log(producto.nombre);
console.log(producto.precio);
console.log(producto.disponible);

///ejercicio4
type Usuarios = {
    nombre: string
    edad: number
}

const usuario1: Usuarios = {
    nombre: "Ana",
    edad: 22
}

const Usuario3: Usuarios = {
    nombre: "Luis",
    edad: 17
}

console.log(usuario1);
console.log(Usuario3);

///ejercicio5
let edades: number = 20;

let mensajes = edades >= 18 ? "Mayor de edad" : "Menor de edad";

console.log(mensajes);

///ejercicio6
const numerosos: number[] = [1, 2, 3, 4, 5];

// for tradicional
for (let i = 0; i < numerosos.length; i++) {
    console.log(numerosos[i]);
}

// forEach
numeros.forEach(n => console.log(n));

///ejercicio7
const numer: number[] = [1, 2, 3, 4];

const dobles = numer.map(n => n * 2);

console.log(dobles);

///ejercicio8
const edade: number[] = [15, 20, 17, 25, 30];

const mayores = edade.filter(e => e > 18);

console.log(mayores);

///ejercicio9
const nume: number[] = [5, 10, 15, 20];

const suma = nume.reduce((acc, n) => acc + n, 0);

console.log(suma);

///ejercicio10
class Producto {
    nombre: string
    precio: number

    constructor(nombre: string, precio: number) {
        this.nombre = nombre
        this.precio = precio
    }
}

const productos: Producto[] = [
    new Producto("Laptop", 15000),
    new Producto("Mouse", 300),
    new Producto("Celular", 8000),
    new Producto("Teclado", 900)
]

const caros = productos.filter(p => p.precio > 1000)

console.log(caros)

}

 ///funciones
 function sumar(a: number, b: number): number {
return a + b
}
//parametro opcional
function saludar(nombre: string, ciudad?: string) {
if(ciudad){
return `Hola ${nombre} de ${ciudad}`
}
return `Hola ${nombre}`
}

///funcion flecha
const sumar1 = (a:number, b:number):number => {
return a + b
}
bootstrap();
