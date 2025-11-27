import { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom'
import reactLogo from '../assets/react.svg'
import { useTheme } from '../context/ThemeContext';


function Navbar() {

    const { theme, toggleTheme } = useTheme();
    const [menuOpen, setMenuOpen] = useState<boolean>(false);
    const navbarRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        function handleClickOutside(e: MouseEvent | TouchEvent) {
            if (navbarRef.current && !navbarRef.current.contains(e.target as Node)) {
                setMenuOpen(false)
            }
        }
        if (menuOpen) {

            document.addEventListener('mousedown', handleClickOutside)
            document.addEventListener('touchstart', handleClickOutside)
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
            document.removeEventListener('touchstart', handleClickOutside)
        }
    }, [menuOpen])

    const toggleMenu = () => setMenuOpen(!menuOpen)
    return (
        <nav className="navbar" ref={navbarRef}>
            <div className="navbar-logo">
                <NavLink to="/">
                    <img src={reactLogo} className="nav-logo react" alt="logo" />
                </NavLink>
            </div>

            <button onClick={toggleMenu} className='hamburger'>
                ☰
            </button>

            <div className={`hamburger-nav-links ${menuOpen ? "show" : ""}`}>
                <NavLink onClick={toggleMenu} to="/">Home</NavLink>
                <NavLink onClick={toggleMenu} to="/shop">Shop</NavLink>
                <button onClick={toggleTheme} className='hamburger-theme-toggle'
                >
                        {theme === 'dark' ? '🌙' : '☀️'}
                </button>
            </div>

            <div className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/shop">Shop</NavLink>
            </div>

            <div className="navbar-options">
                <NavLink to="/cart" className="cart-link">
                    <span>🛒</span>
                    <span className="cart-count">0</span>
                </NavLink>
                <button onClick={toggleTheme} className="theme-toggle"
                title={`Current theme: ${theme === 'dark' ? 'Light' : 'Dark'}`}>
                    {theme === 'dark' ? '☀️' : '🌙'}
                </button>
            </div>
        </nav>
    )
}

export default Navbar;