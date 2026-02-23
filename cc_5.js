const employees = [
    { name: "Russell Wilson.", hourlyRate: 50, hoursWorked: 45 },
    { name: "DK Metcalf.", hourlyRate: 40, hoursWorked: 40 },
    { name: "Jaxson Smith Njigba.", hourlyRate: 45, hoursWorked: 42 }
];


function calculateBasePay(rate, hours) {
    return Math.min(hours, 40) * rate;
}


function calculateOvertimePay(rate, hours) {
    const overtimeHours = Math.max(0, hours - 40);
    return overtimeHours * (rate * 1.5);
}


function calculateTaxes(grossPay) {
    return grossPay * 0.15;
}


function processPayroll(employee) {
    const base = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
    const overtime = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
    const gross = base + overtime;
    const tax = calculateTaxes(gross);
    
    return {
        name: employee.name,
        basePay: base.toFixed(2),
        overtimePay: overtime.toFixed(2),
        grossPay: gross.toFixed(2),
        netPay: (gross - tax).toFixed(2)
    };
}


employees.forEach(emp => {
    console.log(`Payroll Report for ${emp.name}:`, processPayroll(emp));
});