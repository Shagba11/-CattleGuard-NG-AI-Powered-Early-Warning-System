
import React, { useState } from 'react';
import { MOCK_USERS } from '../constants';
import { User, UserRole } from '../types';
import { UserFormModal } from './UserFormModal';
import { IDCardModal } from './IDCardModal';

interface UserDirectoryProps {
  onShowToast: (message: string, type: 'success' | 'error') => void;
  onViewProfile: (user: User) => void;
}

export const UserDirectory: React.FC<UserDirectoryProps> = ({ onShowToast, onViewProfile }) => {
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [activeTab, setActiveTab] = useState<UserRole>(UserRole.VetOfficer);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isIDModalOpen, setIsIDModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [selectedIDUser, setSelectedIDUser] = useState<User | null>(null);

  const filteredUsers = users.filter(user => 
    (activeTab === UserRole.VetOfficer ? user.role === UserRole.VetOfficer : user.role === UserRole.Herder) &&
    (user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.location.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAddUser = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleGenerateID = (user: User) => {
    setSelectedIDUser(user);
    setIsIDModalOpen(true);
  };

  const handleDeleteUser = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to remove ${name}?`)) {
      setUsers(prev => prev.filter(u => u.id !== id));
      onShowToast(`${name} has been removed from the directory.`, 'success');
    }
  };

  const handleSaveUser = (userData: User) => {
    if (editingUser) {
      // Update existing
      setUsers(prev => prev.map(u => u.id === userData.id ? userData : u));
      onShowToast('User profile updated successfully.', 'success');
    } else {
      // Add new
      setUsers(prev => [userData, ...prev]);
      onShowToast('New user added to directory.', 'success');
    }
    setIsModalOpen(false);
  };

  const handleAction = (action: 'Call' | 'SMS', user: User) => {
    onShowToast(`${action} initiated to ${user.name} (${user.phone})`, 'success');
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <UserFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveUser}
        initialData={editingUser}
      />

      {selectedIDUser && (
        <IDCardModal
          isOpen={isIDModalOpen}
          onClose={() => setIsIDModalOpen(false)}
          user={selectedIDUser}
        />
      )}

      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Directory</h2>
          <p className="text-gray-500 dark:text-gray-400">Manage registered veterinary officers and community herdsmen.</p>
        </div>
        <button 
          onClick={handleAddUser}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors shadow-sm"
        >
          <i className="fa-solid fa-plus"></i> Add New {activeTab === UserRole.VetOfficer ? 'Officer' : 'Herder'}
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden transition-colors">
        {/* Tabs & Filter */}
        <div className="p-4 border-b border-gray-100 dark:border-slate-700 flex flex-col md:flex-row justify-between gap-4">
            <div className="flex bg-gray-100 dark:bg-slate-700 rounded-lg p-1 w-fit">
                <button 
                    onClick={() => setActiveTab(UserRole.VetOfficer)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === UserRole.VetOfficer ? 'bg-white dark:bg-slate-600 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}
                >
                    <i className="fa-solid fa-user-doctor mr-2"></i> Veterinary Officers
                </button>
                <button 
                    onClick={() => setActiveTab(UserRole.Herder)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === UserRole.Herder ? 'bg-white dark:bg-slate-600 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}
                >
                    <i className="fa-solid fa-cow mr-2"></i> Herders
                </button>
            </div>
            
            <div className="relative">
                <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                <input 
                    type="text" 
                    placeholder="Search by name or location..." 
                    className="pl-10 pr-4 py-2.5 border border-gray-200 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-700 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none w-full md:w-72 transition-colors dark:text-white"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-slate-900/50 border-b dark:border-slate-700">
                    <tr>
                        <th className="px-6 py-4">Name</th>
                        <th className="px-6 py-4">Location</th>
                        <th className="px-6 py-4">Contact</th>
                        {activeTab === UserRole.VetOfficer ? (
                             <th className="px-6 py-4">Assigned LGA</th>
                        ) : (
                             <th className="px-6 py-4">Herd Size</th>
                        )}
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                    {filteredUsers.length > 0 ? (
                        filteredUsers.map(user => (
                            <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div 
                                          className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs cursor-pointer ${activeTab === UserRole.VetOfficer ? 'bg-blue-500' : 'bg-green-600'}`}
                                          onClick={() => onViewProfile(user)}
                                        >
                                            {user.name.split(' ').map(n => n[0]).join('').substring(0,2)}
                                        </div>
                                        <div>
                                            <p 
                                              className="font-semibold text-gray-900 dark:text-gray-100 cursor-pointer hover:text-blue-500"
                                              onClick={() => onViewProfile(user)}
                                            >
                                              {user.name}
                                            </p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{user.role}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                    <i className="fa-solid fa-location-dot text-gray-400 mr-1.5"></i>
                                    {user.location}
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-gray-800 dark:text-gray-200">{user.phone}</p>
                                    {user.email && <p className="text-xs text-blue-500 hover:underline cursor-pointer">{user.email}</p>}
                                </td>
                                <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                    {activeTab === UserRole.VetOfficer ? (
                                        <span className="bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded text-xs font-mono">
                                            {user.assignedLGA}
                                        </span>
                                    ) : (
                                        <span className="font-mono">{user.herdSize?.toLocaleString()} Heads</span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                     <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${user.active ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
                                        <span className="text-gray-600 dark:text-gray-300 text-xs">
                                            {user.active ? 'Active' : 'Offline'}
                                            <span className="text-gray-400 ml-1">({user.lastActive})</span>
                                        </span>
                                     </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button 
                                          onClick={() => onViewProfile(user)}
                                          className="w-8 h-8 rounded-full bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors" title="View Profile">
                                            <i className="fa-solid fa-eye text-xs"></i>
                                        </button>
                                        <button 
                                          onClick={() => handleGenerateID(user)}
                                          className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors" title="Generate ID">
                                            <i className="fa-solid fa-id-card text-xs"></i>
                                        </button>
                                        <button 
                                          onClick={() => handleEditUser(user)}
                                          className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors" title="Edit">
                                            <i className="fa-solid fa-pen text-xs"></i>
                                        </button>
                                        <button 
                                          onClick={() => handleDeleteUser(user.id, user.name)}
                                          className="w-8 h-8 rounded-full bg-red-50 dark:bg-red-900/30 text-red-500 dark:text-red-400 flex items-center justify-center hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors" title="Delete">
                                            <i className="fa-solid fa-trash text-xs"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={6} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                                <i className="fa-solid fa-users-slash text-2xl mb-2 opacity-20"></i>
                                <p>No users found matching your search.</p>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};
