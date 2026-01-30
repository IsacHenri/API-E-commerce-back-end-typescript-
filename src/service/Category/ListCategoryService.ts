import { CategoriesRepositories } from "../../repositories/CategoriesRepositories";
import { getCustomRepository } from "typeorm";

class ListCategoryService{
    async execute(){
        const categoriesRepository = getCustomRepository(CategoriesRepositories);
        
        const categories = categoriesRepository.find();

        return categories;
    }
}
export {ListCategoryService}