import { FaArrowAltCircleLeft, FaArrowAltCircleRight } from "react-icons/fa"
import type { ProductSet } from "../Data/Product"
import type React from "react"
import {Link} from 'react-router-dom'
interface cartset {
  adds: ProductSet[]
  setAdds:React.Dispatch<React.SetStateAction<ProductSet[]>>
}

function Cart({ adds, setAdds}: cartset) {
  const Del = (id:number)=>{
    const delet=adds.filter((items)=>items.id!==id)
    setAdds(delet)
  }

  const SetIncrease = (id:number) =>{
    setAdds((prev)=>prev.map((item)=>item.id===id ?{...item, quantity:item.quantity + 1}:item))
  }

  const Setdecrease = (id:number)=>{
    setAdds((prev)=>prev.map((item)=>item.id===id ? {...item, quantity:item.quantity > 1 ?item.quantity - 1:item.quantity}:item || 0))
  }
  const subTotal=adds.reduce((acc,item)=>acc + item.price *item.quantity,0 )

    
  return (
    <div className="grid lg:grid-cols-3 gap-6 p-6">
      {/* Left Section - Cart Items */}
      <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-6">
        {adds.length !== 0 ? (
          adds.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg overflow-hidden transition-shadow duration-300"
            >
              {/* Product Image */}
              <div className="bg-gray-100 flex items-center justify-center h-44">
                <img
                  src={item.image}
                  alt={item.title}
                  className="object-contain h-full w-full p-4"
                />
              </div>

              {/* Product Content */}
              <div className="p-4 space-y-2">
                <h2 className="font-semibold text-lg text-gray-800 truncate">
                  {item.title}
                </h2>
                <p className="text-sm text-gray-500 line-clamp-1">
                  {item.description}
                </p>

                {/* Price & Category */}
                <div className="flex justify-between items-center">
                  <span className="text-blue-600 font-bold text-lg">
                    ${item.price * item.quantity}
                  </span>
                  <span className="text-xs text-gray-600 bg-gray-200 px-2 py-1 rounded-md">
                    {item.category}
                  </span>
                </div>

                {/* Rating & Delete */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-yellow-500">⭐ {item.rating.rate}</span>
                    <span className="text-gray-500">({item.rating.count})</span>
                  </div>
                  <button onClick={()=> Del(item.id)} className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded-lg transition">
                    Delete
                  </button>
                </div>

                {/* Quantity Controls */}
                <div className="flex justify-center items-center gap-6 pt-2">
                  <FaArrowAltCircleLeft onClick={() => Setdecrease(item.id)} className="text-gray-600 text-2xl cursor-pointer hover:text-blue-500 transition" />
                  <span className="text-lg font-semibold">{item.quantity}</span>
                  <FaArrowAltCircleRight onClick={() => SetIncrease(item.id)} className="text-gray-600 text-2xl cursor-pointer hover:text-blue-500 transition" />
                </div>
              </div>
            </div>
          ))
        ) : (
          <h1 className="text-center text-gray-400 text-3xl col-span-full py-20">
            No cart yet 🛒
          </h1>
        )}
      </div>

      {/* Right Section - Summary */}
      <div className="bg-white h-[400px] rounded-2xl shadow-md p-6 flex flex-col justify-between">
        <h1 className="text-xl font-bold text-gray-800 border-b pb-3 mb-6">
          Order Summary
        </h1>
         
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-600">Subtotal</span>
          <span className="text-gray-800 font-medium">${subTotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-600">Discount</span>
          <span className="text-green-600 font-medium">- $10.00</span>
        </div>

        <div className="flex justify-between items-center text-lg font-bold border-t pt-4">
          <span>Total</span>
          <span className="text-blue-600">${(subTotal -10).toFixed(2)}</span>
        </div>
        <Link to="/Payment">
        <button className="mt-6 bg-blue-500 w-full hover:bg-blue-600 text-white font-medium py-3 rounded-xl transition">
          Proceed to Checkout
        </button>
        </Link>
      </div>
    </div>
  )
}

export default Cart
