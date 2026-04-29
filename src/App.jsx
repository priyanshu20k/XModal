import { useState } from "react";
import "./App.css";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Extraction of values via IDs as required
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const dob = document.getElementById("dob").value;

    // 1. Email Validation (Checking for '@')
    if (!email.includes("@")) {
      alert("Invalid email. Please check your email address.");
      return;
    }

    // 2. Phone Number Validation (Must be exactly 10 digits)
    if (phone.length !== 10) {
      alert("Invalid phone number. Please enter a 10-digit phone number.");
      return;
    }

    // 3. Date of Birth Validation (Cannot be in the future)
    const inputDate = new Date(dob);
    const today = new Date();
    if (inputDate > today) {
      alert("Invalid date of birth. Date of birth cannot be in the future.");
      return;
    }

    // On Success: Reset form and close modal
    setIsOpen(false);
  };

  const handleOutsideClick = (e) => {
    // Requirement: Close modal if clicking outside 'modal-content'
    if (e.target.className === "modal") {
      setIsOpen(false);
    }
  };

  return (
    <div className="App">
      <h1>User Details Modal</h1>
      {/* Requirement: button element with text "Open Form" */}
      <button onClick={() => setIsOpen(true)}>Open Form</button>

      {isOpen && (
        /* Requirement: Outer div with className "modal" */
        <div className="modal" onClick={handleOutsideClick}>
          {/* Requirement: Inner div with className "modal-content" */}
          <div className="modal-content">
            <form onSubmit={handleSubmit}>
              <h2>Fill Details</h2>
              
              <label htmlFor="username">Username:</label>
              <input type="text" id="username" required />

              <label htmlFor="email">Email Address:</label>
              <input type="email" id="email" required />

              <label htmlFor="phone">Phone Number:</label>
              <input type="number" id="phone" required />

              <label htmlFor="dob">Date of Birth:</label>
              <input type="date" id="dob" required />

              {/* Requirement: className "submit-button" */}
              <button type="submit" className="submit-button">
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;