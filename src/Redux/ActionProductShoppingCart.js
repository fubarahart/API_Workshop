export const DeleteProduct = "DeleteProduct";
export const ADDPRODUCT = "ADDPRODUCT";

export const removeproduct = (id) => {
    return {type:DeleteProduct, payload:id}
}

export const addnew=(data) => {
    return {type:ADDPRODUCT, payload: data}
}