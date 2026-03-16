// src/models/Product.ts

export type ProductCategory = "fg" | "tf" | "ic" | "accessories";
export type ProductStatus  = "new" | "hot" | "sale";
export type ProductBrand   = "nike" | "adidas" | "puma" | "mizuno" | "nms";

export interface Product {
  brand_id: any;
  image: any;
  _id?: string;       // MongoDB sử dụng _id
  id? : string;
  img       : string;
  badge     : string | null;
  name     : string;
  price     : number;
  oldPrice  : number | null;
  brand     : ProductBrand;
  category  : ProductCategory;
  status    : ProductStatus;
  isVisible?: boolean;
}
