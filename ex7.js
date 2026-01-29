/*Пользователь вводит число (например, 1234). Выведи его в обратном порядке: 4321.
Для решения прочитать часть “Доступ к символам” iliakan Строки */

let num = prompt('введите число');
let numReserse = [];

for (let char of num) {
   numReserse.unshift(char);
}

console.log(numReserse.join(""));