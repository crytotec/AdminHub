import { useEffect, useState } from 'react';
import type { ProductSet } from '../Data/Product';

interface ProductProps{
    adds:ProductSet[];
    setAdds:React.Dispatch<React.SetStateAction<ProductSet[]>>
}

function Product ({adds, setAdds}:ProductProps) {
    const [prod, setProd]=useState<ProductSet[]>([])
    
   useEffect(()=>{
    const appset=async () => {
        const app=await fetch('https://fakestoreapi.com/products');
        const res=await app.json();
         setProd(res)
    };
    appset()
   },[])

const addSet = (add:ProductSet)=>{
 const exist=adds.find((items)=>items.id===add.id);

 if (exist) {
    setAdds((prev)=> prev.map((item)=>item.id===add.id ?{...item, quantity:(item.quantity || 1 )+ 1}:item))
    alert('item is added to your cart')
 }else{
    setAdds((prev)=>[...prev, {...add, quantity:1}])
 }
}
   
    return(
        <div className="w-full grid grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
  {prod.map((item) => (
    <div
      key={item.id}
      className="bg-[#3f3d3d]  shadow-md rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      {/* Product Image */}
      <div className="bg-gray-400 flex items-center justify-center h-56">
        <img
          src={item.image}
          alt={item.title}
          className="object-contain h-full w-full p-4"
        />
      </div>

      {/* Product Content */}
      <div className="p-4 space-y-2">
        <h2 className="font-semibold text-lg text-gray-800 line-clamp-1">
          {item.title}
        </h2>
        <p className="text-gray-500 line-clamp-2">{item.description}</p>

        <div className="flex justify-between items-center mt-2">
          <span className="text-blue-600 font-bold text-lg">
            ${item.price}
          </span>
          <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded-md">
            {item.category}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-yellow-500">⭐ {item.rating.rate}</span>
          <span className="text-gray-500 text-sm">({item.rating.count})</span>
        </div>

        {/* Button */}
        <button onClick={()=>addSet(item)} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors">
          Add to Cart
        </button>
      </div>
    </div>
  ))}
</div>

    )
}
export default Product