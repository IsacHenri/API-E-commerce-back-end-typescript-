import { getCustomRepository } from "typeorm";
import { IProductRequest } from "../../Interface/IProductInterface";
import { ProductsRepositories } from "../../repositories/ProductsRepositories";

class CreateProductService{
    async execute({name,description,price,category}: IProductRequest){
        if (!name){
            throw new Error("Nome incorreto");
        }

        const productsRepository = getCustomRepository(ProductsRepositories);
        const productAlreadyExists = productsRepository.findOne(name);

        if(productAlreadyExists){
            throw new Error("Product already exists")
        }

        const product = productsRepository.create({name,description,price,category});
        await productsRepository.save(product);
        var vproduct = {
            name: name,
            description: description,
            price: price,
            category: category,
        }
        return product;
    }
}

export{CreateProductService}