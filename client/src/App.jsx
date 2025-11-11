import { useState } from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import './App.css';
import LoginScreen from './components/loginScreen';
import SignUpScreen from './components/signUpScreen';
import HomeScreen from './components/HomeScreen';
import Product from './components/product/Productpage';
import CartPage from './components/product/addToCart';
//import ProtectedScreen from './components/secure_backend';

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <Routes>
        <Route path='/' element={<LoginScreen/>}></Route>
        <Route path='/signUp' element={<SignUpScreen/>}></Route>
        <Route path='/home' element={<HomeScreen/>}></Route>
        <Route path='/productPage' element={<Product/>}></Route>
        <Route path='/cart' element={<CartPage/>}></Route>
      </Routes>
    </Router>
  )
}

export default App
