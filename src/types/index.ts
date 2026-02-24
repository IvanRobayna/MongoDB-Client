export interface Producto {
  productId: string;
  productName: string;
  productPrice: number;
  productPicture: string;
  productStock: number;
  type: Type;
}

export interface Type {
  typeId: string;
  typeName: string;
}

export interface Pedido {
  id: string;
  fecha: Date;
  costeTotal: number;
  productos: Producto[];
  user: User;
}

export interface User {
  id: string;
  email: string;
  name: string;
  carrito: Producto[];
  roles: Role[];
}

export interface Role {
  Id: string;
  name: string;
}

export interface ProductoDTO {
  productName: string;
  productPrice: number;
  productStock: number;
  type: string;
}
