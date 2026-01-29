let score = 0;
let ans = {
    "столица Франции?" : "париж",
    "2 + 2?" : "4",
    "Цвет неба?" : "голубой"
};


for (let [key, value] of Object.entries(ans)) {
    if(value === prompt(key).toLowerCase()) {
      score++;
    }
}

console.log(`Вы набрали ${score} из 3`);