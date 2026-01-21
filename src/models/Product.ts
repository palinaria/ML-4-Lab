export interface Product {
    name: string;
    price: number;
    category: string;
    description?: string;
}

export interface ElectronicProduct extends Product {
    warrantyPeriod: number;
}

export interface FurnitureProduct extends Product {
    material: string;
}
