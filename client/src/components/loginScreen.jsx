import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginScreen(){
     const [form, setForm] = useState({
    email: "",
    password: "",
  });
    const navigate=useNavigate();
    const navigationTo=()=>{
        navigate('/signUp')
    }
      function handleInput(e){
    let value=e.target.value;
    let fieldName=e.target.name;
    setForm(prev=>({
      ...prev,
      [fieldName]:value
    }))
  }
     const Register=async()=>{
      try{
        const response=await fetch('http://localhost:3002/login',{
          method:'POST',
          headers:{
            "Content-Type":"application/json",
          },
          body:JSON.stringify(form)
        });
       console.log("Email:",form.email)
       console.log("Password:",form.password)
       console.log(response)
       if (response.ok) {
        navigate('/home'); 
      } else {
      
        alert("wrong credentials"); 
      }
      }catch(error){
      console.error("Login failed:", error);
      alert("Login failed. Please try again.");
      }
     }

    return(
            <>
            <h2 style={{color:'black'}}>Log In</h2>
            <input onChange={handleInput} name="email" placeholder="email" type="email" style={{width:250,height:30}}></input>
            <br></br>
            <input onChange={handleInput} name="password" placeholder="password" type="password" style={{width:250,height:30,marginTop:20}}></input>
            <br></br>
            <button style={{marginTop:20}} onClick={Register
            }>Submit</button>
            <br></br>
            <button onClick={navigationTo} style={{marginTop:20}}>Sign Up</button>
            </>
    )
}
export default LoginScreen;