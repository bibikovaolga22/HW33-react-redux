import React, { useState } from "react";
import { connect } from "react-redux";
import { setUserInfo } from "../../redux/action/userAction";

const UserForm = ({ setUserInfo }) => {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !status) {
      alert("Please fill out the fields");
      return;
    }

    setUserInfo({ name, status });
    setName("");
    setStatus("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Change the user</h2>
      <input
        type="text"
        placeholder="Enter the name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <br />
      <input
        type="text"
        placeholder="Enter the status"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      />
      <br />
      <br />
      <button type="submit">Update</button>
    </form>
  );
};

export default connect(null, { setUserInfo })(UserForm);
