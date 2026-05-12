import { useState } from "react";
import "./style.css";

function App() {
  const [step, setStep] = useState(1);

  return (
    <div className="container">

      <h1>Loan Application Form</h1>

      <div className="steps">
        <span className={step === 1 ? "active" : ""}>1</span>
        <span className={step === 2 ? "active" : ""}>2</span>
        <span className={step === 3 ? "active" : ""}>3</span>
      </div>

      {step === 1 && (
        <div className="form-box">
          <h2>Personal Details</h2>

          <input type="text" placeholder="Enter Name" />
          <input type="email" placeholder="Enter Email" />

          <button onClick={() => setStep(2)}>Next</button>
        </div>
      )}

      {step === 2 && (
        <div className="form-box">
          <h2>Loan Details</h2>

          <input type="number" placeholder="Loan Amount" />
          <input type="text" placeholder="Loan Purpose" />

          <div className="btns">
            <button onClick={() => setStep(1)}>Back</button>
            <button onClick={() => setStep(3)}>Next</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="form-box">
          <h2>Submit Form</h2>

          <p>Your application is ready.</p>

          <div className="btns">
            <button onClick={() => setStep(2)}>Back</button>
            <button>Submit</button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;