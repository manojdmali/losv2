export interface FormField {
  id: string;
  type: 'text' | 'email' | 'number' | 'select' | 'checkbox' | 'radio' | 'textarea' | 'date' | 'file' | 'api-select' | 'qa';
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
  apiUrl?: string;
  acceptedFiles?: string;
  conditionalLogic?: {
    showIf: string;
    value: string;
  };
  qaType?: 'single' | 'multiple';
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
}

export interface FormSchema {
  id: string;
  title: string;
  description?: string;
  fields: FormField[];
  categoryId?: string;
  subCategoryId?: string;
  createdAt: string;
  updatedAt: string;
}