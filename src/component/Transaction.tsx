import type { TransactionItem } from "../Data/Transaction";

function Transaction({ transactions }: { transactions: TransactionItem[] }) {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl text-gray-600">Transaction</h1>

      {/* Header */}
      <div className="w-full bg-gray-600 rounded-md">
        <div className="grid grid-cols-5 text-white font-bold p-4 items-center text-center">
          <h1>DATE</h1>
          <h1>TYPE</h1>
          <h1>NAME</h1>
          <h1>STATUS</h1>
          <h1>AMOUNT</h1>
        </div>
      </div>

      {/* Rows */}
      <div className="w-full bg-gray-600 rounded-md">
        {transactions.length > 0 ? (
          <div className="flex flex-col divide-y divide-gray-300">
            {transactions.map((item, index) => (
              <div
                className="grid grid-cols-5 p-4 items-center text-center"
                key={index}
              >
                <h1 className="text-white font-bold">{item.date}</h1>
                <h1 className="text-white font-bold">{item.type}</h1>
                <h1 className="text-white font-bold">{item.name}</h1>
                <h1 className="text-white font-bold">{item.status}</h1>
                <h1 className="text-white font-bold">${item.amount}</h1>
              </div>
            ))}
          </div>
        ) : (
          <h1 className="text-center text-gray-300 p-4">
            No transaction yet
          </h1>
        )}
      </div>
    </div>
  );
}

export default Transaction;
