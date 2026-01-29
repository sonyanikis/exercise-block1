/*Пусть пользователь вводит число от 1 до 100

Написать функцию, которая в качестве аргумента будет принимать это число и выводить:

- "FizzBuzz" — если делится на 3 и 5
- "Fizz" — если только на 3
- "Buzz" — если только на 5
- "Ничего" — в остальных случаях*/

let x = Number(prompt("Введите число от 1 до 100"));

let checkNumbers = (x) => {
    if (x % 15 === 0) {
        console.log("FizzBuzz");
    } else if (x % 3 === 0) {
        console.log("Fizz");
    } else if (x % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log("Ничего");
    }
}

checkNumbers(x);