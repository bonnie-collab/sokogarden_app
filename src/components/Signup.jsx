import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  // intialise the hooks
  const[username,setUsername] = useState("");
  const[email, setEmail] = useState("");
  const[phone, setPhone] = useState("");
  const[password, setPassword] = useState("");

  // define the three state of an application will move on
  const[loading, setLoading] = useState("");
  const[succes, setSuccess] = useState("");
  const[error, setError] = useState("");

  // cons for navigation to another component
  const navigate = useNavigate();

  //  below is a function to handle a submit action
  const handleSubmit = async (e) =>{
    // prevent site from re-loading
    e.preventDefault()

    // update loading hook with msg which will display to the user who are trying to register
    setLoading("registration in progress")

    try{
     //create a form data will enable you to capture the four details entered
      const formdata = new FormData();

      // insert the 4 details interms of key pair values
      formdata.append("username", username);
      formdata.append("email", email);
      formdata.append("phone", phone);
      formdata.append("password", password);

      // using axios we can use  method post
      const response = await axios.post("https://btigar.alwaysdata.net/api/signup",formdata)

      // setback the loading to default
      setLoading("");

      //incase everything goes well update hook with the message
      setSuccess(response.data.message)
      navigate("/signin")

      // clear hooks
      setUsername("");
      setEmail("");
      setPassword("");
      setPhone("");
    }
    catch(error){
      // set the loading back to default
      setLoading("")

      // update the error hook with the message given back from the response
      setError(error.message)
    }


  }


  return (
    <div className='row justify-content-center mt-4'>
     
     <div className="card col-md-6 shadow p-4">

      <form action="" onSubmit={handleSubmit}>
        <h1 className='text-primary'>Sign Up</h1>

        <h5 className='text-warning'>{loading}</h5>
        <h3 className='text-success'>{succes}</h3>
        <h4 className='text-danger'>{error}</h4>



        <input type="text" placeholder='Enter username'  className='form-control' 
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required/> <br />

        {/* {username} */}

        <input type="text" placeholder=' Enter your email' className='form-control'
        value={email}
        onChange={(e) => setEmail(e.target.value)} 
        required/> <br />

        {/* {email} */}

        <input type="text" placeholder='Enter your phonenumber' className='form-control'
        value={phone}
        onChange={(e) => setPhone(e.target.value)}/> <br />

        <input type="text" placeholder='Enter your Password' className='form-control'
        value={password}
        onChange={(e) => setPassword(e.target.value)} 
        required /> <br />
        {/* {password} */}

        <input type="submit" value="signup" className='btn btn-primary' /> <br /> <br />

        Already have an account? <Link to = {'/signin'}>sign in</Link>
      </form>
     </div>

    </div>
  )
}

export default Signup;
