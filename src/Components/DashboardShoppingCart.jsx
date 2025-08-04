import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeproduct } from '../Redux/ActionProductShoppingCart';
import AddProduct from './AddProductShoppingCart';

const Dashboard = () => {
    const productArray = useSelector(state => state.ProductList.products)
    const dispatch = useDispatch();


  return (
    <div>
        <div style={{textAlign: "center", marginBottom: "20px"}}>
            <AddProduct/>
        </div>
        <table className='table-products'>
            <tr id = 'table-heading'>
                <th>id</th>
                <th>Title</th>
                <th>Price</th>
                <th>Edit/Delete</th>
            </tr>
            {productArray.map((product) => (
                <tr id = "product-item">
                    <td>{product.id}</td>
                    <td>{product.title}</td>
                    <td>$ {product.price}</td>
                    <td>
                        <button>update</button>
                        <button onClick={() => dispatch(removeproduct(product.id))}>delete</button>
                    </td>
                </tr>
            ))}
            
        </table>
    </div>
  )
}

export default Dashboard