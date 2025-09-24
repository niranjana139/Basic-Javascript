let student = {
  name: "John",
  grade: "A",
  passed: true
};

// Access
console.log(student.name);     // John
console.log(student["grade"]); // A

// Modify
student.grade = "B+";
student.passed = false;

// Add new key
student.subject = "Math";


// Output the whole object
console.log(student);
