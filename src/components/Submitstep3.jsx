export default function Submitstep3({
  formData,
  prevStep,
}) {
  return (
    <div>
      <h2 className="review-title">
        Review Details
      </h2>
      <br />

      <div className="review-box">
        <p>
          <strong>First Name:</strong>{" "}
          {formData.firstName}
        </p>

        <p>
          <strong>Last Name:</strong>{" "}
          {formData.lastName}
        </p>

        <p>
          <strong>Date of Birth:</strong>{" "}
          {formData.dob
            ? new Date(
                formData.dob
              ).toLocaleDateString()
            : ""}
        </p>

        <p>
          <strong>Email:</strong>{" "}
          {formData.email}
        </p>
      </div>

      <div className="button-group">
        <button
          type="button"
          className="back-btn"
          onClick={prevStep}
        >
          Back
        </button>

        <button
          type="submit"
          className="submit-btn"
        >
          Submit
        </button>
      </div>
    </div>
  );
}