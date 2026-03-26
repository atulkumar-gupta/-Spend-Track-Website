// import React from 'react';
// import { useAppContext } from '../../context/AppContext';

// export default function CategoryBar() {
//   const { categories } = useAppContext();
//   return (
//     <div className="flex gap-3 overflow-x-auto pb-4">
//       {categories.map((cat) => (
//         <div
//           key={cat.id}
//           className="flex-shrink-0 px-5 py-2 bg-white rounded-3xl flex items-center gap-2 shadow-sm"
//         >
//           <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
//           <span className="whitespace-nowrap text-sm font-medium">{cat.name}</span>
//         </div>
//       ))}
//     </div>
//   );
// }
// ===========
import React from 'react';
import { useAppContext } from '../../context/AppContext';

export default function CategoryBar() {
  const { categories } = useAppContext();

  return (
    <div className="mb-8">
      <p className="text-sm text-gray-500 mb-3 font-medium">Your Categories</p>
      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
        {categories.length === 0 ? (
          <p className="text-gray-400 text-sm">No categories yet. Add some from Quick Add.</p>
        ) : (
          categories.map((cat) => (
            <div
              key={cat.id}
              className="flex-shrink-0 flex items-center gap-3 bg-white px-5 py-3 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition"
            >
              <span className="text-2xl">{cat.emoji || '📌'}</span>
              <div>
                <p className="font-medium text-sm">{cat.name}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}