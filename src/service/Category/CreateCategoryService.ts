import { ICategoryRequest } from "../../Interface/ICategoryInterface";
import { CategoriesRepositories } from "../../repositories/CategoriesRepositories";
import { getCustomRepository } from "typeorm";

class CreateCategoryService{
    async execute({name, description}: ICategoryRequest){
        if (!name){
            throw new Error("Nome incorreto");
        }
        const categoriesRepository = getCustomRepository(CategoriesRepositories);
        const categoriesAlreadyExists = await categoriesRepository.findOne(name);

        if(categoriesAlreadyExists){
            throw new Error("Category already exists");
        }
        const category = categoriesRepository.create({ name, description});
        await categoriesRepository.save(category);

        return category;
    }
}

export {CreateCategoryService}