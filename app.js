document.addEventListener('DOMContentLoaded', function() {
    document.getElementById("loan-form").addEventListener('submit', calculate);
});

function calculate(e){
  const amount = document.getElementById("loan-amount");
  const interest = document.getElementById("interest");
  const years = document.getElementById("years");
  const monthlyPayment = document.getElementById("monthly_payment");
  const totalAmount = document.getElementById("total_amount");
  const totalInterest = document.getElementById("total_interest");

  const principal = Number(amount.value);
  const annualRate = Number(interest.value);
  const yearsNum = Number(years.value);

  if (!Number.isFinite(principal) || !Number.isFinite(annualRate) || !Number.isFinite(yearsNum) || principal <= 0 || annualRate < 0 || yearsNum <= 0) {
    alert("Please enter valid numbers");
    e.preventDefault();
    return;
  }

  const calculatedInterest = annualRate / 100 / 12;
  const calculatedPayments = yearsNum * 12;
  const x = Math.pow(1 + calculatedInterest, calculatedPayments);
  const monthly = (principal * x * calculatedInterest) / (x - 1);

  if(isFinite(monthly)){
    monthlyPayment.value = monthly.toFixed(2);
    totalAmount.value = (monthly * calculatedPayments).toFixed(2);
    totalInterest.value = (monthly * calculatedPayments - principal).toFixed(2);
    document.getElementById("results").style.display = "block";
  } else {
    alert("Please check your numbers");
  }

  e.preventDefault();
}
