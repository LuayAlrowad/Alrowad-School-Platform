export function calcAverage(a, b) {
  const x = Number(a) || 0;
  const y = Number(b) || 0;

  if (a === "" && b === "") return "";

  return ((x + y) / 2).toFixed(2);
}

export function calcYearly(firstTerm, midYear, secondTerm) {
  const f = Number(firstTerm) || 0;
  const m = Number(midYear) || 0;
  const s = Number(secondTerm) || 0;

  if (
    firstTerm === "" &&
    midYear === "" &&
    secondTerm === ""
  ) {
    return "";
  }

  return ((f + m + s) / 3).toFixed(2);
}

export function calcFinal(yearly, finalExam) {
  const y = Number(yearly) || 0;
  const f = Number(finalExam) || 0;

  if (yearly === "" && finalExam === "") {
    return "";
  }

  return ((y + f) / 2).toFixed(2);
}

export function getStatus(finalGrade) {
  const grade = Number(finalGrade) || 0;

  if (finalGrade === "") return "";

  return grade >= 50 ? "ناجحة" : "راسبة";
}

export function getExemption(grades = []) {
  const validGrades = grades
    .map((grade) => Number(grade))
    .filter((grade) => !Number.isNaN(grade));

  if (validGrades.length === 0) return "";

  const average =
    validGrades.reduce((sum, grade) => sum + grade, 0) /
    validGrades.length;

  const allAtLeast90 = validGrades.every(
    (grade) => grade >= 90
  );

  const allAtLeast75 = validGrades.every(
    (grade) => grade >= 75
  );

  if (allAtLeast90) return "إعفاء فردي";

  if (average >= 85 && allAtLeast75) {
    return "إعفاء عام";
  }

  return "غير معفاة";
}