import React, { useEffect, useState } from 'react'













const Card = () => {


const [data , setData] = useState([])
 const [input, setInput] =useState('')



const getProducts = async () => {
const res = await fetch("https://dummyjson.com/products")
const req = await res.json()
setData(req.products)
}




useEffect(() => {
  getProducts()
}, [])






const filterMaqsulot = data.filter(item => item.title.toLowerCase().includes(input.toLowerCase()))


   return (
    <div>
      <div className='flex flex-wrap justify-center gap-4'>
      {filterMaqsulot.map(item => (
        <div key={item.id} className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src={item.thumbnail}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{item.title}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
      ))
      
      }
    </div>
    </div>
  )
}


export default Card
