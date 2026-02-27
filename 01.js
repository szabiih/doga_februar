/*
Hogyan módosítaná a programot, hogy short hand property alkalmazásával a visszatérési objektum
result tulajdonsága tartalmazza kiszámított eredményt?
*/
const foo = (a, b, callback) => {
    const c = 1;
    const result = callback(a, b) + 1;
    return {result}
}
const result = foo("1", "2", (szam1, szam2) => {return szam1+szam2});
console.log(result.result);
console.log(result.er);