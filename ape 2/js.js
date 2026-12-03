const n = [4, 9, 2, 7, 5];

const dobles = n.map(x => x * 2);
const mayoresA4 = n.filter(x => x > 4);
const suma = n.reduce((acc, x) => acc + x, 0);

console.log(dobles);
console.log(mayoresA4);
console.log(suma);

const p = { nombre: "Ana", edad: 21, ciudad: "Salto" };
const { nombre, edad, ciudad: localidad } = p;