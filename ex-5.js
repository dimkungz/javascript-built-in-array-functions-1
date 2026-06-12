const students = [
  { name: "John", score: 80 },
  { name: "Jane", score: 90 },
  { name: "Jim", score: 85 },
  { name: "Joan", score: 95 },
];

function getAverageStudentScore(students) {
  let f = students.reduce((acc, cur) => acc + cur.score, 0);
  console.log(f);
  return f / students.length;
}

let i = getAverageStudentScore(students); // Output: 87.5
console.log(i);
