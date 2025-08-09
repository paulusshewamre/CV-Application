import React from "react";

const General = () => {
  const [onEdit, setOnEdit] = React.useState(false);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");

  function handleSubmit() {
    // Handle form submission logic here
    console.log("Form submitted with:", { name, email, phone });
    // You can also reset the form fields if needed
    setName(name);
    setEmail(email);
    setPhone(phone);
    setOnEdit(false);
  }
  return (
    <div className="sections">
      <h2>General Information</h2>
      <p>This section contains general information about the CV.</p>
      {onEdit ? (
        <div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
          <br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
          <br />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
          />
          <br />
          <button className="submitBtn" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      ) : (
        <div>
          <label htmlFor="name">Name: </label>
          <input value={name} id="name" readOnly />
          <br />
          <label htmlFor="email">Email: </label>
          <input value={email} id="email" readOnly />
          <br />
          <label htmlFor="phone">Phone:</label>
          <input value={phone} id="phone" readOnly />
          <br />
          <button className="editBtn" onClick={() => setOnEdit(true)}>
            Edit
          </button>
        </div>
      )}
    </div>
  );
};

export default General;
