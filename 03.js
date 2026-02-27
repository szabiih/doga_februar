/*
Javítsa a programot, hogy abban az esetben ha a és b paraméter nagyobb 10-nél, akkor az
eredmény objektum result tulajdonsága 0 értéket vegyen fel.
Ha a két szám 0 és 10 között van, akkor az eredmény objektum result tulajdonsága a két szám
összegét tartalmazza!
*/
const foo = (a, b, callback) => {
    const num1 = Number(a);
    const num2 = Number(b);
    
    let resultValue;

    if (num1 > 10 && num2 > 10) {
        resultValue = 0;
    } else if (num1 >= 0 && num1 <= 10 && num2 >= 0 && num2 <= 10) {
        resultValue = callback(num1, num2);
    } else {
        resultValue = null; // ha nem esik egyik feltételbe sem
    }

    return { result: resultValue };
}
const result = foo("1", "2", (szam1, szam2) => {return szam1+szam2});
//console.log(result.result);
//console.log(result.er);
console.log(result);