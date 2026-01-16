import React, { useState } from 'react';

const EmployeeTaxCalculator = () => {
    const [basicPay, setBasicPay] = useState('');
    const [salaryDetails, setSalaryDetails] = useState(null);
    const [grade, setGrade] = useState('');
    const [bonus, setBonus] = useState(null);

    const calculateSalary = (basic) => {
        // DA is 30 percentage of BasicPay, HRA is 10 percent of Basic Pay,
        // Special_allowance is 5 percent of Basic Pay
        const da = basic * 0.30;
        const hra = basic * 0.10;
        const specialAllowance = basic * 0.05;
        const totalSalary = basic + da + hra + specialAllowance;

        setSalaryDetails({
            basic,
            da,
            hra,
            specialAllowance,
            totalSalary
        });
    };

    const handleInputChange = (e) => {
        const val = parseFloat(e.target.value);
        setBasicPay(e.target.value);

        if (!isNaN(val)) {
            calculateSalary(val);
        } else {
            setSalaryDetails(null);
        }
        // Clear previous results when input changes
        setGrade('');
        setBonus(null);
    };

    const checkGrade = () => {
        if (!salaryDetails) return;
        const total = salaryDetails.totalSalary;
        let g = '';

        // a. If Total_salary between 10000 to 20000 then the grade is “A”
        // b. If Total_salary between 20001 to 30000 then the grade is “B”
        // c. If Total_salary between 30001 to 40000 then the grade is “C”
        // d. If Total_salary is greater than 40000 the category is “EXC”

        if (total >= 10000 && total <= 20000) {
            g = 'A';
        } else if (total >= 20001 && total <= 30000) {
            g = 'B';
        } else if (total >= 30001 && total <= 40000) {
            g = 'C';
        } else if (total > 40000) {
            g = 'EXC';
        } else {
            g = 'No Grade (Total Salary < 10000)';
        }
        setGrade(g);
        setBonus(null); // Reset bonus if grade is re-checked
    };

    const checkBonus = () => {
        if (!grade || !salaryDetails) return;
        const basic = salaryDetails.basic;
        let b = 0;

        // a. If grade is A Bonus is 15 percent of Basic_Pay
        // b. If grade is B Bonus is 12 percent of Basic_Pay
        // c. If grade is C Bonus is 6 percent of Basic_Pay
        // d. If grade is EX Bonus is 5 percent of Basic_Pay

        if (grade === 'A') {
            b = basic * 0.15;
        } else if (grade === 'B') {
            b = basic * 0.12;
        } else if (grade === 'C') {
            b = basic * 0.06;
        } else if (grade === 'EXC' || grade === 'EX') {
            b = basic * 0.05;
        }
        setBonus(b);
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h2>Employee Tax Calculator</h2>

            <div style={{ marginBottom: '20px' }}>
                <label>
                    Enter Basic Pay:
                    <input
                        type="number"
                        value={basicPay}
                        onChange={handleInputChange}
                        placeholder="Enter Basic Pay"
                        style={{ marginLeft: '10px', padding: '5px' }}
                    />
                </label>
            </div>

            {salaryDetails && (
                <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px', maxWidth: '400px', backgroundColor: '#f9f9f9' }}>
                    <h3 style={{ marginTop: 0 }}>Salary Breakdown</h3>
                    <p>Basic Pay: {salaryDetails.basic.toFixed(2)}</p>
                    <p>DA (30%): {salaryDetails.da.toFixed(2)}</p>
                    <p>HRA (10%): {salaryDetails.hra.toFixed(2)}</p>
                    <p>Special Allowance (5%): {salaryDetails.specialAllowance.toFixed(2)}</p>
                    <hr />
                    <p><strong>Total Salary: {salaryDetails.totalSalary.toFixed(2)}</strong></p>
                </div>
            )}

            <div style={{ marginBottom: '20px' }}>
                <button
                    onClick={checkGrade}
                    disabled={!salaryDetails}
                    style={{ padding: '10px 20px', cursor: 'pointer', marginRight: '10px' }}
                >
                    Check_grade
                </button>
            </div>

            {grade && (
                <div style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#eef', display: 'inline-block' }}>
                    <strong>Employee Grade: {grade}</strong>
                </div>
            )}

            <div style={{ marginBottom: '20px' }}>
                <button
                    onClick={checkBonus}
                    disabled={!grade}
                    style={{ padding: '10px 20px', cursor: 'pointer' }}
                >
                    check_bonus
                </button>
            </div>

            {bonus !== null && (
                <div style={{ padding: '10px', backgroundColor: '#efe', display: 'inline-block' }}>
                    <strong>Bonus Amount: {bonus.toFixed(2)}</strong>
                </div>
            )}
        </div>
    );
};

export default EmployeeTaxCalculator;
