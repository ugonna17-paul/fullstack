import React from 'react'
import logo from '../assets/VIEWPRICE.png'
import cart from '../assets/cart.png'

const Navbar = () => {
    return (
        <nav>
            <img src={logo} alt="" />
            <ul>
                <li>Home</li>
                <li>Categories</li>
                <li>Saved</li>
                <li>Account</li>
            </ul>
            <div className='nav-btns'>
                <img src={cart} alt="" />
                <button className='nav-btn'>Sign Up</button>
            </div>
        </nav>
    )
}

export default Navbar