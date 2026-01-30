import { getCustomRepository } from "typeorm";
import { ProductsRepositories } from "../../repositories/ProductsRepositories";

class ListProductService{
    async execute(){
        const productsRepository = getCustomRepository(ProductsRepositories);
        
        const products = await productsRepository.find();

        const vproducts =[
            {
                "name":"name",
                "description":"description",
                "price":"price",
                "category":"category"
            }
        ];

        return products;
    }
}

export{ListProductService}