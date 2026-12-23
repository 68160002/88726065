console.log("เชื่อมไฟล์ JavaScript สำเร็จ");

//ประกาศตัวแปรเก็บข้อมูลส่วนตัว
const fullName = "โชติกา เทพษร";
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
let yearsOfStudy = 1;

console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);

//เขียนฟังก์ชันคำนวณเกรดจากคะแนน
function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}
console.log(getGrade(95)); // A
console.log(getGrade(65)); // C
console.log(getGrade(40)); // F
//ทดสอบเรียกฟังก์ชัน
console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");

//วนซ้ำแสดงรายวิชาที่สนใจ
for (let i = 0; i < favoriteSubjects.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}

//ต่อยอด เขียนฟังก์ชัน isValidEmail(email) ต่อยอด 1
function isValidEmail(email){
     return email.includes("@") && email.includes(".");
}
console.log(isValidEmail("email1@gmail.com")); 
console.log(isValidEmail("email2.com"));          
console.log(isValidEmail("email3@com"));          
console.log(isValidEmail("email"));

//เขียนฟังก์ชัน calculateAverage(scores) ต่อยอด 2
function calculateAverage(scores){
    if (scores.length === 0) return 0;

    let total = 0;
    for (let i = 0; i < scores.length; i++) {
        total += scores[i];
    }
    return total / scores.length;
} 
console.log(calculateAverage([50,88,99,67])); 
console.log(calculateAverage([]));

//ต่อยอด 3 ให้ผลลัพธ์เหมือนกัน
let i = 0;
while( i < favoriteSubjects.length){
    console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
    i++;
}

