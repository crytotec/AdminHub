import profile from '../assets/Icons/profile.jpeg'
import dashboard from '../assets/Icons/Dashboard.jpeg'
import statistics from '../assets/Icons/stastics.jpeg'
import transfer from '../assets/Icons/transfer.jpeg'
import payment from '../assets/Icons/payment.jpeg'
import product from '../assets/Icons/product.jpeg'
import customer from '../assets/Icons/customer.jpeg'
import { Link } from 'react-router-dom'
import type { ProductSet } from '../Data/Product'
import { FaCarAlt } from 'react-icons/fa'

export interface Sidebar{
  adds:ProductSet[]
}
function  Sidebar({adds}:Sidebar) {
   
    return(
        <div className="fixed left-0 top-0 h-screen w-[250px]  overflow-y-auto ">
            <div className='flex w-[90%] p-6 rounded-lg flex-col justify-center md:h-full bg-[#3f3d3d]  items-center gap-4'>
          <img src={profile} className='rounded-full w-[100px] h-[100px]'/>
           <p>Welcome Back</p>
           <p className='whitespace-nowrap'>Oladimeji Seyi Damola</p>
           <div className='flex flex-col justify-center  p-4 gap-2'> 
            <div className='flex flex-col justify-center p-4 gap-2'>  
            <Link to='/'>
            <div className='flex gap-2 justify-start items-center rounded hover:bg-[#b9b7b7] p-2 w-full hover:text-white  text-white duration-300'>  
            <img src={dashboard} className='w-4 h-4 rounded'/>    
           <button>Dashboard</button>
           </div>
           </Link>
           <Link to='/Statistic'>
           <div className='flex gap-2 justify-start items-center rounded hover:bg-[#b9b7b7] p-2 w-full hover:text-white  text-white duration-300'> 
            <img src={statistics} className='w-4 h-4 rounded'/>
           <button>Statistics</button>
           </div>
           </Link>
             <Link to="/Payment">
           <div className='flex gap-2 justify-start items-center rounded hover:bg-[#b9b7b7] p-2 w-full hover:text-white rounded-md text-white duration-300'>
            <img src={payment} className='w-4 h-4 rounded'/>
           <button>Payment</button>
           </div>
           </Link>
           <Link to='/Transaction'>
            <div className='flex gap-2 justify-start items-center rounded hover:bg-[#b9b7b7] p-2 w-full hover:text-white rounded-md text-white duration-300'>
            <img src={transfer} className='w-4 h-4 rounded'/>
           <button>Transaction</button>
             </div>
             </Link>
             <Link to="/product">
             <div className='flex gap-2 justify-start items-center rounded hover:bg-[#b9b7b7] p-2 w-full hover:text-white rounded-md text-white duration-300'>
            <img src={product} className='w-4 h-4 rounded'/>
           <button>Products</button>
            </div>
             </Link>
             <Link to="/Cart">
             <div className='flex relative gap-2 justify-start items-center rounded hover:bg-[#b9b7b7] p-2 w-full hover:text-white rounded-md text-white duration-300'>
              <div className='absolute bg-red-500 rounded-2xl w-4 flex justify-center items-center h-4 right-10 top-1'>{adds.length}</div>
            <FaCarAlt className='w-4 h-4 rounded'/>
           <button>Cart</button>
            </div>
             </Link>
             <Link to='/Customer'>
            <div className='flex gap-2 justify-start items-center rounded hover:bg-[#b9b7b7] p-2 w-full hover:text-white rounded-md text-white duration-300'>
            <img src={customer} className='w-4 h-4 rounded'/>
           <button>Customer</button>
            </div>
            </Link>
           </div>
           </div>
          </div>
     </div>
    )
}
export default Sidebar;