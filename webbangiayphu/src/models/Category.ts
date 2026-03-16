// src/models/Category.ts

export interface Category {
  icon: any;
  color: any;
  // Backend gửi '_id' (của MongoDB) và 'id' (fg, tf...), ta khai báo cả 2 cho chắc
  _id?: string; 
  id: string;   
  
  // Quan trọng: Phải khớp với Backend (name, image)
  name: string; 
  image: string;
}

export interface CategoryPageConfig {
  title: string;
  breadcrumb: string;
}