/*
- Mi az osztály?
    Az osztály az objektumorientált programozás (OOP) alapvető alkotóeleme. Egy tervrajz / minta ami alapján megvalósítjuk a példányosítást
    és objektumokat hozunk létre. Egy osztályhoz hozzá tudunk rendelni változókat, függvényeket (különböző értékeket).

- Mi a példányosítás?
    A példányosítás az a folyamat amikor egy már előre definiált osztályból objektumokat (példányokat) hozunk létre, megvalósítjuk az osztályt
    és egyedi értékeket rendelunk a konstrukorban megadt változóknak (mezőknek). A példányosítás a konstruktor függvény meghívásával történik.

- Mi a kapcsolat az osztály és a példány között?
    Az osztály a minta / terv akkor a példány egy elkészült darab.
    Pl.: ha van egy Ház osztályunk akkor ha azt példányosítjuk létrehozunk vele egy "létező" házat aminek már saját értékei vannak.

- Mi a higher order function?
    A higher order function (magasabb rendű függvény) egy olyan function ami a paraméterébe egy másik függvényt fogad be (úgynevezett callback fg.-t),
    majd a paraméterben megadott függvényt meghívja a fg. törzsében. Visszatérési értéke is egy függvény.

- Mit nevezünk callbacknek?
    A callback egy olyan típusú függvény amit egy másik függvény paraméterébe írunk be és később meghívjuk azt a fg. törzsében (műveletet végzünk vele).
*/

//  Mit ír ki az alábbi program?    ->  undefined (mert nincs az object-nek result kulcsa) és 121 (a numbert string-é alakítja)
const foo = (a, b, callback) => {
    const c = 1;
    const result = callback(a, b) + 1;
    return { er:result }
}
const result = foo("1", "2", (szam1, szam2) => {return szam1+szam2});
console.log(result.result);
console.log(result.er);