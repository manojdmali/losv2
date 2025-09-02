import React, { useState, useEffect } from 'react';
import { FormSchema, FormField } from '../types/form';
import FormPreview from '../components/FormBuilder/FormPreview';
import JSONEditor from '../components/FormBuilder/JSONEditor';
import Templates from '../components/FormBuilder/Templates';
import { Save, Download, Eye, EyeOff, Share2, Undo, Redo, Maximize, Minimize, Code, FileText, Palette, Copy, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const FormBuilder: React.FC = () => {
  const [schema, setSchema] = useState<FormSchema>({
    id: '',
    title: 'Untitled Form',
    description: '',
    fields: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  const [showPreview, setShowPreview] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [leftPanel, setLeftPanel] = useState<'fields' | 'templates' | 'json'>('fields');
  const [history, setHistory] = useState<FormSchema[]>([schema]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [expandedField, setExpandedField] = useState<string | null>(null);
  const [availableSubCategories, setAvailableSubCategories] = useState<any[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (schema.categoryId) {
      const subCategories = JSON.parse(localStorage.getItem('subCategories') || '[]')
        .filter((sc: any) => sc.categoryId === schema.categoryId);
      setAvailableSubCategories(subCategories);
    } else {
      setAvailableSubCategories([]);
    }
  }, [schema.categoryId, refreshKey]);

  const saveToHistory = (newSchema: FormSchema) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newSchema);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const addField = (type: string) => {
    const newField: FormField = {
      id: `field_${Date.now()}`,
      type: type as FormField['type'],
      label: `${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
      required: false,
      ...(type === 'select' || type === 'radio' ? { options: ['Option 1', 'Option 2'] } : {})
    };
    const newSchema = {
      ...schema,
      fields: [...schema.fields, newField],
      updatedAt: new Date().toISOString()
    };
    setSchema(newSchema);
    saveToHistory(newSchema);
  };

  const updateField = (index: number, field: FormField) => {
    const newSchema = {
      ...schema,
      fields: schema.fields.map((f, i) => i === index ? field : f),
      updatedAt: new Date().toISOString()
    };
    setSchema(newSchema);
    saveToHistory(newSchema);
  };

  const deleteField = (index: number) => {
    const newSchema = {
      ...schema,
      fields: schema.fields.filter((_, i) => i !== index),
      updatedAt: new Date().toISOString()
    };
    setSchema(newSchema);
    saveToHistory(newSchema);
  };

  const duplicateField = (index: number) => {
    const fieldToDuplicate = schema.fields[index];
    const newField = {
      ...fieldToDuplicate,
      id: `field_${Date.now()}`,
      label: `${fieldToDuplicate.label} (Copy)`
    };
    const newSchema = {
      ...schema,
      fields: [...schema.fields.slice(0, index + 1), newField, ...schema.fields.slice(index + 1)],
      updatedAt: new Date().toISOString()
    };
    setSchema(newSchema);
    saveToHistory(newSchema);
  };

  const selectTemplate = (template: FormSchema) => {
    const newSchema = {
      ...template,
      id: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setSchema(newSchema);
    saveToHistory(newSchema);
    toast.success('Template loaded successfully!');
  };

  const importJSON = (importedSchema: FormSchema) => {
    setSchema(importedSchema);
    saveToHistory(importedSchema);
  };

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setSchema(history[historyIndex - 1]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setSchema(history[historyIndex + 1]);
    }
  };

  const saveForm = () => {
    const formId = schema.id || `form_${Date.now()}`;
    const updatedSchema = { ...schema, id: formId };
    localStorage.setItem(`form_${formId}`, JSON.stringify(updatedSchema));
    setSchema(updatedSchema);
    toast.success('Form saved successfully!');
  };

  const shareForm = () => {
    if (!schema.id) {
      toast.error('Please save the form first');
      return;
    }
    const shareUrl = `${window.location.origin}/client-form?id=${schema.id}`;
    navigator.clipboard.writeText(shareUrl);
    toast.success('Share link copied to clipboard!');
  };

  const exportJSON = () => {
    const dataStr = JSON.stringify(schema, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${schema.title.replace(/\s+/g, '_')}.json`;
    link.click();
    toast.success('Form exported!');
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
    setIsFullscreen(!isFullscreen);
  };

  const containerClass = isFullscreen 
    ? "fixed inset-0 z-50 bg-gray-50 dark:bg-gray-900" 
    : "h-screen bg-gray-50 dark:bg-gray-900";

  return (
    <div className={`${containerClass} flex flex-col`}>
      {/* Compact Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-2 flex-shrink-0">
        <div className="flex items-center justify-between">
          <input
            type="text"
            value={schema.title}
            onChange={(e) => setSchema(prev => ({ ...prev, title: e.target.value }))}
            className="text-lg font-bold bg-transparent border-none outline-none text-gray-900 dark:text-white flex-1 mr-4"
          />
          <div className="flex items-center space-x-1">
            <button onClick={undo} disabled={historyIndex === 0} className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50" title="Undo">
              <Undo className="h-4 w-4" />
            </button>
            <button onClick={redo} disabled={historyIndex === history.length - 1} className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50" title="Redo">
              <Redo className="h-4 w-4" />
            </button>
            <button onClick={toggleFullscreen} className="p-1 text-gray-600 hover:text-gray-900" title={isFullscreen ? "Exit" : "Fullscreen"}>
              {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
            </button>
            <button onClick={() => setShowPreview(!showPreview)} className="p-1 text-gray-600 hover:text-gray-900" title="Preview">
              {showPreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
            <button onClick={shareForm} className="px-2 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700">
              <Share2 className="h-3 w-3" />
            </button>
            <button onClick={saveForm} className="px-2 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
              <Save className="h-3 w-3" />
            </button>
            <button onClick={exportJSON} className="px-2 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700">
              <Download className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel */}
        <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
          {/* Tabs */}
          <div className="flex border-b border-gray-200 dark:border-gray-700">
            <button onClick={() => setLeftPanel('fields')} className={`flex-1 px-4 py-3 text-sm font-medium ${leftPanel === 'fields' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-900'}`}>
              <Palette className="h-4 w-4 mr-2 inline" />
              Fields
            </button>
            <button onClick={() => setLeftPanel('templates')} className={`flex-1 px-4 py-3 text-sm font-medium ${leftPanel === 'templates' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-900'}`}>
              <FileText className="h-4 w-4 mr-2 inline" />
              Templates
            </button>
            <button onClick={() => setLeftPanel('json')} className={`flex-1 px-4 py-3 text-sm font-medium ${leftPanel === 'json' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-900'}`}>
              <Code className="h-4 w-4 mr-2 inline" />
              JSON
            </button>
          </div>

          {/* Panel Content */}
          <div className="flex-1 overflow-hidden">
            {leftPanel === 'fields' && (
              <div className="p-4 h-full overflow-y-auto">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Field Types</h3>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {[
                    { type: 'text', label: 'Text Input', icon: '📝' },
                    { type: 'email', label: 'Email', icon: '📧' },
                    { type: 'number', label: 'Number', icon: '🔢' },
                    { type: 'date', label: 'Date', icon: '📅' },
                    { type: 'select', label: 'Dropdown', icon: '📋' },
                    { type: 'radio', label: 'Radio', icon: '⚪' },
                    { type: 'checkbox', label: 'Checkbox', icon: '☑️' },
                    { type: 'textarea', label: 'Text Area', icon: '📄' },
                    { type: 'file', label: 'File Upload', icon: '📎' },
                    { type: 'api-select', label: 'API Select', icon: '🌐' },
                    { type: 'qa', label: 'Q&A Section', icon: '❓' }
                  ].map((field) => (
                    <button
                      key={field.type}
                      onClick={() => addField(field.type)}
                      className="p-3 text-xs border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 transition-all flex flex-col items-center space-y-1"
                    >
                      <span className="text-xl">{field.icon}</span>
                      <span className="text-center leading-tight">{field.label}</span>
                    </button>
                  ))}
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Category
                    </label>
                    <select
                      value={schema.categoryId || ''}
                      onChange={(e) => {
                        const categoryId = e.target.value || undefined;
                        setSchema(prev => ({ 
                          ...prev, 
                          categoryId,
                          subCategoryId: undefined
                        }));
                        setRefreshKey(prev => prev + 1);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                    >
                      <option value="">Select Category</option>
                      {JSON.parse(localStorage.getItem('categories') || '[]').filter((c: any) => c.status === 'active').map((category: any) => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                      ))}
                    </select>
                  </div>
                  {schema.categoryId && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Sub Category
                      </label>
                      <select
                        value={schema.subCategoryId || ''}
                        onChange={(e) => setSchema(prev => ({ ...prev, subCategoryId: e.target.value || undefined }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                      >
                        <option value="">Select Sub Category</option>
                        {availableSubCategories.map((subCategory: any) => (
                          <option key={subCategory.id} value={subCategory.id}>{subCategory.name}</option>
                        ))}
                      </select>
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Form Description
                    </label>
                    <textarea
                      value={schema.description}
                      onChange={(e) => setSchema(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                      rows={3}
                      placeholder="Add a description for your form..."
                    />
                  </div>
                </div>
              </div>
            )}
            {leftPanel === 'templates' && <Templates onSelectTemplate={selectTemplate} />}
            {leftPanel === 'json' && <JSONEditor schema={schema} onImport={importJSON} />}
          </div>
        </div>

        {/* Center Panel - Form Builder */}
        <div className="flex-1 p-6 overflow-y-auto bg-gray-50 dark:bg-gray-900">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {schema.fields.map((field, index) => (
                <div key={field.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3 flex-1">
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-md font-medium">
                        {field.type}
                      </span>
                      <input
                        type="text"
                        value={field.label}
                        onChange={(e) => updateField(index, { ...field, label: e.target.value })}
                        className="text-lg font-semibold bg-transparent border-none outline-none flex-1 text-gray-900 dark:text-white"
                        placeholder="Enter field label"
                      />
                      {field.required && (
                        <span className="px-2 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 text-xs rounded-md">
                          Required
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => duplicateField(index)} 
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md transition-colors" 
                        title="Duplicate Field"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => deleteField(index)} 
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors" 
                        title="Delete Field"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Placeholder Text
                      </label>
                      <input
                        type="text"
                        value={field.placeholder || ''}
                        onChange={(e) => updateField(index, { ...field, placeholder: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                        placeholder="Enter placeholder text"
                      />
                    </div>
                    <div className="flex items-center space-x-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={field.required}
                          onChange={(e) => updateField(index, { ...field, required: e.target.checked })}
                          className="mr-2 h-4 w-4 text-blue-600 rounded"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">Required Field</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {(field.type === 'select' || field.type === 'radio') && (
                      <button
                        onClick={() => setExpandedField(expandedField === `${index}_options` ? null : `${index}_options`)}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-md text-sm hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                      >
                        📋 Configure Options
                      </button>
                    )}
                    {field.type === 'api-select' && (
                      <button
                        onClick={() => setExpandedField(expandedField === `${index}_api` ? null : `${index}_api`)}
                        className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-md text-sm hover:bg-green-200 dark:hover:bg-green-800 transition-colors"
                      >
                        🌐 Set API URL
                      </button>
                    )}
                    {(field.type === 'text' || field.type === 'email') && (
                      <button
                        onClick={() => setExpandedField(expandedField === `${index}_validation` ? null : `${index}_validation`)}
                        className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-md text-sm hover:bg-purple-200 dark:hover:bg-purple-800 transition-colors"
                      >
                        🔍 Add Validation
                      </button>
                    )}
                    <button
                      onClick={() => setExpandedField(expandedField === `${index}_logic` ? null : `${index}_logic`)}
                      className="px-3 py-1 bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 rounded-md text-sm hover:bg-orange-200 dark:hover:bg-orange-800 transition-colors"
                    >
                      ⚡ {field.conditionalLogic ? 'Edit Logic' : 'Add Logic'}
                    </button>
                  </div>
                  
                  {/* Inline Configuration Panels */}
                  {expandedField === `${index}_options` && (field.type === 'select' || field.type === 'radio') && (
                    <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-200 mb-2">Configure Options</h4>
                      <textarea
                        value={field.options?.join('\n') || ''}
                        onChange={(e) => updateField(index, { ...field, options: e.target.value.split('\n').filter(o => o.trim()) })}
                        className="w-full px-3 py-2 border border-blue-300 dark:border-blue-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                        rows={4}
                        placeholder="Enter each option on a new line\nOption 1\nOption 2\nOption 3"
                      />
                      <div className="flex justify-end mt-2">
                        <button
                          onClick={() => setExpandedField(null)}
                          className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  )}
                  
                  {expandedField === `${index}_api` && field.type === 'api-select' && (
                    <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                      <h4 className="text-sm font-semibold text-green-800 dark:text-green-200 mb-2">API Configuration</h4>
                      <input
                        type="text"
                        value={field.apiUrl || ''}
                        onChange={(e) => updateField(index, { ...field, apiUrl: e.target.value })}
                        className="w-full px-3 py-2 border border-green-300 dark:border-green-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                        placeholder="https://api.example.com/states"
                      />
                      <p className="text-xs text-green-600 dark:text-green-400 mt-1">Enter the API endpoint URL that returns an array of options</p>
                      <div className="flex justify-end mt-2">
                        <button
                          onClick={() => setExpandedField(null)}
                          className="px-3 py-1 bg-green-600 text-white rounded-md text-sm hover:bg-green-700 transition-colors"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  )}
                  
                  {expandedField === `${index}_validation` && (field.type === 'text' || field.type === 'email') && (
                    <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                      <h4 className="text-sm font-semibold text-purple-800 dark:text-purple-200 mb-2">Validation Pattern</h4>
                      <input
                        type="text"
                        value={field.validation?.pattern || ''}
                        onChange={(e) => updateField(index, { ...field, validation: { ...field.validation, pattern: e.target.value || undefined } })}
                        className="w-full px-3 py-2 border border-purple-300 dark:border-purple-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                        placeholder="^[0-9]{10}$ (for 10-digit phone number)"
                      />
                      <div className="mt-2 text-xs text-purple-600 dark:text-purple-400">
                        <p>Common patterns:</p>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                          <li>Phone: ^[0-9]{10}$</li>
                          <li>Email: ^[^\s@]+@[^\s@]+\.[^\s@]+$</li>
                          <li>Name: ^[a-zA-Z\s]{2,50}$</li>
                        </ul>
                      </div>
                      <div className="flex justify-end mt-2">
                        <button
                          onClick={() => setExpandedField(null)}
                          className="px-3 py-1 bg-purple-600 text-white rounded-md text-sm hover:bg-purple-700 transition-colors"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  )}
                  
                  {expandedField === `${index}_logic` && (
                    <div className="mt-4 p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg">
                      <h4 className="text-sm font-semibold text-orange-800 dark:text-orange-200 mb-2">Conditional Logic</h4>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-orange-700 dark:text-orange-300 mb-1">Show if field ID:</label>
                          <input
                            type="text"
                            value={field.conditionalLogic?.showIf || ''}
                            onChange={(e) => updateField(index, { ...field, conditionalLogic: { ...field.conditionalLogic, showIf: e.target.value, value: field.conditionalLogic?.value || '' } })}
                            className="w-full px-2 py-1 border border-orange-300 dark:border-orange-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                            placeholder="field_123"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-orange-700 dark:text-orange-300 mb-1">Equals value:</label>
                          <input
                            type="text"
                            value={field.conditionalLogic?.value || ''}
                            onChange={(e) => updateField(index, { ...field, conditionalLogic: { ...field.conditionalLogic, showIf: field.conditionalLogic?.showIf || '', value: e.target.value } })}
                            className="w-full px-2 py-1 border border-orange-300 dark:border-orange-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                            placeholder="Yes"
                          />
                        </div>
                      </div>
                      <div className="flex justify-between mt-3">
                        <button
                          onClick={() => {
                            updateField(index, { ...field, conditionalLogic: undefined });
                            setExpandedField(null);
                          }}
                          className="px-3 py-1 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-md text-sm hover:bg-red-200 dark:hover:bg-red-800 transition-colors"
                        >
                          Remove Logic
                        </button>
                        <button
                          onClick={() => setExpandedField(null)}
                          className="px-3 py-1 bg-orange-600 text-white rounded-md text-sm hover:bg-orange-700 transition-colors"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  )}
                  
                  {field.conditionalLogic?.showIf && (
                    <div className="mt-3 p-2 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-md">
                      <span className="text-sm text-orange-800 dark:text-orange-200">
                        📋 Show when <strong>{field.conditionalLogic.showIf}</strong> equals <strong>{field.conditionalLogic.value}</strong>
                      </span>
                    </div>
                  )}
                </div>
              ))}
              {schema.fields.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📝</div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Start Building Your Form</h3>
                  <p className="text-gray-500 dark:text-gray-400">Click on a field type from the left panel to add it to your form</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Preview Panel */}
        {showPreview && (
          <div className="w-96 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 p-4 overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Eye className="h-5 w-5 mr-2" />
              Live Preview
            </h3>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
              <FormPreview schema={schema} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FormBuilder;