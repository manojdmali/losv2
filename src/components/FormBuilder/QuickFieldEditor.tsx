import React, { useState } from 'react';
import { FormField } from '../../types/form';
import { Edit3, Trash2, Copy, Eye, EyeOff, Settings } from 'lucide-react';

interface QuickFieldEditorProps {
  field: FormField;
  onUpdate: (field: FormField) => void;
  onDelete: () => void;
  onDuplicate: () => void;
}

const QuickFieldEditor: React.FC<QuickFieldEditorProps> = ({ field, onUpdate, onDelete, onDuplicate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  const handleQuickEdit = (key: keyof FormField, value: any) => {
    onUpdate({ ...field, [key]: value });
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">
            {field.type}
          </span>
          {field.required && (
            <span className="px-2 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 text-xs rounded">
              Required
            </span>
          )}
        </div>
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <Edit3 className="h-4 w-4" />
          </button>
          <button
            onClick={onDuplicate}
            className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <Copy className="h-4 w-4" />
          </button>
          <button
            onClick={onDelete}
            className="p-1 text-red-400 hover:text-red-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {isEditing ? (
        <div className="space-y-3">
          <input
            type="text"
            value={field.label}
            onChange={(e) => handleQuickEdit('label', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            placeholder="Field label"
          />
          <input
            type="text"
            value={field.placeholder || ''}
            onChange={(e) => handleQuickEdit('placeholder', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            placeholder="Placeholder text"
          />
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={field.required}
                onChange={(e) => handleQuickEdit('required', e.target.checked)}
                className="mr-2"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">Required</span>
            </label>
            {(field.type === 'select' || field.type === 'radio') && (
              <button
                onClick={() => setShowOptions(!showOptions)}
                className="flex items-center text-sm text-blue-600 hover:text-blue-700"
              >
                {showOptions ? <EyeOff className="h-4 w-4 mr-1" /> : <Eye className="h-4 w-4 mr-1" />}
                Options
              </button>
            )}
          </div>
          {showOptions && (field.type === 'select' || field.type === 'radio') && (
            <textarea
              value={field.options?.join('\n') || ''}
              onChange={(e) => handleQuickEdit('options', e.target.value.split('\n').filter(o => o.trim()))}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              rows={3}
              placeholder="Enter options (one per line)"
            />
          )}
          
          {field.type === 'api-select' && (
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                API URL
              </label>
              <input
                type="text"
                value={field.apiUrl || ''}
                onChange={(e) => handleQuickEdit('apiUrl', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                placeholder="https://api.example.com/states"
              />
            </div>
          )}
          
          {field.type === 'qa' && (
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Q&A Type
              </label>
              <select
                value={field.qaType || 'single'}
                onChange={(e) => handleQuickEdit('qaType', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              >
                <option value="single">Single Answer</option>
                <option value="multiple">Multiple Choice</option>
              </select>
            </div>
          )}
          
          <div className="mt-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Regex Validation
            </label>
            <input
              type="text"
              value={field.validation?.pattern || ''}
              onChange={(e) => handleQuickEdit('validation', { ...field.validation, pattern: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              placeholder="^[0-9]{10}$ (for 10 digit phone)"
            />
          </div>
          
          <div className="mt-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Conditional Logic (Show if field equals value)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={field.conditionalLogic?.showIf || ''}
                onChange={(e) => handleQuickEdit('conditionalLogic', { ...field.conditionalLogic, showIf: e.target.value })}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                placeholder="Field ID"
              />
              <input
                type="text"
                value={field.conditionalLogic?.value || ''}
                onChange={(e) => handleQuickEdit('conditionalLogic', { ...field.conditionalLogic, value: e.target.value })}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                placeholder="Value"
              />
            </div>
          </div>
        </div>
      ) : (
        <div>
          <h4 className="font-medium text-gray-900 dark:text-white">{field.label}</h4>
          {field.placeholder && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{field.placeholder}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default QuickFieldEditor;