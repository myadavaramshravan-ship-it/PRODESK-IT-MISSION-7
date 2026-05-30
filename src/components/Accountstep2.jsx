import { useState } from "react";

export default function Accountstep2({
  formData,
  handleChange,
  nextStep,
  prevStep,
}) {
  const [showPassword, setShowPassword] =
    useState(false);

  const emailRegex =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const emailError =
  formData.email !== "" &&
  !emailRegex.test(formData.email);

  const passwordError =
    formData.password.length > 0 &&
    formData.password.length < 8;

  const confirmPasswordError =
    formData.confirmPassword !== "" &&
    formData.password !==
      formData.confirmPassword;

  const isValid =
  emailRegex.test(formData.email) &&
  formData.password.length >= 8 &&
  formData.password ===
    formData.confirmPassword;

  const handleNext = (event) => {
    event.preventDefault();

    if (isValid) {
      nextStep();
    }
  };

  return (
    <div>
      <div className="input-group">
        <label>Email</label>

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
        />

        {emailError && (
          <p className="error">
            Email must contain @
          </p>
        )}
      </div>

      <div className="input-group">
        <label>Password</label>

        <div className="password-box">
          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
          />

          <span
            className="toggle-btn"
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
          >
            {showPassword
              ? "Hide"
              : "Show"}
          </span>
        </div>

        {passwordError && (
          <p className="error">
            Password must be at least 8
            characters
          </p>
        )}
      </div>

      <div className="input-group">
        <label>Confirm Password</label>

        <input
          type={
            showPassword
              ? "text"
              : "password"
          }
          name="confirmPassword"
          placeholder="Confirm password"
          value={
            formData.confirmPassword
          }
          onChange={handleChange}
        />

        {confirmPasswordError && (
          <p className="error">
            Passwords do not match
          </p>
        )}
      </div>

      <div className="button-group">
        <button
          className="back-btn"
          onClick={prevStep}
        >
          Back
        </button>

        <button
          className="next-btn"
          onClick={handleNext}
          disabled={!isValid}
        >
          Next
        </button>
      </div>
    </div>
  );
}