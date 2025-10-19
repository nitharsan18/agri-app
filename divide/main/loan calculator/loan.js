function calculateLoan() {
    const loanAmount = document.getElementById("loanAmount").value;
    const interestRate = document.getElementById("interestRate").value;
    const loanTerm = document.getElementById("loanTerm").value;

    const monthlyInterestRate = (interestRate / 100) / 12;
    const numberOfPayments = loanTerm * 1;

    const monthlyPayment = 
        (loanAmount * monthlyInterestRate) / 
        (1 - Math.pow(1 + monthlyInterestRate, -numberOfPayments));

    if (isFinite(monthlyPayment)) {
        document.getElementById("result").innerHTML = 
            monthlyPayment.toFixed(2);
    } else {
        document.getElementById("result").innerHTML = 
            "Please enter valid numbers.";
    }
}