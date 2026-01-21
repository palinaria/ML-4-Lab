import { Product } from '../models/Product';

export class ProductBuilder {
    private product: Partial<Product> = {};//поле доступно только внтури билдера и не все поля обязательны.так как собираем продукт по очередм.сначала имя и тд

    setName(name: string): this {
        this.product.name = name;//this.product = внтуренний объект,который мы собираем по частям
        return this;
    }

    setPrice(price: number): this {
        this.product.price = price;
        return this;
    }

    setCategory(category: string): this {
        this.product.category = category;
        return this;
    }

    setDescription(description: string): this {
        this.product.description = description;
        return this;
    }

    build(): Product {
        if (!this.product.name || !this.product.price || !this.product.category) {
            throw new Error("Missing required product fields");
        }
        return this.product as Product;
    }
}
