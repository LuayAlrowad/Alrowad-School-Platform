export function calcAverage(a, b) {
  const x = Number(a) || 0;
  const y = Number(b) || 0;

  if (a === "" && b === "") return "";

  return ((x + y) / 2).toFixed(2);
}

export function calcYearly(
  firstTerm,
  midYear,
  secondTerm
) {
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

export function calcFinal(
  yearly,
  finalExam
) {
  const y = Number(yearly) || 0;
  const f = Number(finalExam) || 0;

  if (yearly === "" && finalExam === "") {
    return "";
  }

  return (y + f).toFixed(2);
}