import { useState } from "react";

import Personalstep1 from "./components/Personalstep1";
import Accountstep2 from "./components/Accountstep2";
import Submitstep3 from "./components/Submitstep3";

import "./App.css";

export default function Registration() {
  const [step, setStep] = useState(1);

  const [submitted, setSubmitted] =
    useState(false);

  const [formData, setFormData] =
    useState({
      firstName: "",
      lastName: "",
      dob: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

  const nextStep = () => {
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log(formData);

    setSubmitted(true);
  };

  const progressWidth =
    (step / 3) * 100;

  if (submitted) {
    return (
      <div className="success-box">
        <h1>
          Registration Successful🎉
        </h1>

        <p className="tag">
          Your account has been created.
        </p>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="form-box">
        <h1 className="title">
          Registration Wizard
        </h1>

        <div className="progress-section">
          <p>Step {step} of 3</p>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${progressWidth}%`,
              }}
            ></div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <Personalstep1
              formData={formData}
              handleChange={handleChange}
              nextStep={nextStep}
            />
          )}

          {step === 2 && (
            <Accountstep2
              formData={formData}
              handleChange={handleChange}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {step === 3 && (
            <Submitstep3
              formData={formData}
              prevStep={prevStep}
            />
          )}
        </form>
      </div>
    </div>
  );
}