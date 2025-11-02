document.addEventListener("DOMContentLoaded", function () {
  const calculate = document.querySelector(".calc-repayments");
  const repayment = document.querySelector(".repayment");
  const interestOnly = document.querySelector(".interst-only");
  const mortgageAmount = document.querySelector(".mortgage-amount");
  const mortgageTerm = document.querySelector(".mortgage-term");
  const mortgageRate = document.querySelector(".mortgage-rate");
  const form = document.querySelector(".form");
  const total = document.querySelector(".total");
  const monthly = document.querySelector(".monthly");
  const inactiveState = document.querySelector(".inactive-state");
  const activeState = document.querySelector(".active-state");
   const clear = document.querySelector(".clear");



  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let p = Number(mortgageAmount.value);
    let r = Number(mortgageRate.value) / 100 / 12;
    let n = Number(mortgageTerm.value) * 12;

    let monthlyPayment;
    let totalPayment;

    if (repayment.checked) {
      const forRepayment = Math.pow(1 + r, n);
      monthlyPayment = (p * (r * forRepayment)) / (forRepayment - 1);
      totalPayment = Number(monthlyPayment) * n;
      
    } else if (interestOnly.checked) {
      monthlyPayment = p * r;
      totalPayment = monthlyPayment * n;
      console.log(monthlyPayment, totalPayment);
    }

    inactiveState.style.display = "none";
    activeState.style.display = "flex";

    total.textContent = `$${monthlyPayment.toFixed(2)}`
    monthly.textContent = `$${totalPayment.toFixed(2)}`


     clear.addEventListener("click", function(){
    form.reset();
     total.textContent = `$0.00`;
    monthly.textContent = `$0.00`;
  });

  });

});
