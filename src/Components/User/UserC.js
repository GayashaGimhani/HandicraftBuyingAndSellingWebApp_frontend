import React from 'react';
import { Link } from "react-router-dom";
import axios from "axios";

function UserC({ userc, onDelete }) {
  const { _id, name, gmail, phoneNumber } = userc;

  const deleteHandler = async () => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`http://localhost:5001/userc/${_id}`);
        alert("User deleted successfully!");
        onDelete(_id); // Notify parent to remove this user from the list
      } catch (err) {
        console.error(err);
        alert("Failed to delete user.");
      }
    }
  };

  return (
    <tr>
      <td>{_id}</td>
      <td>{name}</td>
      <td>{gmail}</td>
      <td>{phoneNumber}</td>
      <td>
        <Link to={`/usercdetails/${_id}`} style={{ marginRight: "5px" }}>Update</Link>
        <button 
          onClick={deleteHandler} 
          style={{ backgroundColor: "red", color: "white" }}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default UserC;
