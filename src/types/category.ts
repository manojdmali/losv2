export interface Category {
  id: string;
  name: string;
  description?: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface SubCategory {
  id: string;
  name: string;
  description?: string;
  categoryId: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}