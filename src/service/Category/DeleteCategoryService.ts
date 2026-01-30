import { CategoriesRepositories } from "../../repositories/CategoriesRepositories";
import { getCustomRepository } from "typeorm";

class DeleteCategoryService{
    async execute(id: string){
        const categoriesRepository = getCustomRepository(CategoriesRepositories);
        const categoriesAlreadyExists = await categoriesRepository.findOne(id);

        if(!categoriesAlreadyExists){
            throw new Error("Category NOT exists");
        }
        await categoriesRepository.delete(id);
        var msg = {
            message:"Category de id: " + id + " excluido com sucesso"
        };
        return msg;
    }
}

export {DeleteCategoryService}