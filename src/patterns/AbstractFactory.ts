import { ElectronicProduct, FurnitureProduct } from '../models/Product';

export interface ProductFactory  {  //абстракция
    createElectronic(name: string, price: number, warranty: number): ElectronicProduct;
    createFurniture(name: string, price: number, material: string): FurnitureProduct;
}

export class PremiumProductFactory implements ProductFactory {
    createElectronic(name: string, price: number, warranty: number): ElectronicProduct {
        return {
            name: `Premium ${name}`,
            price: price * 1.2,//премиум пусть будет дороже на 20%
            category: 'Electronics',
            warrantyPeriod: warranty + 12,
            description: 'High-end premium electronic device'
        };
    }

    createFurniture(name: string, price: number, material: string): FurnitureProduct {
        return {
            name: `Premium ${name}`,
            price: price * 1.5,
            category: 'Furniture',
            material: `Luxury ${material}`,
            description: 'Handcrafted premium furniture'
        };
    }
}

export class BudgetProductFactory implements ProductFactory {
    createElectronic(name: string, price: number, warranty: number): ElectronicProduct {
        return {
            name: `Budget ${name}`,
            price: price * 0.8,
            category: 'Electronics',
            warrantyPeriod: warranty,
            description: 'Affordable electronic device'
        };
    }

    createFurniture(name: string, price: number, material: string): FurnitureProduct {
        return {
            name: `Budget ${name}`,
            price: price * 0.7,
            category: 'Furniture',
            material: material,
            description: 'Simple and functional furniture'
        };
    }
}
