const API_URL = "https://fakestoreapi.com/products"
import axios from 'axios'
import {useEffect, useState} from 'react'
import ProductCard from './ProductCard'

function ProductList() {
const [products,setProducts] =useState([])

    useEffect(() => {
        async function getproducts(){
            const response = await axios.get(API_URL)

            
            setProducts(response.data)

        } 
        getproducts()
        
                         
    }, [])

    console.log(products)

    return (
        <div style= {{display: 'flex', flexWrap: 'wrap', gap: '20px', padding: '20px'}}>
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}

        </div>
    )
}

export default ProductList;