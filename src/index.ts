import { ProductBuilder } from './patterns/Builder';
import { PremiumProductFactory, BudgetProductFactory } from './patterns/AbstractFactory';
import { ProductSorter, SortByPriceAscending, SortByPriceDescending, SortByName } from './patterns/Strategy';
import { Product } from './models/Product';

function demonstratePatterns() {
    console.log("--- 1. Паттерн Builder ---");
    const builder = new ProductBuilder();
    const customProduct = builder
        .setName("Custom Laptop")
        .setPrice(1500)
        .setCategory("Computers")
        .setDescription("Built using Builder pattern")
        .build();
    console.log("Создан продукт через Builder:", customProduct);

    console.log("\n--- 2. Паттерн Abstract Factory ---");
    const premiumFactory = new PremiumProductFactory();
    const budgetFactory = new BudgetProductFactory();

    const premiumPhone = premiumFactory.createElectronic("Smartphone", 1000, 24);
    const budgetChair = budgetFactory.createFurniture("Office Chair", 100, "Plastic");

    console.log("Premium Phone:", premiumPhone);
    console.log("Budget Chair:", budgetChair);

    console.log("\n--- 3. Паттерн Strategy ---");
    const products: Product[] = [
        customProduct,
        premiumPhone,
        budgetChair,
        new ProductBuilder().setName("Monitor").setPrice(300).setCategory("Electronics").build()
    ];

    const sorter = new ProductSorter(new SortByPriceAscending());
    
    console.log("Сортировка по цене (возрастание):");
    console.table(sorter.executeSort(products));

    console.log("Сортировка по цене (убывание):");
    sorter.setStrategy(new SortByPriceDescending());
    console.table(sorter.executeSort(products));

    console.log("Сортировка по имени:");
    sorter.setStrategy(new SortByName());
    console.table(sorter.executeSort(products));
}

demonstratePatterns();
