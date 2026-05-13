document.write("1.	Создайте функции для вычисления максимума и минимума элементов числовой последовательности.<br><br>");
let a=Array(0, 1, 2, 3, 4, 5, 6, 7, 8, 9);
document.write("Числовая последовательность: "+a+"<br>");
    function FindMax(a){
        let max=a[0];
        for(let i = 1; i < a.length; i++){
            if(a[i] > max) 
                max = a[i];
        }
        return max;
    }
    function FindMin(a){
        let min = a[0];
        for(let i = 1; i < a.length; i++){
            if(a[i] < min) 
                min = a[i];
        }
        return min;
    }
let max = FindMax(a);
document.write("Максимум числовой последовательности: "+max+"<br>");
let min = FindMin(a);
document.write("Минимум числовой последовательности: "+min+"<br>");

document.write("<br>2.	Известны оценки ученика по 10 предметам. Выведите на экран среднюю оценку.<br><br>");
let marks=Array(5, 5, 5, 5, 5, 4, 4, 4, 4, 4);
document.write("Оценки ученика: "+marks+"<br>");
    function FindAvg(a) {
        let sum = 0;
        let avg = 0;
        for (let i = 0; i < a.length; i++) {
            sum = sum + a[i];
        }
        avg = sum / a.length;
        return avg;
    }
let avg = FindAvg(marks);
document.write("Средняя оценка ученика: "+avg+"<br>");

document.write("<br>3.	Создайте функцию для расчета факториала натурального числа n.<br><br>");
let n=3;
document.write("Натуральное число: "+n+"<br>");
    function FindFactorial(n){
        if(n === 0 || n === 1){
            return 1;
        }
        else{
            let fact = 1;
            for(let i = 2; i <= n;i++){
                fact = fact * i; 
            }
            return fact;
        }
    }
let fact = FindFactorial(n);
document.write("Факториал натурального числа: "+fact+"<br>");

document.write("<br>4.	Выведите на экран сумму цифр трехзначного числа.<br><br>");
let num=123;
document.write("Трехзначное число: "+num+"<br>");
    function FindSummNum(a){
        if(num < 100 || num > 999){
            return;
        }
        else{
            let a = Math.floor(num / 100);
            let b = Math.floor((num / 10) % 10);
            let c = Math.floor(num % 10);
            return a + b + c;
        }
    }
let summ = FindSummNum(num);
if (typeof summ !== 'undefined') {
    document.write("Сумма цифр трехзначного числа: "+summ+"<br>");
} else {
    document.write("Не трехзначное число....<br>");
}

document.write("<br>5 Дана последовательность вещественных чисел. Создайте функцию для вывода на экран отсортированных по возрастанию чисел последовательности.<br><br>");
let a2=Array(4, 3, 7, 2, 5, 1, 0, 9, 8, 6);
document.write("Данный массив: "+a2+"<br>");
    function sortNumbers(arr) {
        let n = arr.length;
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                // меняем местами
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
            }
        }
        return arr;
    }
let sort_a2 = sortNumbers(a2);
document.write("Отсортированный масиив: "+ sort_a2 +"<br>");

document.write("<br>6 Создайте функцию, которая принимает на вход текстовую строку и возвращает количество символов “a” (буква русского алфавита, без учета регистра), содержащихся в этой строке.<br><br>");
let stroka = "Аа Бв ГДЕ ЁЖ ааа";
document.write("Данная строка: "+ stroka +"<br>");
    function countA(str) {
        let count = 0;
        for (let i = 0; i < str.length; i++) {
            let ch = str[i];
            if (ch === "а") {
                count++;
            }
            else if(ch === "А"){
                count++;
            }
        }
        return count;
    }
let count = countA(stroka);
document.write("Ответ: "+ count +"<br>");

document.write("<br>7 Создайте функцию для подсчета всех одинаковых слов в предложении(без учета регистра).<br><br>");
let stroka2 = "Синий белый красный синий красный синий синий";
document.write("Данная строка: "+ stroka2 +"<br>");

    function countDuplicates(str) {
        let words = str.toLowerCase().split(" ");
        let wordCount = {};

        for (let word of words) {
            if (wordCount[word]) {
                wordCount[word]++;
            } else {
                wordCount[word] = 1;
            }
        }

        let duplicates = 0;
        for (let word in wordCount) {
            if (wordCount[word] > 1) {
                duplicates += wordCount[word];
            }
        }

        return duplicates;
    }

let otvet = countDuplicates(stroka2);
document.write("Ответ: "+ otvet);