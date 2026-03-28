import './App.css';
import { BrowserRouter as Router, Routes, Route,Link } from 'react-router-dom';
import Getproducts from './components/Getproducts';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproducts from './components/Addproducts';
import Notfound from './components/Notfound';
import 'bootstrap/dist/css/bootstrap.min.css';
import Makepayments from './components/Makepayments';
import Test from './components/Test';


function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1 className='text-warning'>Welcome to sokogarden</h1>
        </header>


        {/* ── Navigation bar ── */}
        {/* nav-spacer div pushes the auth buttons (Sign In / Sign Up) to the right */}
        <nav className='navlink'>

          {/* main navigation links on the left */}
          <Link to="/"            className='btn btn-sm m-1'>🏠 Home</Link>
          <Link to="/addproducts" className='btn btn-sm m-1'>＋ Add Products</Link>

          {/* spacer pushes sign in and sign up to the far right */}
          <div className="nav-spacer"></div>

          {/* auth links styled differently — filled orange pill for sign in, outlined for sign up */}
          <Link to="/signin" className='btn btn-sm btn-signin'>Sign In</Link>
          <Link to="/signup" className='btn btn-sm btn-signup'>Sign Up</Link>

        </nav>

        {/* below are our different routes binding the rendered components */}
        <Routes>
          <Route path='/' element = {<Getproducts/>}/>
          <Route path='/signup' element = {<Signup/>}/>
          <Route path='/signin' element = {<Signin/>}/>
          <Route path='/addproducts' element = {<Addproducts/>}/>
          <Route path='/makepayments' element = {<Makepayments/>} />
          <Route path='*' element = {<Notfound/>}/>
          <Route path='/test' element = {<Test/>}/>

        </Routes>
      </div>
    </Router>

  );
}

export default App;
