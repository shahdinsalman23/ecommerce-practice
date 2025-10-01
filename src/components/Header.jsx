import React, { useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { FaSearch, FaShoppingBag, FaUser } from 'react-icons/fa'
import { FiMenu, FiX } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Header = () => {

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { cartCount } = useCart();

    return (
        <>
            <header className='header-main'>
                <Container>
                    <Row>
                        <Col lg={3} md={4} sm={4} xs={4}>
                            <div className="header-logo">
                                <h2>ShopMate</h2>
                            </div>
                        </Col>
                        <Col lg={6} className="d-lg-block d-sm-none d-none">
                            <nav className="header-links">
                                <ul>
                                    <li><Link to="/">Home</Link></li>
                                    <li><Link to="/about">About</Link></li>
                                    <li><Link to="/products">Products</Link></li>
                                    <li><Link to="/contact">Contact</Link></li>
                                </ul>
                            </nav>
                        </Col>
                        <Col lg={3} md={8} sm={8} xs={8}>
                            <div className="header-end">
                                <ul>
                                    <li><FaSearch /></li>
                                    <li className="cart-icon"><FaShoppingBag />{cartCount > 0 && <span className="cart-count">{cartCount}</span>}</li>
                                    <li><FaUser /></li>
                                    <li className="d-lg-none"><button className="hamburger-btn" onClick={() => setMobileMenuOpen(true)}><FiMenu size={24} /></button></li>
                                </ul>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </header>


            {/* Mobile Sidebar Menu */}
            <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
                <div className="mobile-menu-header">
                    <div className="header-logo">
                        <h2>ShopMate</h2>
                    </div>
                    <button onClick={() => setMobileMenuOpen(false)}>
                        <FiX size={24} />
                    </button>
                </div>
                <ul>
                    <li><Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link></li>
                    <li><Link to="/about" onClick={() => setMobileMenuOpen(false)}>About</Link></li>
                    <li><Link to="/products" onClick={() => setMobileMenuOpen(false)}>Products</Link></li>
                    <li><Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link></li>
                </ul>
            </div>
        </>
    )
}

export default Header
