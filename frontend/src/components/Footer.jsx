import React from 'react';
import { Link, NavLink } from "react-router-dom"
import './Footer.css'

export default function Header() {
    return (
        <div className="main-footer">
            <div className="container">
               <NavLink className='text' to="/TermsOfService" target="_blank" rel="noopener noreferrer">Terms Of Service</NavLink>
               <span className="dot">•</span>
               <NavLink className='text' to="/PrivacyPolicy" target="_blank" rel="noopener noreferrer">Privacy Policy</NavLink>
               <span className="dot">•</span>
               <NavLink className='text' to="/About" target="_blank" rel="noopener noreferrer">About</NavLink>
               <span className="dot">•</span>
               <NavLink className='text' to="/Help" target="_blank" rel="noopener noreferrer">Help</NavLink>
            </div>
        </div>
    )
}