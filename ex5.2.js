let score = 0;
let questions = [
  {
    question: "Столица Франции?",
    answer: "париж"
  },
  {
    question: "2+2?",
    answer: "4"
  },
  {
    question: "Цвет неба?",
    answer: "голубой"
  }
]

for (let question of questions) {
  if(question.answer === prompt(question.question).toLowerCase()) {
      score++;
    }
}

console.log(`Вы набрали ${score} из 3`);