/*Покажи пользователю 3 вопроса через. Например:

- Столица Франции?
- 2 + 2?
- Цвет неба?

Считай количество правильных ответов и в конце выведи результат: 
"Вы набрали 2 из 3"*/

let q1 = prompt('Столица Франции?').toLowerCase();
let q2 = prompt('2 + 2?');
let q3 = prompt('Цвет неба?').toLowerCase();
const ans1 = ('париж');
const ans2 = ('4');
const ans3 = ('голубой');
let score = 0;

if(q1 === ans1) {
    score++;
}

if(q2 === ans2) {
   score++;
}

if(q3 === ans3) {
   score++;
}

console.log(`Вы набрали ${score} из 3`);
