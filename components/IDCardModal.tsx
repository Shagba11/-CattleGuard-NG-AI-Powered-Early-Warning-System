import React, { useRef } from 'react';
import { User } from '../types';

interface IDCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
}

export const IDCardModal: React.FC<IDCardModalProps> = ({ isOpen, onClose, user }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    const printContent = cardRef.current?.innerHTML;
    const printWindow = window.open('', '', 'width=600,height=600');
    if (printWindow && printContent) {
      printWindow.document.write(`
        <html>
          <head>
            <title>CattleGuard-NG Digital ID - ${user.name}</title>
            <script src="https://cdn.tailwindcss.com"></script>
            <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
            <style>
              body { background: white; -webkit-print-color-adjust: exact; print-color-adjust: exact; display: flex; align-items: center; justify-content: center; height: 100vh; }
            </style>
          </head>
          <body>
            ${printContent}
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-2xl w-full animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
        <div className="bg-gray-50 dark:bg-slate-800 px-6 py-4 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
          <h2 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <i className="fa-solid fa-id-card text-blue-500"></i> Digital Identification
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        <div className="p-8 flex justify-center bg-gray-100 dark:bg-slate-800/50">
          {/* ID Card Wrapper for Ref */}
          <div ref={cardRef}>
            <div className="w-[450px] h-[280px] bg-white rounded-xl shadow-xl overflow-hidden relative border border-gray-200 flex flex-col">
               {/* Card Header */}
               <div className="bg-green-700 h-20 p-4 flex justify-between items-center shrink-0">
                   <div className="text-white">
                       <h1 className="font-bold text-lg tracking-wide uppercase">CattleGuard-NG</h1>
                       <p className="text-[10px] text-green-100 uppercase tracking-wider">Federal Ministry of Agriculture</p>
                   </div>
                   <div className="text-white opacity-80">
                       <i className="fa-solid fa-cow text-2xl"></i>
                   </div>
               </div>
               
               {/* Card Content - Flex Layout */}
               <div className="flex-1 flex items-center p-6 gap-6">
                   {/* Avatar Section */}
                   <div className="flex flex-col items-center gap-2 shrink-0">
                       <img 
                          src={user.avatar || `https://picsum.photos/seed/${user.id}/200/200`} 
                          alt="User" 
                          className="w-24 h-24 rounded-lg border-2 border-gray-100 shadow-sm bg-gray-200 object-cover" 
                       />
                       <img src={`https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${user.id}`} alt="QR" className="w-12 h-12 opacity-90" />
                   </div>

                   {/* Details Section */}
                   <div className="flex-1 space-y-2">
                       <div>
                           <p className="text-[10px] text-gray-400 uppercase font-semibold">Officer Name</p>
                           <h2 className="font-bold text-gray-800 text-xl leading-tight">{user.name}</h2>
                       </div>
                       
                       <div className="grid grid-cols-2 gap-2">
                            <div>
                               <p className="text-[10px] text-gray-400 uppercase font-semibold">Role</p>
                               <p className="font-semibold text-sm text-green-700">{user.role}</p>
                            </div>
                            <div>
                               <p className="text-[10px] text-gray-400 uppercase font-semibold">ID Number</p>
                               <p className="font-mono text-sm text-gray-600">{user.id.toUpperCase()}</p>
                            </div>
                       </div>

                       <div>
                           <p className="text-[10px] text-gray-400 uppercase font-semibold">Zone / Location</p>
                           <p className="text-sm text-gray-600 font-medium truncate">{user.location}</p>
                       </div>
                   </div>
               </div>

               {/* Footer */}
               <div className="bg-gray-50 border-t border-gray-100 px-4 py-2 flex justify-between items-center shrink-0">
                   <p className="text-[8px] text-gray-400">Authorized Personnel Only • Exp: 12/2026</p>
                   <div className="flex gap-1">
                       <div className="w-8 h-1 bg-green-600 rounded"></div>
                       <div className="w-4 h-1 bg-blue-600 rounded"></div>
                       <div className="w-2 h-1 bg-red-600 rounded"></div>
                   </div>
               </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 px-6 py-4 flex justify-center gap-4">
           <button onClick={onClose} className="px-6 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-700 dark:text-gray-200 rounded-lg font-medium transition-colors">
             Close
           </button>
           <button onClick={handlePrint} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-lg transition-colors flex items-center gap-2">
             <i className="fa-solid fa-print"></i> Print / Save PDF
           </button>
        </div>
      </div>
    </div>
  );
};