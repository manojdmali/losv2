import React from 'react';
import { Type, Mail, Hash, Calendar, List, CheckSquare, Circle, FileText, Upload, Globe, HelpCircle } from 'lucide-react';

const fieldTypes = [
  { type: 'text', label: 'Text Input', icon: Type },
  { type: 'email', label: 'Email', icon: Mail },
  { type: 'number', label: 'Number', icon: Hash },
  { type: 'date', label: 'Date', icon: Calendar },
  { type: 'select', label: 'Dropdown', icon: List },
  { type: 'api-select', label: 'API Dropdown', icon: Globe },
  { type: 'checkbox', label: 'Checkbox', icon: CheckSquare },
  { type: 'radio', label: 'Radio Button', icon: Circle },
  { type: 'textarea', label: 'Text Area', icon: FileText },
  { type: 'file', label: 'File Upload', icon: Upload },
  { type: 'qa', label: 'Q&A Section', icon: HelpCircle },
];

interface FieldPaletteProps {
  onAddField: (type: string) => void;
}

const FieldPalette: React.FC<FieldPaletteProps> = ({ onAddField }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Field Types</h3>
      <div className="grid grid-cols-2 gap-2">
        {fieldTypes.map((field) => (
          <button
            key={field.type}
            onClick={() => onAddField(field.type)}
            className="flex items-center p-3 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
          >
            <field.icon className="h-5 w-5 text-blue-600 mr-3" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">{field.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FieldPalette;