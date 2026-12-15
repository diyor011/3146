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






const filterComments = data.filter(item => item.body)


   return (
    <div>
      <div className='flex flex-wrap justify-center gap-4'>
      {filterComments.map(item => (
        <div key={item.id} className="card bg-base-100 w-96 shadow-sm">
  
  <div className="card-body text-gray-500">
    <h2 className="card-title">ID:  {item.id}</h2>
    <h2 className="card-title">Username:  {item.user.username}</h2>
    <h2 className="card-title">Fullname:  {item.user.fullName}</h2>
    <h2 className="card-title">Comments:  {item.body}</h2>
    <h2 className="card-title">Likes:     {item.likes}</h2>
    <h2 className="card-title">PostID:    {item.postId}</h2>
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
