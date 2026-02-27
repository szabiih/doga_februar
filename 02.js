/*
Hogyan tudná destructing alkalmazásával létrehozni azt a változót, ami foo függvény visszatérési
értékének result tulajdonságát tartalmazza?
*/
const foo = (a, b, callback) => {
    const c = 1;
    const result = callback(a, b) + 1;
    return { er:result }
}
const {er} = foo("1", "2", (szam1, szam2) => {return szam1+szam2});
//console.log(result.result);
//console.log(result.er);
console.log(er);