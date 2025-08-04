import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'

function Home({user}) {
    const [posts, setPosts] = useState()

    const onSubmit = async(e) => {
        e.preventDefault()
         console.log(e.target.postText.value)
        const data = {
            ...user,
            posts:[...user.posts,  {text: e.target.postText.value, id: user.posts.length + 1 }]
        }
        console.log("data", data)
        const res = await axios.put(`http://localhost:3000/users/${user.id}`, data)
        console.log("res", res)

    }

    useEffect(() => {
      const getPosts  = async() => {
          const res = await axios.get("http://localhost:3000/users/")
        const data  = res.data
        const userData = data.find(userRes => userRes.id === user.id)
        setPosts(userData.posts)
      }
      getPosts()
    }, [])



 
  return (
      <>
          <div className='input-form'>
              <form action="" onSubmit={onSubmit}>
                  <textarea name="postText" id="post-text"></textarea>
                  <button type="submit">Post</button>
            </form>
          </div>
          <section className='post-list'>
            {posts && posts.length > 0 ? (posts.map(post =>    <div className='post'>

                <p>{post.text}</p>
                
                  <ul className='post-icons'>
                      <li>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                          </svg>
                      </li>
                      <li>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 0 0-3.7-3.7 48.678 48.678 0 0 0-7.324 0 4.006 4.006 0 0 0-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 0 0 3.7 3.7 48.656 48.656 0 0 0 7.324 0 4.006 4.006 0 0 0 3.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3-3 3" />
                          </svg>
                      </li>
                      <li>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
                          </svg>
                      </li>
                  </ul>
              </div>  ) )
             
         
              
              : <p>No posts </p>}
             
            
          </section>
      </>
  )
}

export default Home