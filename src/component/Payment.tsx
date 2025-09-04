import Gpay from '../assets/Icons/Gpay.png'
import paypai from '../assets/Icons/paypal.png'
import pay from '../assets/Icons/pay.png'
import { useState, type FormEvent } from 'react'
import type { ProductSet } from "../Data/Product";
import type { Dispatch, SetStateAction } from "react";
import type { TransactionItem } from "../Data/Transaction";

interface PaymentProps {
  adds: ProductSet[];
  setAdds: Dispatch<SetStateAction<ProductSet[]>>;
  setTransaction: Dispatch<SetStateAction<TransactionItem[]>>;
}

function Payment({ adds, setAdds, setTransaction }: PaymentProps) {
  const [select, setSelected] = useState<string | null>(null);

  const OptionSet = [
    { id: 'card', label: 'Credit card', icon: Gpay },
    { id: 'paypal', label: 'Paypal', icon: paypai },
    { id: 'apple', label: 'Apple card', icon: pay },
    { id: 'google', label: 'Google Pay', icon: Gpay },
  ];

  const subtotal = adds.reduce((a, items) => a + items.price * items.quantity, 0);
  const total = subtotal - 10;

  const updateselect = (id: string) => {
    setSelected(id);
  };

  const HandleCheck = (e: FormEvent) => {
    e.preventDefault();
    if (select) {
      setTransaction((prev) => [
        ...prev,
        {
          date: new Date().toLocaleDateString(),
          type: select,
          name: 'seyi',
          status: 'received',
          amount: total.toFixed(2),
        },
      ]);

      setAdds([]);
      alert('Payment Success');
    } else {
      alert('Please Select a payment before submitting');
    }
  };

  return (
    <div>
      <form
        className="bg-white h-auto rounded-2xl gap-10 shadow-md p-6 flex flex-col justify-between"
        onSubmit={HandleCheck}
      >
        {OptionSet.map((items) => (
          <div key={items.id} onClick={() => updateselect(items.id)}>
            <div
              className={`border-gray-200 duration-300 rounded-md cursor-pointer
              ${select === items.id ? 'border-blue-500 shadow-lg scale-105' : 'hover:border-gray-400 hover:shadow-md hover:scale-95'}`}
            >
              <div className="flex justify-between p-6 items-center">
                <h1>{items.label}</h1>
                <img src={items.icon} className="w-10 h-10" />
              </div>
            </div>
          </div>
        ))}
        <button
          className={`text-white font-bold text-[20px] p-6 rounded-md duration-500
           ${select ? 'bg-red-500 hover:bg-red-600' : 'bg-yellow-400 hover:bg-yellow-500'}`}
        >
          {select ? `Selected ${select}` : 'Choose Payment Method'}
        </button>
      </form>
    </div>
  );
}

export default Payment;
