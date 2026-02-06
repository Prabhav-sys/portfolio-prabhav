import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, X, BookOpen } from 'lucide-react';

interface NotebookEntry {
  id: number;
  title: string;
  category: string;
  date: string;
  preview: string;
  tags: string[];
  mood: string;
  content?: string;
}

interface AdminPanelProps {
  entries: NotebookEntry[];
  onAddEntry: (entry: Omit<NotebookEntry, 'id'>) => void;
  onEditEntry: (id: number, entry: Partial<NotebookEntry>) => void;
  onDeleteEntry: (id: number) => void;
}

export default function AdminPanel({ entries, onAddEntry, onEditEntry, onDeleteEntry }: AdminPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [editingEntry, setEditingEntry] = useState<NotebookEntry | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: 'thoughts',
    preview: '',
    tags: '',
    mood: '💭',
    content: ''
  });

  const categories = [
    { id: 'code', name: 'Code & Tech' },
    { id: 'thoughts', name: 'Thoughts' },
    { id: 'life', name: 'Life & Growth' },
    { id: 'ideas', name: 'Random Ideas' }
  ];

  const moods = ['💭', '🚀', '🧠', '☕', '💡', '🔮', '✨', '❤️', '🌟', '🎯'];

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '1728@Jordan??') {
      setIsAuthenticated(true);
      setShowPasswordPrompt(false);
      setIsOpen(true);
      setPassword('');
      setPasswordError('');
    } else {
      setPasswordError('Incorrect password. Please try again.');
      setPassword('');
    }
  };

  const handleAdminButtonClick = () => {
    if (!isAuthenticated) {
      setShowPasswordPrompt(true);
    } else {
      setIsOpen(true);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsCreating(false);
    setEditingEntry(null);
    setFormData({
      title: '',
      category: 'thoughts',
      preview: '',
      tags: '',
      mood: '💭',
      content: ''
    });
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const entryData = {
      title: formData.title,
      category: formData.category,
      date: new Date().toISOString().split('T')[0],
      preview: formData.preview,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      mood: formData.mood,
      content: formData.content
    };

    if (editingEntry) {
      onEditEntry(editingEntry.id, entryData);
      setEditingEntry(null);
    } else {
      onAddEntry(entryData);
    }

    setFormData({
      title: '',
      category: 'thoughts',
      preview: '',
      tags: '',
      mood: '💭',
      content: ''
    });
    setIsCreating(false);
  };

  const startEdit = (entry: NotebookEntry) => {
    setEditingEntry(entry);
    setFormData({
      title: entry.title,
      category: entry.category,
      preview: entry.preview,
      tags: entry.tags.join(', '),
      mood: entry.mood,
      content: entry.content || ''
    });
    setIsCreating(true);
  };

  const cancelEdit = () => {
    setEditingEntry(null);
    setIsCreating(false);
    setFormData({
      title: '',
      category: 'thoughts',
      preview: '',
      tags: '',
      mood: '💭',
      content: ''
    });
  };

  // Password Prompt Modal
  if (showPasswordPrompt) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-gray-900 rounded-xl p-8 max-w-md w-full border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Admin Access</h2>
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Enter Admin Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                placeholder="Enter password..."
                autoFocus
              />
              {passwordError && (
                <p className="text-red-400 text-sm mt-2">{passwordError}</p>
              )}
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-lg transition-colors"
              >
                Access Admin
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowPasswordPrompt(false);
                  setPassword('');
                  setPasswordError('');
                }}
                className="flex-1 bg-gray-600 hover:bg-gray-500 text-white py-2 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }
  if (!isOpen) {
    return (
      <button
        onClick={handleAdminButtonClick}
        className="fixed bottom-4 left-4 bg-purple-600 hover:bg-purple-500 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50"
        title="Admin Panel"
      >
        <Edit size={20} />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <BookOpen className="text-purple-400" size={24} />
            <h2 className="text-xl font-bold text-white">Admin Panel</h2>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex h-[calc(90vh-80px)]">
          {/* Sidebar */}
          <div className="w-1/3 border-r border-gray-700 p-4 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Entries</h3>
              <button
                onClick={() => setIsCreating(true)}
                className="bg-blue-600 hover:bg-blue-500 text-white p-2 rounded-lg transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
            
            <div className="space-y-2">
              {entries.map(entry => (
                <div
                  key={entry.id}
                  className="bg-gray-800 p-3 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg">{entry.mood}</span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => startEdit(entry)}
                        className="text-blue-400 hover:text-blue-300 p-1"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => onDeleteEntry(entry.id)}
                        className="text-red-400 hover:text-red-300 p-1"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <h4 className="text-white font-medium text-sm mb-1 line-clamp-2">
                    {entry.title}
                  </h4>
                  <p className="text-gray-400 text-xs">{entry.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {isCreating ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-semibold text-white mb-4">
                  {editingEntry ? 'Edit Entry' : 'Create New Entry'}
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    >
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Mood
                    </label>
                    <select
                      name="mood"
                      value={formData.mood}
                      onChange={handleInputChange}
                      className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    >
                      {moods.map(mood => (
                        <option key={mood} value={mood}>{mood}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Tags (comma separated)
                    </label>
                    <input
                      type="text"
                      name="tags"
                      value={formData.tags}
                      onChange={handleInputChange}
                      placeholder="React, JavaScript, Life"
                      className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Preview
                  </label>
                  <textarea
                    name="preview"
                    value={formData.preview}
                    onChange={handleInputChange}
                    required
                    rows={3}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Full Content (Optional)
                  </label>
                  <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleInputChange}
                    rows={8}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Save size={16} />
                    {editingEntry ? 'Update' : 'Create'}
                  </button>
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="bg-gray-600 hover:bg-gray-500 text-white px-6 py-2 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center text-gray-400 py-12">
                <BookOpen size={48} className="mx-auto mb-4 opacity-50" />
                <p>Select an entry to edit or create a new one</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}