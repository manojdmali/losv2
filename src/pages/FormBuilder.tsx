import React, { useState } from 'react';
import { FormSchema, FormField } from '../types/form';
import FieldPalette from '../components/FormBuilder/FieldPalette';
import QuickFieldEditor from '../components/FormBuilder/QuickFieldEditor';
import FormPreview from '../components/FormBuilder/FormPreview';
import JSONEditor from '../components/FormBuilder/JSONEditor';
import Templates from '../components/FormBuilder/Templates';
import { Save, Download, Eye, EyeOff, Share2, Undo, Redo, Maximize, Minimize, Code, FileText, Palette } from 'lucide-react';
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
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <input
              type="text"
              value={schema.title}
              onChange={(e) => setSchema(prev => ({ ...prev, title: e.target.value }))}
              className="text-xl font-bold bg-transparent border-none outline-none text-gray-900 dark:text-white min-w-0"
            />
            <div className="flex items-center space-x-2">
              <button
                onClick={undo}
                disabled={historyIndex === 0}
                className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50"
                title="Undo"
              >
                <Undo className="h-4 w-4" />
              </button>
              <button
                onClick={redo}
                disabled={historyIndex === history.length - 1}
                className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50"
                title="Redo"
              >
                <Redo className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={toggleFullscreen}
              className="p-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            >
              {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            >
              {showPreview ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
              Preview
            </button>
            <button
              onClick={shareForm}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </button>
            <button
              onClick={saveForm}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              <Save className="h-4 w-4 mr-2" />
              Save
            </button>
            <button
              onClick={exportJSON}
              className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
            >
              <Download className="h-4 w-4 mr-2" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel */}
        <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
          {/* Panel Tabs */}
          <div className="flex border-b border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setLeftPanel('fields')}
              className={`flex-1 flex items-center justify-center px-4 py-3 text-sm font-medium ${
                leftPanel === 'fields' 
                  ? 'bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-400 border-b-2 border-blue-600' 
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Palette className="h-4 w-4 mr-2" />
              Fields
            </button>
            <button
              onClick={() => setLeftPanel('templates')}
              className={`flex-1 flex items-center justify-center px-4 py-3 text-sm font-medium ${
                leftPanel === 'templates' 
                  ? 'bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-400 border-b-2 border-blue-600' 
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <FileText className="h-4 w-4 mr-2" />
              Templates
            </button>
            <button
              onClick={() => setLeftPanel('json')}
              className={`flex-1 flex items-center justify-center px-4 py-3 text-sm font-medium ${
                leftPanel === 'json' 
                  ? 'bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-400 border-b-2 border-blue-600' 
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Code className="h-4 w-4 mr-2" />
              JSON
            </button>
          </div>

          {/* Panel Content */}
          <div className="flex-1 overflow-hidden">
            {leftPanel === 'fields' && (
              <div className="p-4 h-full overflow-y-auto">
                <FieldPalette onAddField={addField} />
                <div className="mt-6">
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
            )}
            {leftPanel === 'templates' && (
              <Templates onSelectTemplate={selectTemplate} />
            )}
            {leftPanel === 'json' && (
              <JSONEditor schema={schema} onImport={importJSON} />
            )}
          </div>
        </div>

        {/* Center Panel - Form Builder */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-2xl mx-auto">
            <div className="space-y-4">
              {schema.fields.map((field, index) => (
                <QuickFieldEditor
                  key={field.id}
                  field={field}
                  onUpdate={(updatedField) => updateField(index, updatedField)}
                  onDelete={() => deleteField(index)}
                  onDuplicate={() => duplicateField(index)}
                />
              ))}
              {schema.fields.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 dark:text-gray-400 text-lg">
                    Choose a template or click on a field type to get started
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Panel - Preview */}
        {showPreview && (
          <div className="w-96 bg-gray-50 dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700 p-4 overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Live Preview</h3>
            <FormPreview schema={schema} />
          </div>
        )}
      </div>
    </div>
  );
};

export default FormBuilder;