import { BrowserRouter, Route, Routes } from "react-router-dom";
import Mainbody from "./component/Mainbody";
import Dashboard from "./component/Dashboard";
import Product from './component/Product';
import Cart from "./component/Cart";
import Payment from './component/Payment'
import Statistic from "./component/Statistic";
import Transaction from "./component/Transaction";
import Customer from "./component/Customer";
import type { ProductSet } from "./Data/Product"
import type { TransactionItem } from "./Data/Transaction";   // ✅ use TransactionItem
import { useEffect, useState } from "react";

function App(){
  const [adds, setAdds]=useState<ProductSet[]>(()=>{
    const saved=localStorage.getItem('adds');
    return saved?JSON.parse(saved):[]
  })

  useEffect(()=>{
    localStorage.setItem('adds', JSON.stringify(adds))
  },[adds])

  const [transaction,setTransaction]=useState<TransactionItem[]>(() => {   // ✅ use TransactionItem
    const saved=localStorage.getItem('transaction');
    return saved ?JSON.parse(saved):[]
  })

  useEffect(()=>{
    localStorage.setItem('transaction', JSON.stringify(transaction))
  },[transaction])
  
  return(
    <BrowserRouter>
      <Routes>
        <Route element={<Mainbody adds={adds}/>}>
          <Route path="/" element={<Dashboard/>}/>
          <Route path="/product" element={<Product adds={adds} setAdds={setAdds}/>}/>
          <Route path="/Cart" element={<Cart adds={adds} setAdds={setAdds}/>}/>
          <Route path="/Payment" element={<Payment adds={adds} setAdds={setAdds} setTransaction={setTransaction}/>}/>
          <Route path="/Statistic" element={<Statistic/>}/>
          <Route path="/Transaction" element={<Transaction transactions={transaction}/>}/>
          <Route path="/Customer" element={<Customer/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
