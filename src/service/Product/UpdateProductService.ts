import { getCustomRepository } from "typeorm";
import { IProductRequest } from "../../Interface/IProductInterface";
import { ProductsRepositories } from "../../repositories/ProductsRepositories";

class UpdateProductService{
    async execute({ id, name, description, price, category}: IProductRequest){
        if (!name){
            throw new Error("Nome incorreto");
        }

        const productsRepository = getCustomRepository(ProductsRepositories);
        const productAlreadyExists = await productsRepository.findOne(id);

        if(!productAlreadyExists){
            throw new Error("Product not exists");
        }

        productAlreadyExists.name = name;
        productAlreadyExists.description = description;
        productAlreadyExists.price = price;
        productAlreadyExists.category = category;

        await productsRepository.update(id, productAlreadyExists);

        var vproduct = {
            id: id,
            name: name,
            description: description,
            price: price,
            category: category,
        };
        return productAlreadyExists;
    }
}

export{UpdateProductService}