import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";

export default function Personalstep1({
  formData,
  handleChange,
  nextStep,
}) {
  const isValid =
    formData.firstName.trim() !== "" &&
    formData.lastName.trim() !== "" &&
    formData.dob !== "";

  const handleNext = (event) => {
    event.preventDefault();

    if (isValid) {
      nextStep();
    }
  };

  const handleDateChange = (date) => {
    handleChange({
      target: {
        name: "dob",
        value: date,
      },
    });
  };

  return (
    <div>
      <div className="input-group">
        <label>First Name</label>

        <input
          type="text"
          name="firstName"
          placeholder="Enter first name"
          value={formData.firstName}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Last Name</label>

        <input
          type="text"
          name="lastName"
          placeholder="Enter last name"
          value={formData.lastName}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Date of Birth</label>

        <DatePicker
          selected={formData.dob}
          onChange={handleDateChange}
          placeholderText="Select date"
          dateFormat="dd/MM/yyyy"
          showYearDropdown
          scrollableYearDropdown
          yearDropdownItemNumber={100}
          maxDate={new Date()}
          className="date-picker"
        />
      </div>

      <button
        className="next-btn"
        onClick={handleNext}
        disabled={!isValid}
      >
        Next
      </button>
    </div>
  );
}