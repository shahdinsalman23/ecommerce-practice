import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Products = () => {

  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Products fetch
  const fetchProducts = async (category) => {
    try {
      let url = "https://fakestoreapi.com/products"
      if (category && category !== "all") {
        url = `https://fakestoreapi.com/products/category/${category}`
      }
      const res = await axios.get(url)
      setProducts(res.data)
    } catch (error) {
      console.error("Error fetching products:", error)
    }
  }

  // Categories fetch
  const fetchCategories = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products/categories")
      setCategories(res.data)
    } catch (error) {
      console.error("Error fetching categories:", error)
    }
  }

  useEffect(() => {
    fetchProducts("all")
    fetchCategories()
  }, [])

  return (
    <section className='web-products'>
      <Container>
        <Row>
          <Col lg={4}>
            <aside style={{ minWidth: "200px" }}>
              <h3>Categories</h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li>
                  <button onClick={() => { setSelectedCategory("all"); fetchProducts("all") }}>
                    All
                  </button>
                </li>
                {categories.map((cat) => (
                  <li key={cat}>
                    <button onClick={() => { setSelectedCategory(cat); fetchProducts(cat) }}>
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </aside>
          </Col>
          <Col lg={8}>
            <Row>
              {products.map((product) => (
                <Col lg={4}>
                  <div key={product.id} style={{ border: "1px solid #ddd", padding: "10px", borderRadius: "8px" }}>
                    <img src={product.image} alt={product.title} style={{ width: "100px", height: "100px", objectFit: "contain" }} />
                    <h4 style={{ fontSize: "14px" }}>{product.title}</h4>
                    <p>${product.price}</p>
                    <Link to={`/product/${product.id}`}>
                      <button style={{ marginTop: "10px" }}>View Details</button>
                    </Link>
                  </div>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Products