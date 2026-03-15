import React from 'react'

const Signin = () => {
  return (
    <div className='row justify-content-center mt-4'>
    
    <div className="card col-md-6 shadow p-4">
      <h1 className='text-warning'>sign in</h1>
      
      <form>
        <input type="email"  placeholder='enter email'
        className='form-control'
        required/> <br />

        <input type="password" 
        placeholder='enter password'
        className='form-control'
        required/> <br />
  
        <input type="submit"
        value="sign in"
        className='btn btn-primary' />
      </form>
    </div>

    </div>
  )
}

export default Signin;
