// import React from 'react';
// import { useAppContext } from '../../context/AppContext';
// import { Trash2 } from 'lucide-react';

// export default function ExpensesTab() {
//   const { expenses, categories, deleteExpense } = useAppContext();

//   return (
//     <div>
//       <h2 className="text-3xl font-bold mb-6">All Expenses</h2>
//       <div className="space-y-3">
//         {expenses.map((exp) => {
//           const cat = categories.find((c) => c.id === exp.categoryId);
//           return (
//             <div key={exp.id} className="flex items-center justify-between bg-white p-5 rounded-3xl">
//               <div className="flex items-center gap-4">
//                 <div style={{ backgroundColor: cat?.color }} className="w-10 h-10 rounded-2xl flex items-center justify-center text-white text-xs font-bold">
//                   {cat?.name?.slice(0, 2)}
//                 </div>
//                 <div>
//                   <p className="font-medium">{exp.description}</p>
//                   <p className="text-xs text-gray-500">{exp.date}</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-6">
//                 <p className="font-semibold text-xl">₹{exp.amount}</p>
//                 <button
//                   onClick={() => deleteExpense(exp.id)}
//                   className="text-red-400 hover:text-red-600"
//                 >
//                   <Trash2 className="w-5 h-5" />
//                 </button>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }
//==============
import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Trash2 } from 'lucide-react';

export default function ExpensesTab() {
  const { expenses, categories, deleteExpense } = useAppContext();

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">All Expenses</h2>

      {expenses.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center">
          <p className="text-4xl mb-4">📭</p>
          <p className="text-gray-500">No expenses added yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {expenses.map((exp) => {
            const cat = categories.find((c) => c.id === exp.categoryId);
            
            return (
              <div 
                key={exp.id} 
                className="flex items-center justify-between bg-white p-6 rounded-3xl hover:shadow-md transition"
              >
                <div className="flex items-center gap-5">
                  {/* Emoji + Color Circle */}
                  <div className="flex items-center justify-center w-14 h-14 rounded-2xl text-3xl bg-gray-100"
                       style={{ backgroundColor: cat?.color + '20' || '#f1f5f9' }}>
                    {cat?.emoji || '📌'}
                  </div>

                  <div>
                    <p className="font-semibold text-lg">{exp.description}</p>
                    <p className="text-sm text-gray-500">
                      {cat?.name || 'Uncategorized'} • {exp.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <p className="font-bold text-xl text-red-600">
                    -₹{exp.amount}
                  </p>
                  <button
                    onClick={() => deleteExpense(exp.id)}
                    className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-xl transition"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}