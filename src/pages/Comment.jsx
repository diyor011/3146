import React, { useEffect, useState } from 'react'













const Comment = () => {


const [data , setData] = useState([])
 const [input, setInput] =useState('')



const getComments = async () => {
const res = await fetch("https://dummyjson.com/comments")
const req = await res.json()
setData(req.comments)
}




useEffect(() => {
  getComments()
}, [])






const filterComments = data.filter(item => item.title)


   return (
    <div>
      <div className='flex flex-wrap justify-center gap-4'>
      {filterComments.map(item => (
        <div key={item.id} className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src=""
      alt="" />
  </figure>
  <div className="card-body">
            <h2 className="card-title">{item.id}</h2>
    <h2 className="card-title">{item.id.username}</h2>
    <h2 className="card-title">{item.id.fullName}</h2>
    <h2 className="card-title">{item.body}</h2>
    <h2 className="card-title">{item.likes}</h2>
    <h2 className="card-title">{item.postId}</h2>
    <div className="card-actions justify-end">
    </div>
  </div>
</div>
      ))
      
      }
    </div>
    </div>
  )
}


export default Comment
