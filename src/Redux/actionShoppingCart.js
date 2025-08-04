export const ADDTOCART="ADDTOCART"
export const RemoveProduct = "RemoveProduct";
export const RemoveALL = "RemoveALL";


export const addtocart=(product, quantity)=>{
    return {type:ADDTOCART, payload:{product, quantity}}
}

export const removefromcart=(id)=>{
    return {type:RemoveProduct, payload:id}}

export const clearAll=()=>{
    return {type:RemoveALL}}
