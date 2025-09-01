import React, { useState } from 'react';
import { FormSchema } from '../../types/form';
import { Code, Import, Copy } from 'lucide-react';
import toast from 'react-hot-toast';

interface JSONEditorProps {
  schema: FormSchema;
  onImport: (schema: FormSchema) => void;
}

const JSONEditor: React.FC<JSONEditorProps> = ({ schema, onImport }) => {
  const [jsonText, setJsonText] = useState(JSON.stringify(schema, null, 2));
  const [isEditing, setIsEditing] = useState(false);

  const handleImport = () => {
    try {
      const parsed = JSON.parse(jsonText);
      onImport(parsed);
      setIsEditing(false);
      toast.success('JSON imported successfully!');
    } catch (error) {
      toast.error('Invalid JSON format');
    }
  };

  const copyJSON = () => {
    navigator.clipboard.writeText(jsonText);
    toast.success('JSON copied to clipboard!');
  };

  React.useEffect(() => {
    if (!isEditing) {
      setJsonText(JSON.stringify(schema, null, 2));
    }
  }, [schema, isEditing]);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center">
          <Code className="h-5 w-5 text-gray-600 dark:text-gray-400 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">JSON Schema</h3>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={copyJSON}
            className="p-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            <Copy className="h-4 w-4" />
          </button>
          {isEditing ? (
            <button
              onClick={handleImport}
              className="flex items-center px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
            >
              <Import className="h-4 w-4 mr-1" />
              Import
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
            >
              Edit
            </button>
          )}
        </div>
      </div>
      <div className="flex-1 p-4">
        <textarea
          value={jsonText}
          onChange={(e) => setJsonText(e.target.value)}
          readOnly={!isEditing}
          className="w-full h-full font-mono text-sm bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded p-3 resize-none"
          style={{ fontFamily: 'Monaco, Consolas, monospace' }}
        />
      </div>
    </div>
  );
};

export default JSONEditor;