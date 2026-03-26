// import React, { useState } from 'react';
// import { useAppContext } from '../../context/AppContext';
// import { X } from 'lucide-react';

// export default function AddExpenseModal() {
//   const { categories, addExpense, showAddExpenseModal, setShowAddExpenseModal } = useAppContext();
//   const [amount, setAmount] = useState('');
//   const [categoryId, setCategoryId] = useState('');
//   const [description, setDescription] = useState('');
//   const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!amount || !categoryId) return;
//     addExpense({
//       amount: parseFloat(amount),
//       categoryId: parseInt(categoryId),
//       description,
//       date,
//     });
//     setShowAddExpenseModal(false);
//     // reset form
//     setAmount('');
//     setDescription('');
//   };

//   if (!showAddExpenseModal) return null;

//   return (
//     <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
//       <div className="bg-white rounded-3xl max-w-md w-full mx-4">
//         <div className="flex justify-between items-center px-6 pt-6">
//           <h2 className="text-2xl font-semibold">Add New Expense</h2>
//           <button onClick={() => setShowAddExpenseModal(false)} className="text-gray-400">
//             <X className="w-6 h-6" />
//           </button>
//         </div>

//         <form onSubmit={handleSubmit} className="p-6 space-y-6">
//           <div>
//             <label className="block text-sm text-gray-500 mb-1">Amount (₹)</label>
//             <input
//               type="number"
//               value={amount}
//               onChange={(e) => setAmount(e.target.value)}
//               className="w-full border border-gray-300 rounded-2xl px-5 py-4 text-3xl font-semibold focus:outline-none"
//               placeholder="0"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm text-gray-500 mb-1">Category</label>
//             <select
//               value={categoryId}
//               onChange={(e) => setCategoryId(e.target.value)}
//               className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:outline-none"
//               required
//             >
//               <option value="">Select category</option>
//               {categories.map((cat) => (
//                 <option key={cat.id} value={cat.id}>
//                   {cat.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="block text-sm text-gray-500 mb-1">Description</label>
//             <input
//               type="text"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:outline-none"
//               placeholder="What did you spend on?"
//             />
//           </div>

//           <div>
//             <label className="block text-sm text-gray-500 mb-1">Date</label>
//             <input
//               type="date"
//               value={date}
//               onChange={(e) => setDate(e.target.value)}
//               className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:outline-none"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-green-600 text-white py-5 rounded-3xl font-semibold text-xl"
//           >
//             Add Expense
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }
//==============
import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { X } from 'lucide-react';

export default function AddExpenseModal() {
  const { categories, addExpense, showAddExpenseModal, setShowAddExpenseModal } = useAppContext();

  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !categoryId) {
      alert("Amount aur Category dono select karein");
      return;
    }

    addExpense({
      amount: parseFloat(amount),
      categoryId: categoryId,           // ← Number() hata diya (string rakha)
      description: description.trim() || "Expense",
      date,
    });

    setShowAddExpenseModal(false);
    setAmount('');
    setDescription('');
    setCategoryId('');
  };

  if (!showAddExpenseModal) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl max-w-md w-full mx-4 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Add New Expense</h2>
          <button 
            onClick={() => setShowAddExpenseModal(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm text-gray-500 mb-1">Amount (₹)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 text-3xl font-semibold focus:outline-none focus:border-green-500"
              placeholder="0"
              required
            />
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="block text-sm text-gray-500 mb-1">Category</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 text-lg focus:outline-none focus:border-green-500"
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.emoji || '📌'} {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-500 mb-1">Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:outline-none focus:border-green-500"
              placeholder="What did you spend on?"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-500 mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-5 rounded-3xl font-semibold text-lg transition"
          >
            Add Expense
          </button>
        </form>
      </div>
    </div>
  );
}