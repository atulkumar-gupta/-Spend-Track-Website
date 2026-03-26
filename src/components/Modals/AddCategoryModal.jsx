// import React, { useState } from 'react';
// import { useAppContext } from '../../context/AppContext';
// import { X } from 'lucide-react';

// const colors = ['#ef4444', '#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899'];

// export default function AddCategoryModal() {
//   const { addCategory, showAddCategoryModal, setShowAddCategoryModal } = useAppContext();
//   const [name, setName] = useState('');
//   const [color, setColor] = useState(colors[0]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!name) return;
//     addCategory({ name, color });
//     setShowAddCategoryModal(false);
//     setName('');
//   };

//   if (!showAddCategoryModal) return null;

//   return (
//     <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
//       <div className="bg-white rounded-3xl max-w-md w-full mx-4 p-6">
//         <div className="flex justify-between mb-6">
//           <h2 className="text-2xl font-semibold">New Category</h2>
//           <button onClick={() => setShowAddCategoryModal(false)}>
//             <X className="w-6 h-6" />
//           </button>
//         </div>

//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             placeholder="Category name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full border border-gray-300 rounded-2xl px-5 py-4 text-lg mb-6"
//             required
//           />

//           <div className="mb-6">
//             <p className="text-sm text-gray-500 mb-3">Pick a color</p>
//             <div className="flex gap-3">
//               {colors.map((c) => (
//                 <button
//                   key={c}
//                   type="button"
//                   onClick={() => setColor(c)}
//                   className={`w-10 h-10 rounded-2xl ${color === c ? 'ring-4 ring-offset-4 ring-green-400' : ''}`}
//                   style={{ backgroundColor: c }}
//                 />
//               ))}
//             </div>
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-green-600 text-white py-5 rounded-3xl font-semibold"
//           >
//             Add Category
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }
///
import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { X } from 'lucide-react';

// Emoji list (global level pe rakh sakte ho, yahan component ke andar bhi theek hai)
const EMOJIS = [
  '🍕','🚗','💡','🎬','🛍️','🏥','🎮','☕','✈️','🏋️','📚','🎵',
  '🐕','🏠','💊','🍔','👗','🧴','⚽','🎂','🌿','🎁','💻','📱',
  '💼','📖','🎓','🚲','🍜','🥗','🎥','🎧','🏦','🛒','🔧','📦'
];

const colors = ['#ef4444', '#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899'];

export default function AddCategoryModal() {
  const { addCategory, showAddCategoryModal, setShowAddCategoryModal } = useAppContext();

  const [name, setName] = useState('');
  const [color, setColor] = useState(colors[0]);
  const [selectedEmoji, setSelectedEmoji] = useState('💼');   // Default emoji

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    addCategory({
      name: name.trim(),
      color,
      emoji: selectedEmoji,        // ← Emoji bhi save ho raha hai
    });

    // Reset form
    setShowAddCategoryModal(false);
    setName('');
    setColor(colors[0]);
    setSelectedEmoji('💼');
  };

  if (!showAddCategoryModal) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl max-w-md w-full mx-4 p-6">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">New Category</h2>
          <button 
            onClick={() => setShowAddCategoryModal(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Category Name */}
          <div>
            <label className="block text-sm text-gray-500 mb-1">Category Name</label>
            <input
              type="text"
              placeholder="e.g. Shopping, Salary, Fuel"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 text-lg focus:outline-none focus:border-green-500"
              required
            />
          </div>

          {/* Emoji Picker */}
          <div>
            <p className="text-sm text-gray-500 mb-2">Choose Emoji</p>
            <div className="grid grid-cols-8 gap-2 max-h-52 overflow-y-auto p-3 border border-gray-200 rounded-2xl bg-gray-50">
              {EMOJIS.map((emoji, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedEmoji(emoji)}
                  className={`text-3xl p-3 rounded-xl hover:bg-white transition-all ${
                    selectedEmoji === emoji 
                      ? 'bg-green-100 ring-2 ring-green-500 scale-110' 
                      : 'hover:scale-110'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Color Picker */}
          <div>
            <p className="text-sm text-gray-500 mb-3">Pick a Color</p>
            <div className="flex gap-3 flex-wrap">
              {colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-10 h-10 rounded-2xl transition-all ${
                    color === c ? 'ring-4 ring-offset-4 ring-green-400 scale-110' : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-5 rounded-3xl font-semibold text-lg transition"
          >
            Add Category
          </button>
        </form>
      </div>
    </div>
  );
}