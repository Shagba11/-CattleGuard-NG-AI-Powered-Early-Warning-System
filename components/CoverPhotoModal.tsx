
import React, { useState } from 'react';

interface CoverPhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (imageUrl: string) => void;
}

// Curated list of relevant placeholder images
const ONLINE_PRESETS = [
  'https://images.unsplash.com/photo-1545648589-38374e2d26d3?auto=format&fit=crop&w=800&q=80', // Cattle Herd
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80', // Savanna
  'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&w=800&q=80', // Nigerian Landscape style
  'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80', // Agriculture
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80', // Field
  'https://images.unsplash.com/photo-1516467508483-a72120608ae7?auto=format&fit=crop&w=800&q=80'  // Sky
];

export const CoverPhotoModal: React.FC<CoverPhotoModalProps> = ({ isOpen, onClose, onSave }) => {
  const [activeTab, setActiveTab] = useState<'presets' | 'upload'>('presets');
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
        setSelectedPreset(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (activeTab === 'presets' && selectedPreset) {
      onSave(selectedPreset);
      onClose();
    } else if (activeTab === 'upload' && previewUrl) {
      onSave(previewUrl);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="bg-gray-50 dark:bg-slate-800 px-6 py-4 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
          <h2 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <i className="fa-solid fa-image text-gray-500"></i> Update Cover Photo
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        <div className="p-4">
          <div className="flex gap-4 border-b border-gray-100 dark:border-slate-700 mb-4">
            <button 
              onClick={() => setActiveTab('presets')}
              className={`pb-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'presets' ? 'border-green-600 text-green-600 dark:text-green-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
            >
              Gallery Presets
            </button>
            <button 
              onClick={() => setActiveTab('upload')}
              className={`pb-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'upload' ? 'border-green-600 text-green-600 dark:text-green-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
            >
              Upload Device
            </button>
          </div>

          <div className="h-64 overflow-y-auto custom-scrollbar">
            {activeTab === 'presets' ? (
              <div className="grid grid-cols-2 gap-3">
                {ONLINE_PRESETS.map((url, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => setSelectedPreset(url)}
                    className={`relative cursor-pointer rounded-lg overflow-hidden h-28 border-2 transition-all group ${selectedPreset === url ? 'border-green-500 ring-2 ring-green-200' : 'border-transparent hover:border-gray-200'}`}
                  >
                    <img src={url} alt={`Preset ${idx}`} className="w-full h-full object-cover" />
                    {selectedPreset === url && (
                      <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center">
                        <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center">
                          <i className="fa-solid fa-check text-xs"></i>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full border-2 border-dashed border-gray-300 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                {previewUrl ? (
                  <div className="relative w-full h-full">
                    <img src={previewUrl} alt="Preview" className="w-full h-full object-cover rounded-lg" />
                    <button 
                      onClick={() => setPreviewUrl(null)}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center shadow-md hover:bg-red-600"
                    >
                      <i className="fa-solid fa-xmark text-xs"></i>
                    </button>
                  </div>
                ) : (
                  <>
                    <i className="fa-solid fa-cloud-arrow-up text-4xl text-gray-300 dark:text-gray-600 mb-3"></i>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Click to browse or drag image here</p>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleFileChange}
                      className="opacity-0 absolute inset-0 cursor-pointer"
                    />
                    <button className="bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 px-4 py-2 rounded-lg text-sm text-gray-700 dark:text-gray-200 pointer-events-none">
                      Select Image
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-slate-800 px-6 py-4 border-t border-gray-100 dark:border-slate-700 flex justify-end gap-3">
           <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors">Cancel</button>
           <button 
             onClick={handleSave} 
             disabled={activeTab === 'presets' ? !selectedPreset : !previewUrl}
             className="px-4 py-2 text-sm bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
           >
             Update Cover
           </button>
        </div>
      </div>
    </div>
  );
};
