import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";

function SignUpScreen(){
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const navigate=useNavigate();
  function handleInput(e){
    let value=e.target.value;
    let fieldName=e.target.name;
    setForm(prev=>({
      ...prev,
      [fieldName]:value
    }))
  }

      function Register(){
        fetch('http://localhost:3002/signUp',{
          method:'POST',
          headers:{
            "Content-Type":"application/json",
          },
          body:JSON.stringify(form)
        });

       console.log("Email:",form.email)
       console.log("Password:",form.password);
       navigate('/')
      }

    return(
            <>
            <h2>Sign Up</h2>
            <input onChange={handleInput} name="email" placeholder="email" type="email" style={{width:250,height:30}}></input>
            <br></br>
            <input onChange={handleInput} name="password" placeholder="password" type="password" style={{width:250,height:30,marginTop:20}}></input>
            <br></br>
            <button style={{marginTop:20}} onClick={Register
            }>Submit</button>
            </>
    )
}
export default SignUpScreen;