import React, { useMemo, useState } from "react";

const initialValues = {
  amount: "0",
  rate: "0",
  tenure: "0",
};

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function getError(value, label, min) {
  if (value.trim() === "") return `${label} is required.`;

  const number = Number(value);
  if (!Number.isFinite(number)) return `Enter a valid ${label.toLowerCase()}.`;
  if (number < min) {
    return `${label} must be ${min === 0 ? "0 or more" : "greater than 0"}.`;
  }

  return "";
}

function App() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const errors = {
    amount: getError(values.amount, "Loan amount", Number.MIN_VALUE),
    rate: getError(values.rate, "Interest rate", 0),
    tenure: getError(values.tenure, "Loan tenure", Number.MIN_VALUE),
  };
  const hasErrors = Object.values(errors).some(Boolean);

  const result = useMemo(() => {
    if (hasErrors) return null;

    const principal = Number(values.amount);
    const monthlyRate = Number(values.rate) / 1200;
    const months = Number(values.tenure) * 12;
    if (!Number.isFinite(months) || months <= 0) return null;

    const emi =
      monthlyRate === 0
        ? principal / months
        : (principal * monthlyRate) /
          -Math.expm1(-months * Math.log1p(monthlyRate));
    const totalInterest = emi * months - principal;

    if (![emi, totalInterest].every(Number.isFinite)) return null;
    return { emi, totalInterest };
  }, [hasErrors, values]);

  function updateValue(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function markTouched(event) {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  }

  const fields = [
    { name: "amount", label: "Loan amount", prefix: "₹", min: "0.01" },
    { name: "rate", label: "Annual interest rate", suffix: "%", min: "0" },
    { name: "tenure", label: "Loan tenure", suffix: "years", min: "0.01" },
  ];

  return (
    <main className="page">
      <section className="calculator" aria-labelledby="page-title">
        <h1 id="page-title">Loan EMI Calculator</h1>
        <p className="intro">Enter your loan details to calculate the monthly EMI and total interest.</p>

        <div className="calculator-card">
          <form className="input-panel" noValidate onSubmit={(event) => event.preventDefault()}>
            {fields.map((field) => {
              const error = touched[field.name] ? errors[field.name] : "";

              return (
                <div className="field" key={field.name}>
                  <label htmlFor={field.name}>{field.label}</label>
                  <div className={`input-wrap${error ? " has-error" : ""}`}>
                    {field.prefix && <span className="input-affix prefix">{field.prefix}</span>}
                    <input
                      id={field.name}
                      name={field.name}
                      type="number"
                      inputMode="decimal"
                      min={field.min}
                      step="any"
                      value={values[field.name]}
                      onChange={updateValue}
                      onBlur={markTouched}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? `${field.name}-error` : undefined}
                    />
                    {field.suffix && <span className="input-affix suffix">{field.suffix}</span>}
                  </div>
                  {error && (
                    <span className="field-error" id={`${field.name}-error`} role="alert">
                      {error}
                    </span>
                  )}
                </div>
              );
            })}
          </form>

          <section className="results" aria-live="polite" aria-label="Loan results">
            <div className="result">
              <span>Monthly EMI</span>
              <strong>{result ? currency.format(result.emi) : "—"}</strong>
            </div>
            <div className="result">
              <span>Total interest</span>
              <strong>{result ? currency.format(result.totalInterest) : "—"}</strong>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

export default App;
