import React, { useState } from 'react';

interface ProfilePhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (imageUrl: string) => void;
}

// Presets suitable for avatars - Now featuring Cows!
const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&w=200&q=80', // Cow 1 (Default)
  'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=200&q=80', // Cow 2
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=200&q=80', // Field
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80', // Human 1
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80', // Human 2
  'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=200&q=80'  // Human 3
];

export const ProfilePhotoModal: React.FC<ProfilePhotoModalProps> = ({ isOpen, onClose, onSave }) => {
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
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-sm w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="bg-gray-50 dark:bg-slate-800 px-6 py-4 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
          <h2 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <i className="fa-solid fa-camera text-blue-500"></i> Edit Profile Photo
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        <div className="p-4">
          <div className="flex gap-4 border-b border-gray-100 dark:border-slate-700 mb-4">
            <button 
              onClick={() => setActiveTab('presets')}
              className={`pb-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'presets' ? 'border-blue-600 text-blue-600 dark:text-blue-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
            >
              Presets
            </button>
            <button 
              onClick={() => setActiveTab('upload')}
              className={`pb-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'upload' ? 'border-blue-600 text-blue-600 dark:text-blue-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
            >
              Upload
            </button>
          </div>

          <div className="h-56 overflow-y-auto custom-scrollbar">
            {activeTab === 'presets' ? (
              <div className="grid grid-cols-3 gap-3">
                {AVATAR_PRESETS.map((url, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => setSelectedPreset(url)}
                    className={`relative cursor-pointer rounded-full overflow-hidden aspect-square border-2 transition-all group ${selectedPreset === url ? 'border-blue-500 ring-2 ring-blue-200' : 'border-transparent hover:border-gray-200'}`}
                  >
                    <img src={url} alt={`Avatar ${idx}`} className="w-full h-full object-cover" />
                    {selectedPreset === url && (
                      <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center">
                        <i className="fa-solid fa-check text-white text-lg drop-shadow-md"></i>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full border-2 border-dashed border-gray-300 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                {previewUrl ? (
                  <div className="relative w-32 h-32">
                    <img src={previewUrl} alt="Preview" className="w-full h-full object-cover rounded-full shadow-md" />
                    <button 
                      onClick={() => setPreviewUrl(null)}
                      className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center shadow-md hover:bg-red-600"
                    >
                      <i className="fa-solid fa-xmark text-xs"></i>
                    </button>
                  </div>
                ) : (
                  <>
                    <i className="fa-solid fa-user-plus text-3xl text-gray-300 dark:text-gray-600 mb-2"></i>
                    <p className="text-xs text-gray-500 dark:text-gray-400 text-center px-4">Click to browse or drag photo</p>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleFileChange}
                      className="opacity-0 absolute inset-0 cursor-pointer"
                    />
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
             className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
           >
             Update Photo
           </button>
        </div>
      </div>
    </div>
  );
};