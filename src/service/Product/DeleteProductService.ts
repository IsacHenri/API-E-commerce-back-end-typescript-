import { getCustomRepository } from "typeorm";
import { IProductRequest } from "../../Interface/IProductInterface";
import { ProductsRepositories } from "../../repositories/ProductsRepositories";

class DeleteProductService{
    async execute(id: string){
        const productsRepository = getCustomRepository(ProductsRepositories);
        const productAlreadyExists = productsRepository.findOne({id});

        if(!productAlreadyExists){
            throw new Error("Product not exists");
        }

        await productsRepository.delete(id);

        var msg = {
            message:"Produto excluido com sucesso"
        }
        return msg;
    }
}

export{DeleteProductService}