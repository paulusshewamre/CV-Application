import React from "react";

const Experience = () => {
  const [onEdit, setOnEdit] = React.useState(false);
  const [jobTitle, setJobTitle] = React.useState("");
  const [companyName, setCompanyName] = React.useState("");
  const [mainResp, setMainRep] = React.useState("");
  const [dateOfStart, setDateOfStart] = React.useState("");
  const [dateOfEnd, setDateOfEnd] = React.useState("");

  function handleSubmit() {
    // Handle form submission logic here
    console.log("Form submitted with:", {
      jobTitle,
      companyName,
      mainResp,
      dateOfStart,
      dateOfEnd,
    });

    setJobTitle(jobTitle);
    setCompanyName(companyName);
    setMainRep(mainResp);
    setDateOfStart(dateOfStart);
    setDateOfEnd(dateOfEnd);
    setOnEdit(false);
  }
  return (
    <div className="sections">
      <h2>Experience</h2>
      <p>This section contains information about work experience.</p>
      {onEdit ? (
        <div>
          <input
            type="text"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="Enter your Job Title"
          />
          <br />
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Enter your company Name"
          />
          <br />
          <input
            type="text"
            value={mainResp}
            onChange={(e) => setMainRep(e.target.value)}
            placeholder="Enter your main Responsibilities"
          />
          <br />
          <input
            type="date"
            value={dateOfStart}
            onChange={(e) => setDateOfStart(e.target.value)}
            placeholder="Enter your start date"
          />
          <br />
          <input
            type="date"
            value={dateOfEnd}
            onChange={(e) => setDateOfEnd(e.target.value)}
            placeholder="Enter your end date"
          />
          <br />
          <button className="submitBtn" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      ) : (
        <div>
          <label htmlFor="jobTitle">Job Title:</label>
          <br />
          <input value={jobTitle} id="jobTitle" readOnly />
          <br />
          <label htmlFor="companyName">Company Name:</label>
          <input value={companyName} id="companyName" readOnly />
          <br />
          <label htmlFor="mainResp">Main Responsibilities:</label>
          <input value={mainResp} id="mainResp" readOnly />
          <br />
          <label htmlFor="dateOfStart">Date Of Start:</label>
          <input value={dateOfStart} id="dateOfStart" readOnly />
          <br />
          <label htmlFor="dateOfEnd">Date Of End:</label>
          <input value={dateOfEnd} id="dateOfEnd" readOnly />
          <br />
          <button className="editBtn" onClick={() => setOnEdit(true)}>
            Edit
          </button>
        </div>
      )}
    </div>
  );
};

export default Experience;
