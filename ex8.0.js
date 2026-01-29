//Пользователь вводит любое число (например, 547). Выведи сумму его цифр: 5 + 4 + 7 = 16.

let num = prompt('введите число').split('');
let sum = 0;

for (let char of num) {
   sum = sum + Number(char);
}

console.log(sum);