import React from "react";

const Education = () => {
  const [onEdit, setOnEdit] = React.useState(false);
  const [schoolName, setSchoolName] = React.useState("");
  const [titleOfStudy, setTitleOfStudy] = React.useState("");
  const [dateOfStudy, setDateOfStudy] = React.useState("");

  function handleSubmit() {
    // Handle form submission logic here
    console.log("Form submitted with:", {
      schoolName,
      titleOfStudy,
      dateOfStudy,
    });

    setSchoolName(schoolName);
    setTitleOfStudy(titleOfStudy);
    setDateOfStudy(dateOfStudy);
    setOnEdit(false);
  }
  return (
    <div className="sections">
      <h2>Education</h2>
      <p>This section contains information about educational background.</p>
      {onEdit ? (
        <div>
          <input
            type="text"
            value={schoolName}
            onChange={(e) => setSchoolName(e.target.value)}
            placeholder="Enter your School Name"
          />
          <br />
          <input
            type="email"
            value={titleOfStudy}
            onChange={(e) => setTitleOfStudy(e.target.value)}
            placeholder="Enter your Title Of Study"
          />
          <br />
          <input
            type="date"
            value={dateOfStudy}
            onChange={(e) => setDateOfStudy(e.target.value)}
            placeholder="Enter your dateOfStudy"
          />
          <br />
          <button className="submitBtn" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      ) : (
        <div>
          <label htmlFor="schoolName">School Name:</label>
          <input value={schoolName} id="schoolName" readOnly />
          <br />
          <label htmlFor="studyTitle">Title Of Study:</label>
          <input value={titleOfStudy} id="studyTitle" readOnly />
          <br />
          <label htmlFor="studyDate">Date Of Study:</label>
          <input type="date" value={dateOfStudy} id="studyDate" readOnly />
          <br />
          <button className="editBtn" onClick={() => setOnEdit(true)}>
            Edit
          </button>
        </div>
      )}
    </div>
  );
};

export default Education;
