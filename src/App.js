import './App.css';
import { BrowserRouter as Router, Routes, Route,Link } from 'react-router-dom';
import Getproducts from './components/Getproducts';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproducts from './components/Addproducts';
import Notfound from './components/Notfound';
import 'bootstrap/dist/css/bootstrap.min.css';
import Makepayments from './components/Makepayments';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1 className='text-warning'>Welcome to sokogarden</h1>
        </header>

        <nav>
          <Link to="/" className='btn btn-primary btn-sm m-1'> Home</Link>
          <Link to="/Addproducts" className='btn btn-primary btn-sm m-1'>Add products</Link>
          <Link to="/signin" className='btn btn-primary btn-sm m-1'> sign in</Link>
          <Link to="/signup" className='btn btn-primary btn-sm m-1'>sign up</Link>
        </nav>

        {/* below are our different routes binding the rendered components */}
        <Routes>
          <Route path='/' element = {<Getproducts/>}/>
          <Route path='/signup' element = {<Signup/>}/>
          <Route path='/signin' element = {<Signin/>}/>
          <Route path='/addproducts' element = {<Addproducts/>}/>
          <Route path='/makepayments' element = {<Makepayments/>} />
          <Route path='*' element = {<Notfound/>}/>
        </Routes>
      </div>
    </Router>

  );
}

export default App;
