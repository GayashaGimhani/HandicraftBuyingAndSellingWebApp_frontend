import React from 'react';
import {Link} from "react-router-dom";
import axios from "axios";
import {useNavigate} from "react-router-dom";



function User({ user = {} }) {
       const{_id,name,gmail,phoneNumber,password,conPassword}= user;


       const history = useNavigate();

       const deleteHandler = async()=>{
        await axios.delete(`http://localhost:5001/users/${_id}`)
        .then(res=>res.data)
        window.location.reload()
        .then(() =>history("/userdetails"));
       }
  return (
    <div>
          
      <br></br>
      <h1>ID:{_id}</h1>
      <h1>Name:{name}</h1>
      <h1>Gmail:{gmail}</h1>
      <h1>Phone Number:{phoneNumber}</h1>
      
      <Link  to={`/userdetails/${_id}`}>Update</Link>
      
      <button onClick={deleteHandler}>Delete</button>
    </div>
  );
}

export default User;
