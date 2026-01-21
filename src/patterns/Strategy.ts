import { Product } from '../models/Product';

export interface SortStrategy { //каждый должен иметь метод sort
    sort(products: Product[]): Product[];//принимает массив продуктов и возвр отсортированн
}

export class SortByPriceAscending implements SortStrategy {
    sort(products: Product[]): Product[] {
        return [...products].sort((a, b) => a.price - b.price);
    }
}

export class SortByPriceDescending implements SortStrategy {
    sort(products: Product[]): Product[] {
        return [...products].sort((a, b) => b.price - a.price);//копия массива
    }
}

export class SortByName implements SortStrategy {
    sort(products: Product[]): Product[] {
        return [...products].sort((a, b) => a.name.localeCompare(b.name));
    }
}

export class ProductSorter { //хранит выбранную стратегию
    private strategy: SortStrategy; // в strategy хранится выбранный способ сортировки

    constructor(strategy: SortStrategy) { //запускается при new ProductSorter()
        this.strategy = strategy;//подставляю любой класс из sortStrategy
    }

    setStrategy(strategy: SortStrategy) { //Это метод для смены стратегии
        this.strategy = strategy;
    }

    executeSort(products: Product[]): Product[] {
        return this.strategy.sort(products);//Возьми текущую стратегию и попроси её отсортировать продукты
    }
}
