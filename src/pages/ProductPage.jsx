import React from 'react'
import Products from '../components/Products'
import { Col, Container, Row } from 'react-bootstrap'

const ProductPage = () => {
    return (
        <section className='product-pg'>
            <Container>
                <Row>
                    <Col lg={12}>
                        <div className="product-pg-content">
                            <Products />
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}

export default ProductPage