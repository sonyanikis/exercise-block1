//Пользователь вводит любое число (например, 547). Выведи сумму его цифр: 5 + 4 + 7 = 16.

let num = prompt('введите число');
let sum = 0;

for (i = 0; i < num.length; i++) {
   sum = sum + Number(num[i]);
}

console.log(sum);