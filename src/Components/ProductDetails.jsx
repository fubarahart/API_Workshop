import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"



function ProductDetails(){
    const [product,setProduct]=useState({})
    const {id}=useParams()
    console.log(useParams())
    const [quantity,setQuantity]=useState(0)

    useEffect(()=>{
        const getproduct=async()=>{
            const response=await axios.get("https://fakestoreapi.com/products/"+id)
            console.log(response)
            setProduct(response.data)
        }
        getproduct()
    },[])

    console.log(product)
    const increment=()=>{
        setQuantity(quantity+1)
    }

    const decrement=()=>{
        if(quantity>0){
            setQuantity(quantity-1)
        }
    }


    return(
        <div style={{display:"flex", borderRaduis:"8px"}}>
             <img src={product.image} alt="" style={{height:"400px",width:"30%",}} />
             <div style={{width:"70%"}}>
                <h1>{product.title}</h1>
                <p>{product.description}</p>
                <p>{product.price} $</p>
                <button onClick={increment} style={{color:'white',background:"black",borderRadius:"8px", padding:"10px"}}>+</button>
                <span>{quantity}</span>
                <button onClick={decrement} style={{color:'white',background:"black",borderRadius:"8px", padding:"10px"}}>-</button>
                    <br />
                <button style={{color:'white',background:"black",borderRadius:"8px", padding:"10px",marginTop:"50px"}}>Add to Cart</button>
             </div>
        </div>
    )
}
export default ProductDetails