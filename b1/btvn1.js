let student = {
  name: "Nguyen Van A",
  age: 20,
  gender: "male",
  scores: {
    math: 8,
    english: 7,
    science: 9
  }
};
console.log(`Tên: ${student.name}`);
console.log(`Tuổi: ${student.age}`);
const scores = student.scores;
const total = scores.math + scores.english + scores.science;
const average = total / 3;
console.log(`Điểm trung bình: ${average.toFixed(2)}`);
