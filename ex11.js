/*Пользователь вводит пароль. Условия:

- Длина от 6 до 20 символов
- Есть хотя бы одна цифра 
- Есть хотя бы одна заглавная буква 
- Есть хотя бы один спецсимвол !@#$%^&*  

Выведи "Пароль надёжный" или "Пароль слабый".*/

let password = prompt("Введите пароль").split('');
let length = false;
let includesNumber = false;
let includesCapitalLetter = false;
let includesSimbol = false;
const simbols = ["!", "@", "#", "$", "%", "^", "&", "*"];

if (password.length >= 6 && password.length <= 20) {
    length = true;
}

for (char of password) {
    if (char >= "0" && char <= "9") {
        includesNumber = true;
    }
    if (char >= "A" && char <= "Z") {
        includesCapitalLetter = true;
    }
    if (simbols.includes(char)) {
        includesSimbol = true;
    }
}

if (length && includesNumber && includesCapitalLetter && includesSimbol) {
    console.log("Пароль надёжный");
} else {
    console.log("Пароль слабый");
};
