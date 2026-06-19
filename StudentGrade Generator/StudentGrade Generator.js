const student = {
  name: "Vidya",
  marks: [85, 90, 78, 88, 90]
};

console.log(student);

function calculateAverage(marks) {
  let total = 0;
  for (let i = 0; i < marks.length; i++) {
    total = total + marks[i];
  }
  return total / marks.length;
}

const avg = calculateAverage(student.marks);
function getGrade(average) {
  if (average >= 90) {
    return "A";
  } else if (average >= 80) {
    return "B";
  } else if (average >= 70) {
    return "C";
  } else if (average >= 60) {
    return "D";
  } else {
    return "F";
  }
}

function main() {
  const avg = calculateAverage(student.marks);
  const grade = getGrade(avg);
  console.log("Name:", student.name);
  console.log("Average Marks:", avg);
  console.log("Grade:", grade);
}
main();