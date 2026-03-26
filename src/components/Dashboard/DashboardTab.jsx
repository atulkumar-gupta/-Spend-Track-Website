// import React from 'react';
// import { useAppContext } from '../../context/AppContext';
// import { TrendingUp, DollarSign } from 'lucide-react';

// export default function DashboardTab() {
//   const { expenses, categories } = useAppContext();

//   const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);

//   return (
//     <div>
//       <h2 className="text-3xl font-bold mb-8">Good morning, {new Date().toLocaleString('default', { month: 'long' })}!</h2>
      
//       <div className="grid grid-cols-3 gap-6">
//         <div className="bg-white rounded-3xl p-6 shadow">
//           <div className="flex justify-between">
//             <div>
//               <p className="text-gray-500 text-sm">Total Spent</p>
//               <p className="text-4xl font-semibold mt-2">₹{totalSpent}</p>
//             </div>
//             <DollarSign className="w-12 h-12 text-green-600" />
//           </div>
//         </div>
        
//         <div className="bg-white rounded-3xl p-6 shadow">
//           <div className="flex justify-between">
//             <div>
//               <p className="text-gray-500 text-sm">Expenses</p>
//               <p className="text-4xl font-semibold mt-2">{expenses.length}</p>
//             </div>
//             <TrendingUp className="w-12 h-12 text-amber-500" />
//           </div>
//         </div>
//       </div>

//       <div className="mt-10">
//         <h3 className="font-semibold mb-4">Recent expenses</h3>
//         <div className="space-y-4">
//           {expenses.slice(0, 5).map((exp) => {
//             const cat = categories.find((c) => c.id === exp.categoryId);
//             return (
//               <div key={exp.id} className="flex justify-between items-center bg-white p-5 rounded-3xl">
//                 <div className="flex items-center gap-4">
//                   <div className="w-4 h-4 rounded-full" style={{ backgroundColor: cat?.color || '#64748b' }}></div>
//                   <div>
//                     <p className="font-medium">{exp.description}</p>
//                     <p className="text-sm text-gray-500">{cat?.name}</p>
//                   </div>
//                 </div>
//                 <p className="font-semibold text-red-500">-₹{exp.amount}</p>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }
//===========
// import React from 'react';
// import { useAppContext } from '../../context/AppContext';
// import { TrendingUp, DollarSign } from 'lucide-react';

// export default function DashboardTab() {
//   const { expenses, categories } = useAppContext();

//   const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);

//   return (
//     <div>
//       <h2 className="text-3xl font-bold mb-8">
//         Good morning, {new Date().toLocaleString('default', { month: 'long' })}!
//       </h2>
      
//       {/* Summary Cards */}
//       <div className="grid grid-cols-3 gap-6">
//         <div className="bg-white rounded-3xl p-6 shadow">
//           <div className="flex justify-between">
//             <div>
//               <p className="text-gray-500 text-sm">Total Spent</p>
//               <p className="text-4xl font-semibold mt-2">₹{totalSpent}</p>
//             </div>
//             <DollarSign className="w-12 h-12 text-green-600" />
//           </div>
//         </div>
        
//         <div className="bg-white rounded-3xl p-6 shadow">
//           <div className="flex justify-between">
//             <div>
//               <p className="text-gray-500 text-sm">Expenses</p>
//               <p className="text-4xl font-semibold mt-2">{expenses.length}</p>
//             </div>
//             <TrendingUp className="w-12 h-12 text-amber-500" />
//           </div>
//         </div>

//         {/* Extra Card - You can add more if needed */}
//         <div className="bg-white rounded-3xl p-6 shadow">
//           <div className="flex justify-between">
//             <div>
//               <p className="text-gray-500 text-sm">Categories</p>
//               <p className="text-4xl font-semibold mt-2">{categories.length}</p>
//             </div>
//             <span className="text-4xl">📂</span>
//           </div>
//         </div>
//       </div>

//       {/* Recent Expenses Section */}
//       <div className="mt-10">
//         <h3 className="font-semibold mb-4">Recent expenses</h3>
        
//         {expenses.length === 0 ? (
//           <div className="bg-white rounded-3xl p-12 text-center">
//             <p className="text-5xl mb-4">📭</p>
//             <p className="text-gray-500">No expenses yet. Add your first expense!</p>
//           </div>
//         ) : (
//           <div className="space-y-4">
//             {expenses.slice(0, 5).map((exp) => {
//               const cat = categories.find((c) => c.id === exp.categoryId);
              
//               return (
//                 <div 
//                   key={exp.id} 
//                   className="flex justify-between items-center bg-white p-5 rounded-3xl hover:shadow-md transition"
//                 >
//                   <div className="flex items-center gap-4">
//                     {/* Emoji with light background */}
//                     <div 
//                       className="w-12 h-12 rounded-2xl flex items-center justify-center text-3xl"
//                       style={{ 
//                         backgroundColor: cat?.color ? cat.color + '15' : '#f1f5f9' 
//                       }}
//                     >
//                       {cat?.emoji || '📌'}
//                     </div>

//                     <div>
//                       <p className="font-medium text-lg">{exp.description}</p>
//                       <p className="text-sm text-gray-500">
//                         {cat?.name || 'Uncategorized'}
//                       </p>
//                     </div>
//                   </div>

//                   <p className="font-semibold text-xl text-red-600">
//                     -₹{exp.amount}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
//=========
import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { TrendingUp, DollarSign } from 'lucide-react';

export default function DashboardTab() {
  const { expenses, categories } = useAppContext();

  const totalSpent = expenses.reduce((sum, exp) => sum + (exp.amount || 0), 0);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">
        Good morning, {new Date().toLocaleString('default', { month: 'long' })}!
      </h2>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm">Total Spent</p>
              <p className="text-4xl font-semibold mt-2">₹{totalSpent}</p>
            </div>
            <DollarSign className="w-12 h-12 text-green-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-3xl p-6 shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm">Expenses</p>
              <p className="text-4xl font-semibold mt-2">{expenses.length}</p>
            </div>
            <TrendingUp className="w-12 h-12 text-amber-500" />
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm">Categories</p>
              <p className="text-4xl font-semibold mt-2">{categories.length}</p>
            </div>
            <span className="text-4xl">📂</span>
          </div>
        </div>
      </div>

      {/* Recent Expenses Section */}
      <div className="mt-10">
        <h3 className="font-semibold mb-4">Recent expenses</h3>
        
        {expenses.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center">
            <p className="text-5xl mb-4">📭</p>
            <p className="text-gray-500">No expenses yet. Add your first expense!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {expenses.slice(0, 5).map((exp) => {
              // FIXED: Safe ID matching (string vs number)
              const cat = categories.find((c) => String(c.id) === String(exp.categoryId));
              
              return (
                <div 
                  key={exp.id} 
                  className="flex justify-between items-center bg-white p-5 rounded-3xl hover:shadow-md transition"
                >
                  <div className="flex items-center gap-4">
                    {/* Emoji with light background */}
                    <div 
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-3xl"
                      style={{ 
                        backgroundColor: cat?.color ? cat.color + '15' : '#f1f5f9' 
                      }}
                    >
                      {cat?.emoji || '📌'}
                    </div>

                    <div>
                      <p className="font-medium text-lg">{exp.description}</p>
                      <p className="text-sm text-gray-500">
                        {cat?.name || 'Uncategorized'}
                      </p>
                    </div>
                  </div>

                  <p className="font-semibold text-xl text-red-600">
                    -₹{exp.amount}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}