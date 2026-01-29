/*Генерируется случайное число от 1 до 50. У пользователя 7 попыток угадать. После каждой попытки выводи: 
- Ближе/дальше от правильного (по сравнению с предыдущей попыткой).
- Подсказку: больше или меньше.
Для генерации случайного числа используй: Дока Math.random() — JavaScript — Дока*/

const value = Math.floor(Math.random() * 50) + 1;

let previousNum;
let num;
let i = 1;

while (num != value && i <= 7) {
    num = Number(prompt(`Угадайте число. Попытка номер: ${i}`));
    currentNum = Math.abs(value-num);
    if (num === value) {
      console.log("Вы угадали");  
    } else {
        if (num > value) {
        console.log("Меньше");
        } else {
        console.log("Больше"); 
        }
        if (i >= 2) {
            if (previousNum > currentNum) {
                console.log("Стало ближе"); 
            } else {
                console.log("Стало дальше"); 
            }
        }
    }
    i++;
    previousNum = currentNum;
}

if (i > 7) {
    console.log("Попытки закончились");
}