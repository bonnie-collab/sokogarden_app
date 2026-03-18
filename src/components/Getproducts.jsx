import React, { useEffect, useState } from 'react'
import Loader from './Loader';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Getproducts = () => {

  const[products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const[error, setError] = useState();

  // declare the navigate hook
  const navigate = useNavigate()

  // insert of the image url to display image
  const img_url = "https://kbenkamotho.alwaysdata.net/static/images/"
  

  // create a function to help fetch the products from you API
  const fetchProducts = async() =>{

    try{

      // interact with your endpoint for fetching the request
      const response = await axios.get("https://kbenkamotho.alwaysdata.net/api/get_products")

      // set update the product hook wit the response given from the API
      setProducts(response.data)

      // set the loading hook back to default
      setLoading(false)

    }
    catch(error){

      // set the loading back to default
      setLoading(false)

      // update for the error hook with a message
      setError(error.message)
      
    }
  }

  // use the useeffect this hook  enables that use automatically re-renders features incase of any changes
  useEffect(( ) => {
    fetchProducts()
  },[])

  // console.log(products)


  return (
    <div className='row'>

      {loading && <Loader/>}
      <h4 className='text-danger'>{error}</h4>

      <h4 className='text-primary'>Available products</h4>

      {/* map the products fetched from the api to the user interface */}

      {products.map((product) => (
      <div className="col-md-3 justisfy-content-center mb-3">
        <div className="card shadow">
          <img src={img_url + product.product_photo}
           alt="product name"
           className='product_image mt-3'/>

          <div className="card-body">
            <h5 className='text-primary'> {product.product_name}</h5>

            <p className="text-dark"> {product.product_description.slice(0,100)}</p>

            <h4 className="text-danger">Ksh {product.product_cost}</h4>

            <button className="btn btn-outline-info" onClick={() => navigate("/makepayments", {state : {product}})}>purchase Now</button>
          </div>
        </div>
      </div>
      )  )}



    </div>
  )
}

export default Getproducts;
