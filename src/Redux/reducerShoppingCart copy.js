

const initialState = {
    cart: [
        {
            id: "1",
            title: "Samsung Galaxy S25",
            poster: "https://static.posters.cz/image/https://www.jbhifi.co.nz/cdn/shop/files/451194-Product-0-I-638731147803329640_1024x1024.jpg/197743.jpg",
            rate: 4,
            Prices: 1200, 
            description: "The Phone of the Future, With a 45mp Night and Day Camera",             
        },
         {
            id: "2",
            title: "Iphone16 Pro",
            poster: "https://static.posters.cz/image/https://www.jbhifi.co.nz/cdn/shop/files/451194-Product-0-I-638731147803329640_1024x1024.jpg/197743.jpg",
            rate: 4,
            Prices: 900,
            description: "The Phone of the Future, With a 45mp Night and Day Camera",
        },
         {
            id: "3",
            title: "Nokia Fold 2",
            poster: "https://static.posters.cz/image/https://www.jbhifi.co.nz/cdn/shop/files/451194-Product-0-I-638731147803329640_1024x1024.jpg/197743.jpg",
            rate: 4,
            Prices: 700,
            description: "The Phone of the Future, With a 45mp Night and Day Camera",
        },
         {
            id: "4",
            title: "Samsung Galaxy Fold 7",
            poster: "https://static.posters.cz/image/https://www.jbhifi.co.nz/cdn/shop/files/451194-Product-0-I-638731147803329640_1024x1024.jpg/197743.jpg",
            rate: 4,
            Prices: 1800,
            description: "The Phone of the Future, With a 45mp Night and Day Camera",
        }

     ],
}

export function reducerShoppingCart (state = initialState, { type, payload }) {
  switch (type) {

  case first:
    return { ...state, ...payload }

  default:
    return state
  }
}
