let grades = [45, 67, 89, 32, 50, 100, 73, 20];


function getAverage(grades) {
  let sum = 0;

  for (let i = 0; i < grades.length; i++) {
    sum += grades[i];   // نجمع الدرجات كلها
  }

  let average = sum / grades.length;  // نحسب المتوسط

  if (average >= 50) {
    console.log("Average:", average, "→ Passing ✅");
  } else {
    console.log("Average:", average, "→ Failing ❌");
  }

  return average;
}


