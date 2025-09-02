import React, { useState, useEffect } from 'react';
import { Category, SubCategory } from '../types/category';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

const CategoryMaster: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);
  const [activeTab, setActiveTab] = useState<'categories' | 'subcategories'>('categories');
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Category | SubCategory | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '', categoryId: '', status: 'active' as const });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const savedCategories = localStorage.getItem('categories');
    const savedSubCategories = localStorage.getItem('subCategories');
    
    if (savedCategories) {
      setCategories(JSON.parse(savedCategories));
    } else {
      const defaultCategories: Category[] = [
        { id: 'cat_1', name: 'Loan Products', description: 'All loan related categories', status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 'cat_2', name: 'KYC Documents', description: 'Identity verification categories', status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 'cat_3', name: 'Business Types', description: 'Business classification categories', status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
      ];
      setCategories(defaultCategories);
      localStorage.setItem('categories', JSON.stringify(defaultCategories));
    }

    if (savedSubCategories) {
      setSubCategories(JSON.parse(savedSubCategories));
    } else {
      const defaultSubCategories: SubCategory[] = [
        { id: 'sub_1', name: 'Personal Loan', description: 'Individual personal loans', categoryId: 'cat_1', status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 'sub_2', name: 'Business Loan', description: 'Commercial business loans', categoryId: 'cat_1', status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 'sub_3', name: 'PAN Card', description: 'Permanent Account Number', categoryId: 'cat_2', status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 'sub_4', name: 'Aadhaar Card', description: 'Unique identification document', categoryId: 'cat_2', status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
      ];
      setSubCategories(defaultSubCategories);
      localStorage.setItem('subCategories', JSON.stringify(defaultSubCategories));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (activeTab === 'categories') {
      const newCategory: Category = {
        id: editingItem?.id || `cat_${Date.now()}`,
        name: formData.name,
        description: formData.description,
        status: formData.status,
        createdAt: editingItem?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const updatedCategories = editingItem 
        ? categories.map(cat => cat.id === editingItem.id ? newCategory : cat)
        : [...categories, newCategory];
      
      setCategories(updatedCategories);
      localStorage.setItem('categories', JSON.stringify(updatedCategories));
    } else {
      const newSubCategory: SubCategory = {
        id: editingItem?.id || `sub_${Date.now()}`,
        name: formData.name,
        description: formData.description,
        categoryId: formData.categoryId,
        status: formData.status,
        createdAt: editingItem?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const updatedSubCategories = editingItem 
        ? subCategories.map(sub => sub.id === editingItem.id ? newSubCategory : sub)
        : [...subCategories, newSubCategory];
      
      setSubCategories(updatedSubCategories);
      localStorage.setItem('subCategories', JSON.stringify(updatedSubCategories));
    }

    resetForm();
    toast.success(editingItem ? 'Updated successfully!' : 'Created successfully!');
  };

  const handleEdit = (item: Category | SubCategory) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description || '',
      categoryId: 'categoryId' in item ? item.categoryId : '',
      status: item.status
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      if (activeTab === 'categories') {
        const updatedCategories = categories.filter(cat => cat.id !== id);
        setCategories(updatedCategories);
        localStorage.setItem('categories', JSON.stringify(updatedCategories));
        
        // Also delete related subcategories
        const updatedSubCategories = subCategories.filter(sub => sub.categoryId !== id);
        setSubCategories(updatedSubCategories);
        localStorage.setItem('subCategories', JSON.stringify(updatedSubCategories));
      } else {
        const updatedSubCategories = subCategories.filter(sub => sub.id !== id);
        setSubCategories(updatedSubCategories);
        localStorage.setItem('subCategories', JSON.stringify(updatedSubCategories));
      }
      toast.success('Deleted successfully!');
    }
  };

  const resetForm = () => {
    setFormData({ name: '', description: '', categoryId: '', status: 'active' });
    setEditingItem(null);
    setShowForm(false);
  };

  const getCategoryName = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId)?.name || 'Unknown';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Category Master</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage categories and subcategories</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add {activeTab === 'categories' ? 'Category' : 'Subcategory'}
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('categories')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'categories'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Categories ({categories.length})
          </button>
          <button
            onClick={() => setActiveTab('subcategories')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'subcategories'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Subcategories ({subCategories.length})
          </button>
        </nav>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75" onClick={resetForm}></div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md relative">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                {editingItem ? 'Edit' : 'Add'} {activeTab === 'categories' ? 'Category' : 'Subcategory'}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    rows={3}
                  />
                </div>
                {activeTab === 'subcategories' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                    <select
                      value={formData.categoryId}
                      onChange={(e) => setFormData(prev => ({ ...prev, categoryId: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.filter(cat => cat.status === 'active').map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as 'active' | 'inactive' }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    {editingItem ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Data Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Description</th>
                {activeTab === 'subcategories' && (
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Category</th>
                )}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {(activeTab === 'categories' ? categories : subCategories).map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {item.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                    {item.description || '-'}
                  </td>
                  {activeTab === 'subcategories' && (
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {getCategoryName((item as SubCategory).categoryId)}
                    </td>
                  )}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      item.status === 'active' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {(activeTab === 'categories' ? categories : subCategories).length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">No {activeTab} found. Create your first one!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryMaster;