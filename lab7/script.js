const arr = [0, 123, 2, 3, 40];
const str = ["слово1", "слово2", "слово3", "слово4", ["слово5.1", "слово5.2", "слово5.3"]];

console.log(`arr: ${arr}`);
console.log(`str: ${str}`);

// 1. Сформируйте новый массив arr_new1, каждый элемент которого будет состоять из суммы соответствующего 
// элемента массива arr с его удвоенным индексом.
const arr_new1 = arr.map((elem, index) => elem + index*2);
console.log(`Первое задание: ${arr_new1}`);

// 2 Подсчитайте количество элементов массива arr, оканчивающихся на цифру 0
let col = arr.reduce((accum, elem) => {
    if (elem % 10 === 0 ) return accum + 1;
    return accum;
}, 0);
console.log(`Второе задание: ${col}`)

// 3 Сформируйте новый массив arr_new2, каждый элемент которого будет равен средним значениям соседних 
// элементов arr, начиная с первого элемента arr.
const arr_new2 = arr.map((elem, index) => {
    if (index === 0) return (arr[arr.length-1]+arr[1]) / 2;
    if ( index === arr.length-1) return (arr[arr.length-2]+arr[0]) / 2;
    return (arr[index-1]+arr[index+1]) / 2;
});
console.log(`Третье задание: ${arr_new2}`);

// 4 Создайте стрелочную функцию для вывода числа, полученного из k-го элемента arr, путем перестановки 
// цифр этого элемента в обратном порядке. Встроенную функцию reverse использовать нельзя.
let k = 1;
let fun1 = (k) => {
    if (0<=k && k<arr.length) {
        let otvet = 0;
        let elem = arr[k];
        while (elem > 0){
            otvet = otvet * 10 + elem % 10;
            elem = Math.floor(elem / 10);
        } 
        console.log(`Четвертое задание: ${otvet}`);
    }
    else {
        console.log("Четвертое задание: Такого элемента не существует!");
        return;
    }
};
fun1(k);

// 5 Простыми числами называются те, которые делятся только на единицу и на себя. Удалите из массива 
// arr элементы, являющиеся простыми числами.
const new_arr = arr.filter((elem) => {
    if (elem < 2) return true;
    for (let i=2; i<=Math.sqrt(elem);i++){
        if (elem % i === 0) return true;
    }
});

console.log(`Пятое задание: ${new_arr}`);

// 6 Создайте функцию для вывода k-го символа из n-го элемента массива str.
let fun3 = (n, k) => {
    let elem = str[n];
    if (n >= str.length || k >= elem.length) {
        console.log("Шестое задание: Такого элемента или символа не существует"); 
        return;
    }

    if (Array.isArray(elem)) console.log("Шестое задание: n-ый элемент это массив");
    else console.log(`Шестое задание: ${elem[k]}`);
};
fun3(0, 3);

// 7 Создайте массив, состоящий из всех строчных элементов массива str и вставьте его вторым по порядку элементом в массив str.
const strCopy = [...str];
const new_str1 = strCopy.filter((elem) => {
    if (Array.isArray(elem)) return false;
    else{
        return true;
    }
});
strCopy.splice(1, 0, new_str1);
console.log(`Седьмое задание: ${strCopy}`);

// 8 Создайте стрелочную функцию, принимающую аргумент k. Данная функция должна выводить количество символов k-го элемента, взятого
// из последнего элемента str, представляющего собой массив.
let fun4 = (k) => {
    if (0<=k && k<str[str.length-1].length) {
        let elem = str[str.length-1][k];
        console.log(`Восьмое задание: ${elem.length}`);
    }
    else{
        console.log("Восьмое задание: Такого элемента не существует!");
        return;
    }
};
fun4(1);

// 9 Создайте стрелочную функцию, которая меняет местами k-й и n-й элементы массива str.
let fun5 = (n ,k) => {
    let strCopy = [...str];
    if (n == strCopy.length-1 || k == strCopy.length-1){
        console.log("Девятое задание: Данный элемент это массив!");
    }
    else if (0<=n && n<strCopy.length && 0<=k && k<strCopy.length) {
        let temp = strCopy[k];
        strCopy[k] = strCopy[n];
        strCopy[n] = temp;
        console.log(`Девятое задание: ${strCopy}`);
    }
    else {
        console.log("Девятое задание: Такого элемента не существует!");
        return;
    }
};
fun5(0, 1);

// 10.Подсчитайте общее количество вхождений символа «с» (без учета регистра) в нечетные строки массива str.
let fun6 = () => {
    let col = 0;
    let stroka = str.filter((elem, index) =>{
        if(index % 2 === 0 || Array.isArray(elem)) return false;
        else return elem;
    }).toString().toLowerCase();

    for (let i=0; i < stroka.length;i++){
        if (stroka[i] === "с") {
            col++;
        }
    }
    console.log(`Десятое задание: ${col}`);
};
fun6();

// 11.Создайте стрелочную функцию для вывода строки, состоящей из первых букв каждого элемента str, также в эту строку должны входить первые
// символы элементов из последнего элемента str.
let fun7 = () => {
    let stroka = "";

    for(let i=0; i<str.length-1;i++){
        stroka = stroka + str[i][0];
    }

    let lastElem = str[str.length-1];
    for (let i in lastElem){
        stroka = stroka + lastElem[i][0];
    }

    console.log(`Одиннадцатое задание: ${stroka}`)
};
fun7();

// 12.* Выведите массив, состоящий из элементов str, каждый из которых записан в обратном порядке. Встроенные функции использовать нельзя.
let fun8 = () => {
    let new_str2 = str.filter((elem) => {
        if (Array.isArray(elem)) return false;
        else return elem;
    }).map((elem) => {
        let slovo = "";
        for (let i=elem.length-1; i>=0; i--){
            slovo = slovo + elem[i];
        }
        return slovo;
    });

    let lastElem = [...str[str.length-1]];
    for (let i=0; i<Math.floor(lastElem.length/2); i++){
        let temp = lastElem[i];
         lastElem[i] = lastElem[lastElem.length -1 -i];
         lastElem[lastElem.length -1 -i] = temp;
    }
    new_str2.push(lastElem);

    console.log(`Двенадцатое задание: ${new_str2}`);
};
fun8();