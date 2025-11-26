import React, { useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { UserFormModal } from './UserFormModal';
import { SettingsModal } from './SettingsModal';
import { CoverPhotoModal } from './CoverPhotoModal';
import { IDCardModal } from './IDCardModal';
import { ProfilePhotoModal } from './ProfilePhotoModal';

interface UserProfileProps {
  onShowToast: (message: string, type: 'success' | 'error') => void;
  user?: User | null;
}

export const UserProfile: React.FC<UserProfileProps> = ({ onShowToast, user }) => {
  const defaultUser: User = {
    id: 'u-admin-01',
    name: 'Dr. Amina Bello',
    role: UserRole.VetOfficer,
    location: 'Federal Ministry of Agriculture, Abuja',
    phone: '+234 803 555 0100',
    email: 'amina.bello@fmard.gov.ng',
    active: true,
    lastActive: 'Now',
    assignedLGA: 'FCT'
  };

  const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&w=200&q=80';

  // Mock logged-in user state or use passed user
  const [userProfile, setUserProfile] = useState<User>(user || defaultUser);
  const [avatarImage, setAvatarImage] = useState(user?.avatar || DEFAULT_AVATAR);

  useEffect(() => {
    if (user) {
      setUserProfile(user);
      setAvatarImage(user.avatar || `https://picsum.photos/seed/${user.id}/200/200`);
    } else {
      setUserProfile(defaultUser);
      setAvatarImage(defaultUser.avatar || DEFAULT_AVATAR);
    }
  }, [user]);

  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1545648589-38374e2d26d3?auto=format&fit=crop&w=1200&q=80');
  
  // Modal States
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isCoverModalOpen, setIsCoverModalOpen] = useState(false);
  const [isIDModalOpen, setIsIDModalOpen] = useState(false);
  const [isProfilePhotoModalOpen, setIsProfilePhotoModalOpen] = useState(false);

  const handleUpdateProfile = (updatedUser: User) => {
    setUserProfile(updatedUser);
    setIsEditModalOpen(false);
    onShowToast('Profile information updated successfully.', 'success');
  };
  
  const handleUpdateCover = (newUrl: string) => {
    setCoverImage(newUrl);
    onShowToast('Cover photo updated successfully.', 'success');
  };

  const handleUpdateAvatar = (newUrl: string) => {
    setAvatarImage(newUrl);
    // In a real app, we would update the user object via API here
    onShowToast('Profile picture updated successfully.', 'success');
  };

  const isCurrentUser = !user || user.id === defaultUser.id;

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Modals - Only allow editing details if it is current user, but avatar available for all per requirement */}
      {isCurrentUser && (
        <>
            <UserFormModal 
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                onSave={handleUpdateProfile}
                initialData={userProfile}
            />
            
            <SettingsModal 
                isOpen={isSettingsModalOpen}
                onClose={() => setIsSettingsModalOpen(false)}
                onShowToast={onShowToast}
            />

            <CoverPhotoModal 
                isOpen={isCoverModalOpen}
                onClose={() => setIsCoverModalOpen(false)}
                onSave={handleUpdateCover}
            />
        </>
      )}

      <ProfilePhotoModal 
        isOpen={isProfilePhotoModalOpen}
        onClose={() => setIsProfilePhotoModalOpen(false)}
        onSave={handleUpdateAvatar}
      />

      <IDCardModal 
        isOpen={isIDModalOpen}
        onClose={() => setIsIDModalOpen(false)}
        user={{...userProfile, avatar: avatarImage}}
      />

      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
        {isCurrentUser ? 'My Profile' : 'User Profile'}
      </h2>
      
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden transition-colors">
        {/* Cover Image */}
        <div 
          className="h-48 relative bg-cover bg-center transition-all duration-500"
          style={{ backgroundImage: `url(${coverImage})` }}
        >
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            {isCurrentUser && (
                <button 
                    onClick={() => setIsCoverModalOpen(true)}
                    className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 text-white px-3 py-1.5 rounded-lg text-sm backdrop-blur-sm transition-colors border border-white/20"
                >
                    <i className="fa-solid fa-camera mr-2"></i> Edit Cover
                </button>
            )}
        </div>
        
        <div className="px-8 pb-8">
            <div className="flex flex-col md:flex-row items-start gap-6 -mt-16 relative z-10">
                {/* Avatar */}
                <div 
                  className="relative group cursor-pointer" 
                  onClick={() => setIsProfilePhotoModalOpen(true)}
                  title="Click to change profile photo"
                >
                    <img 
                        src={avatarImage} 
                        alt="Profile" 
                        className="w-32 h-32 rounded-xl border-4 border-white dark:border-slate-800 shadow-lg object-cover bg-gray-200" 
                    />
                    <div className={`absolute bottom-2 right-2 w-5 h-5 border-2 border-white dark:border-slate-800 rounded-full ${userProfile.active ? 'bg-green-500' : 'bg-gray-400'}`} title={userProfile.active ? "Online" : "Offline"}></div>
                    
                    {/* Always allow editing avatar as per request */}
                    <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <i className="fa-solid fa-camera text-white text-xl"></i>
                    </div>
                </div>
                
                {/* Basic Info */}
                <div className="flex-1 mt-16 md:mt-0 md:pt-16">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                {userProfile.name}
                                {userProfile.role === UserRole.VetOfficer && <i className="fa-solid fa-circle-check text-blue-500 text-lg" title="Verified Officer"></i>}
                            </h1>
                            <p className="text-gray-500 dark:text-gray-400 font-medium text-lg">{userProfile.role === UserRole.VetOfficer ? 'Veterinary Officer' : 'Registered Herder'}</p>
                            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1 flex items-center gap-2">
                                <i className="fa-solid fa-location-dot"></i> {userProfile.location}
                            </p>
                        </div>
                        <div className="flex gap-3 pb-1">
                             {isCurrentUser && (
                                <button 
                                    onClick={() => setIsEditModalOpen(true)}
                                    className="px-4 py-2 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-50 dark:hover:bg-slate-600 transition-colors shadow-sm"
                                >
                                    <i className="fa-solid fa-pen mr-2"></i> Edit Details
                                </button>
                             )}
                             {isCurrentUser && (
                                <button 
                                    onClick={() => setIsSettingsModalOpen(true)}
                                    className="px-4 py-2 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-50 dark:hover:bg-slate-600 transition-colors shadow-sm"
                                >
                                    <i className="fa-solid fa-gear mr-2"></i> Settings
                                </button>
                             )}
                             <button 
                                onClick={() => setIsIDModalOpen(true)}
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-md flex items-center gap-2"
                             >
                                <i className="fa-solid fa-id-card"></i> Digital ID
                             </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
                {/* Left Column: Details */}
                <div className="md:col-span-2 space-y-8">
                    {/* Professional Bio */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
                           <i className="fa-solid fa-user-tie text-gray-400 text-sm"></i> Professional Summary
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm bg-gray-50 dark:bg-slate-700/30 p-4 rounded-lg border border-gray-100 dark:border-slate-700">
                            {userProfile.role === UserRole.VetOfficer 
                                ? "Experienced Veterinary Officer dedicated to disease surveillance and control. Coordinating rapid response teams and community engagement for animal health safety."
                                : "Registered herder with extensive knowledge of local grazing routes and cattle management. Participating in disease reporting and vaccination programs."
                            }
                        </p>
                    </div>

                    {/* Credentials (only for Vets) */}
                    {userProfile.role === UserRole.VetOfficer && (
                        <div>
                            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3">Credentials & Certifications</h3>
                            <div className="flex flex-wrap gap-3">
                                <span className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-3 py-1.5 rounded-full text-xs font-semibold border border-blue-100 dark:border-blue-800 flex items-center gap-2">
                                    <i className="fa-solid fa-graduation-cap"></i> Doctor of Veterinary Medicine (DVM)
                                </span>
                                <span className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 px-3 py-1.5 rounded-full text-xs font-semibold border border-green-100 dark:border-green-800 flex items-center gap-2">
                                    <i className="fa-solid fa-user-md"></i> VCN Registered
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Stats */}
                     <div>
                         <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3">System Impact</h3>
                         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {userProfile.role === UserRole.VetOfficer ? (
                                <>
                                    <div className="p-4 border border-gray-100 dark:border-slate-700 rounded-xl bg-gray-50 dark:bg-slate-700/30">
                                        <p className="text-2xl font-bold text-gray-800 dark:text-white">1,240</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Alerts Approved</p>
                                    </div>
                                    <div className="p-4 border border-gray-100 dark:border-slate-700 rounded-xl bg-gray-50 dark:bg-slate-700/30">
                                        <p className="text-2xl font-bold text-gray-800 dark:text-white">85%</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Response Rate</p>
                                    </div>
                                    <div className="p-4 border border-gray-100 dark:border-slate-700 rounded-xl bg-gray-50 dark:bg-slate-700/30">
                                        <p className="text-2xl font-bold text-gray-800 dark:text-white">12</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">States Managed</p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="p-4 border border-gray-100 dark:border-slate-700 rounded-xl bg-gray-50 dark:bg-slate-700/30">
                                        <p className="text-2xl font-bold text-gray-800 dark:text-white">{userProfile.herdSize}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Cattle Head</p>
                                    </div>
                                     <div className="p-4 border border-gray-100 dark:border-slate-700 rounded-xl bg-gray-50 dark:bg-slate-700/30">
                                        <p className="text-2xl font-bold text-gray-800 dark:text-white">14</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Reports Filed</p>
                                    </div>
                                </>
                            )}
                            <div className="p-4 border border-gray-100 dark:border-slate-700 rounded-xl bg-gray-50 dark:bg-slate-700/30">
                                <p className="text-2xl font-bold text-gray-800 dark:text-white">{userProfile.active ? 'Online' : 'Offline'}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
                            </div>
                         </div>
                    </div>
                </div>

                {/* Right Column: Contact & Info */}
                <div className="space-y-6">
                    <div className="bg-gray-50 dark:bg-slate-700/30 p-5 rounded-xl border border-gray-100 dark:border-slate-700">
                        <div className="flex justify-between items-center mb-4">
                             <h4 className="font-bold text-gray-800 dark:text-white">Contact Information</h4>
                             {isCurrentUser && <button onClick={() => setIsEditModalOpen(true)} className="text-xs text-blue-500 hover:text-blue-600">Edit</button>}
                        </div>
                        <ul className="space-y-4 text-sm">
                            {userProfile.email && (
                                <li className="flex items-start gap-3">
                                    <i className="fa-solid fa-envelope text-gray-400 mt-1"></i>
                                    <div>
                                        <p className="text-gray-500 dark:text-gray-400 text-xs">Email Address</p>
                                        <p className="text-gray-800 dark:text-gray-200 font-medium">{userProfile.email}</p>
                                    </div>
                                </li>
                            )}
                             <li className="flex items-start gap-3">
                                <i className="fa-solid fa-phone text-gray-400 mt-1"></i>
                                <div>
                                    <p className="text-gray-500 dark:text-gray-400 text-xs">Phone Line</p>
                                    <p className="text-gray-800 dark:text-gray-200 font-medium">{userProfile.phone}</p>
                                </div>
                            </li>
                             <li className="flex items-start gap-3">
                                <i className="fa-brands fa-whatsapp text-gray-400 mt-1"></i>
                                <div>
                                    <p className="text-gray-500 dark:text-gray-400 text-xs">WhatsApp</p>
                                    <p className="text-gray-800 dark:text-gray-200 font-medium">{userProfile.phone}</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    
                    <div className="bg-gray-50 dark:bg-slate-700/30 p-5 rounded-xl border border-gray-100 dark:border-slate-700">
                         <h4 className="font-bold text-gray-800 dark:text-white mb-4">Recent Activity</h4>
                         <ul className="space-y-4 relative">
                            {/* Vertical line */}
                            <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-gray-200 dark:bg-slate-600"></div>
                            
                            <li className="flex items-start gap-3 relative z-10">
                                <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white dark:border-slate-800 mt-1 shrink-0"></div>
                                <div>
                                    <p className="text-xs text-gray-800 dark:text-gray-200 font-medium">Broadcasted Critical Alert</p>
                                    <p className="text-[10px] text-gray-500">2 hours ago • Zamfara State</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3 relative z-10">
                                <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white dark:border-slate-800 mt-1 shrink-0"></div>
                                <div>
                                    <p className="text-xs text-gray-800 dark:text-gray-200 font-medium">Updated Model Params</p>
                                    <p className="text-[10px] text-gray-500">Yesterday • System Config</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3 relative z-10">
                                <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-white dark:border-slate-800 mt-1 shrink-0"></div>
                                <div>
                                    <p className="text-xs text-gray-800 dark:text-gray-200 font-medium">Verified Field Report</p>
                                    <p className="text-[10px] text-gray-500">2 days ago • Sokoto</p>
                                </div>
                            </li>
                         </ul>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}