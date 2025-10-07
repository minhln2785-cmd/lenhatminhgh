const students = [
  { name: "An", age: 20 },
  { name: "Bình", age: 21 },
  { name: "Châu", age: 20 },
  { name: "Dũng", age: 22 }
];
const groupedByAge = students.reduce((group, student) => {
  const age = student.age;
  if (!group[age]) {
    group[age] = [];
  }
  group[age].push(student);
  return group;
}, {});
for (const age in groupedByAge) {
  console.log(`Tuổi ${age}:`);
  groupedByAge[age].forEach(student => {
    console.log(` - ${student.name}`);
  });
}
