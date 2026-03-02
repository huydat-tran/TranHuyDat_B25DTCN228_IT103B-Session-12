let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" },
];

const femaleStudents = students.filter((s) => s.gender === "Nữ");

console.table(femaleStudents);

const maleStudents = students.filter((s) => s.gender === "Nam");

let newStudents = [];
const passedStudents = students.filter((s) => {
  if (s.score > 5) newStudents.push(s.name);
});
console.log(newStudents);

const avg =
  maleStudents.reduce((sum, s) => sum + s.score, 0) / maleStudents.length;

console.log(avg.toFixed(1));
