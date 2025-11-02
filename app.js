const calculate = document.querySelector(".calc-repayments");
const repayment = document.querySelector(".repayment");
const interestOnly = document.querySelector(".interst-only");
const mortgageAmount = document.querySelector(".mortgage-amount");
const mortgageTerm = document.querySelector(".mortgage-term");
const mortgageRate = document.querySelector(".mortgage-rate");

calculate.addEventListener("click", function (e) {
  e.preventDefault();

  let p = Number(mortgageAmount.value);
    let r = Number(mortgageRate.value) / 100 / 12;
    let n = Number(mortgageTerm.value) * 12;
 
    let monthlyPayment;
    let totalPayment;
    

  if (repayment.checked) {
    const forRepayment = Math.pow(1 + r, n);
    monthlyPayment = mortgageAmount * (r * forRepayment) / (forRepayment - 1);
    totalPayment = monthlyPayment * n;
    console.log(monthlyPayment, totalPayment)
  } else {
    monthlyPayment = mortgageAmount * r;
    totalPayment = monthlyPayment * n;
    console.log(monthlyPayment, totalPayment);
  };

});