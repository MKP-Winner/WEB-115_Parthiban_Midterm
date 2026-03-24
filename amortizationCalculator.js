document.getElementById("calculateAmortization").onclick = calculateAmortization;

function calculateAmortization() {
    const principal = parseFloat(document.getElementById("loanAmount").value);
    const annualRate =  parseFloat(document.getElementById("interestRate").value);
    const years = parseFloat(document.getElementById("loanTerm").value);
    const monthlyRate = annualRate / 12;
    const numberOfPayments = years * 12
    const tableBody = document.getElementById('scheduleTable');
    let remainingBalance = principal;
    let monthlyPayment = ((monthlyRate * principal) / (1 - Math.pow(1 + monthlyRate, -numberOfPayments))).toFixed(2);
    tableBody.innerHTML = "";
    for (let i = 1; i <=numberOfPayments; i++) {
        const interestPayment = (remainingBalance * monthlyRate) - principal;
        const InterestPaid = monthlyRate * principal
        const principalPayment = monthlyPayment - interestPayment;
        remainingBalance -= principalPayment;
    }

    
}



















