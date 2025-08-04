export const Addmovie = "Addmovie";
export const DeleteMovie = "DeleteMovie";
export const updateMovie = "updateMovie";



export const add=(newmovie) => {
    return {type:Addmovie,payload:newmovie}
}

export const remove = (id) => {
    return {type: DeleteMovie, payload: id}
}

export const edit = (id, data) => {
    return {type: updateMovie, payload: {id, data}}
}   