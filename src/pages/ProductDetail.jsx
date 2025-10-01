import React, { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"
import { Button, Col, Container, Row } from "react-bootstrap"
import { useCart } from "../context/CartContext"

const ProductDetail = () => {
    const { id } = useParams()
    const [product, setProduct] = useState(null)
    const [quantity, setQuantity] = useState(1)
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`https://fakestoreapi.com/products/${id}`)
                setProduct(res.data)
            } catch (error) {
                console.error("Error fetching product detail:", error)
            }
        }
        fetchProduct()
    }, [id])

    if (!product) return <p>Loading...</p>


    const handleIncrease = () => {
        setQuantity((prev) => prev + 1)
    }

    const handleDecrease = () => {
        setQuantity((prev) => (prev > 1 ? prev - 1 : 1))
    }

    const handleAddToCart = () => {
        addToCart(quantity);
        console.log(`Added ${quantity} of "${product.title}" to cart`)
    }


    return (
        <Container style={{ marginTop: "20px" }}>
            <Row>
                <Col lg={6}>
                    <img src={product.image} alt={product.title} style={{ width: "200px", objectFit: "contain" }} />
                </Col>
                <Col lg={6}>
                    <h2>{product.title}</h2>
                    <p><strong>Price:</strong> ${product.price}</p>
                    <p><strong>Category:</strong> {product.category}</p>
                    <p>{product.description}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", margin: "15px 0" }}>
                        <Button variant="outline-secondary" onClick={handleDecrease}>-</Button>
                        <span style={{ fontSize: "18px", fontWeight: "bold" }}>{quantity}</span>
                        <Button variant="outline-secondary" onClick={handleIncrease}>+</Button>
                    </div>
                    <Button variant="primary" onClick={handleAddToCart}>
                        Add to Cart
                    </Button>
                </Col>
            </Row>
        </Container>
    )
}

export default ProductDetail
