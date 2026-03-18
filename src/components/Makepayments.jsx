import axios from 'axios';
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom';
import Loader from './Loader';

const Makepayments = () => {

    // distracture the  details past from the get products component
    // helps to get / destructure the properties passed from the previsous component
    const {product} = useLocation().state  || {}

    // console.log("the product details are",product)

    // insert of the image url to display image
    const img_url = "https://kbenkamotho.alwaysdata.net/static/images/"

    // intialiase hooks to manage your application
    const[number, setNumber] = useState("");

     // declare the three additional hooks
      const[loading, setLoading] = useState("");
      const [success, setSuccess] = useState("");
      const[error, setError] = useState("");

    //   create a function that will handle the submit action
    const handlesubmit = async (e) =>{
        e.preventDefualt()

        // update the loading hook
        setLoading(true)

        try{
            // create a form data object
            const formdata = new FormData()

            // append the data from the form
            formdata.append("phone", number)
            formdata.append("amount", product.product_cost)

            const response = await axios.post("https://kbenkamotho.alwaysdata.net/api/mpesa_payement")

            // set loading back to false 
            setLoading(false)

            // update the hook with a message 
            setSuccess(response.data.message)
        }
        catch(error) {

            // if an error response to the error
            setLoading(false)

            // update the error with an error message
            setError(error.message)

        }
    }


  return (
    <div className='row justify-content-center'>
        {/* <button className='btn btn-ouline-primary'></button> */}
        <h1 className="text-success">make payment-lipa na MPESA</h1>

        <div className="col-md-1">
            <input type="button"
            className='btn btn-primary'
            value="<- Back" />
            
        </div>
        

        <div className="col-md-8 card shadow p-4">
            <img src={img_url + product.product_photo} alt="productname" />

            <div className="card-body">
                <h1 className='text-info'>{product.product_name}</h1>

                <p className="text-dark">{product.product_description}</p>

                <b className="text-warning">ksh {product.product_cost}</b> <br />

                <form onSubmit={handlesubmit}>

                    {loading && <Loader/>}

                    <h3 className='text-success'>{success}</h3>
                    <h4 className='text-danger'>{error}</h4>

                    <input type="number"
                    className='form-control'
                    placeholder='enter the phone number 254xxxxx'
                    required 
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}/> <br />

                    {/* {number} */}

                    <input type="submit"
                    value="make payment"
                    className='btn btn-success' />
                </form>
            </div>
        </div>

      
    </div>
  )
}

export default Makepayments;
