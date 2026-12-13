# Loan EMI Calculator

A responsive React web application for calculating monthly loan EMI and total interest.

## Live Demo

https://emi-calc-nine.vercel.app/

## Features

- Calculate monthly EMI from loan amount, annual interest rate, and tenure
- Display the total interest payable
- Support loans with zero interest
- Show validation feedback for missing or invalid values
- Format results in Indian rupees using the `en-IN` locale
- Responsive layout for desktop and mobile screens
- Accessible form labels, error messages, and live result updates

## Tech Stack

- React 18
- Vite
- JavaScript
- CSS

## Usage

1. Enter the loan amount in rupees.
2. Enter the annual interest rate as a percentage.
3. Enter the loan tenure in years.
4. Review the monthly EMI and total interest displayed beneath the form.

The results update automatically. Invalid or incomplete values show a dash until all fields are valid.

## EMI Formula

For a loan with principal `P`, monthly interest rate `r`, and tenure `n` in months:

```text
EMI = P * r / (1 - (1 + r)^-n)
```

When the annual interest rate is zero, the calculator uses:

```text
EMI = P / n
```

Total interest is calculated as:

```text
Total Interest = (EMI * n) - P
```

## Project Structure

```text
.
├── index.html
├── package.json
├── src
│   ├── App.jsx       # Calculator logic and UI
│   ├── main.jsx      # React entry point
│   └── styles.css    # Application styles
└── dist              # Generated production build
```
