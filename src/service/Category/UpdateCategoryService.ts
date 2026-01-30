import { ICategoryRequest } from "../../Interface/ICategoryInterface";
import { CategoriesRepositories } from "../../repositories/CategoriesRepositories";
import { getCustomRepository } from "typeorm";

class UpdateCategoryService{
    async execute({id, name, description}: ICategoryRequest){
        if (!name){
            throw new Error("Nome incorreto");
        }
        const categoriesRepository = getCustomRepository(CategoriesRepositories);
        const categoriesAlreadyExists = await categoriesRepository.findOne({id});

        if(!categoriesAlreadyExists){
            throw new Error("Category not exists");
        }

        categoriesAlreadyExists.name = name;
        categoriesAlreadyExists.description = description;
        categoriesAlreadyExists.updated_at = new Date();

        return await categoriesRepository.update(id,categoriesAlreadyExists);
    }
}
export {UpdateCategoryService}