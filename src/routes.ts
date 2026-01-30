import { Router } from "express";
import { CreateUserController } from "./controller/user/CreateUserController";
import { ListUsersController } from "./controller/user/ListUserController";
import { UpdateUserController } from "./controller/user/UpdateUserController";
import { DeleteUserController } from "./controller/user/DeleteUserController";
import { CreateCategoryController } from "./controller/category/CreateCategoryController";
import { DeleteCategoryController } from "./controller/category/DeleteCategoryController";
import { ListCategoryController } from "./controller/category/ListCategoryController";
import { UpdateCategoryController } from "./controller/category/UpdateCategoryController";
import { CreateClientController } from "./controller/client/CreateClientController";
import { DeleteClientController } from "./controller/client/DeleteClientController";
import { ListClientController } from "./controller/client/ListClientController";
import { UpdateClientController } from "./controller/client/UpdateClientController";
import { CreateProductController } from "./controller/product/CreateProductController";
import { DeleteProductController } from "./controller/product/DeleteProductController";
import { ListProductController } from "./controller/product/ListProductController";
import { UpdateProductController } from "./controller/product/UpdateProductController";
import { CreateSalesController } from "./controller/sales/CreateSalesController";
import { DeleteSalesController } from "./controller/sales/DeleteSalesController";
import { ListSalesController } from "./controller/sales/ListSalesController";
import { UpdateSalesController } from "./controller/sales/UpdateSalesController";
import { LoginController } from "./controller/login/LoginController";
import { ensureAuthenticated } from "./midleware/ensureAuthenticated";

// Controller Login
const loginController = new LoginController();

// Controllers de usuários
const createUserController = new CreateUserController();
const listUsersController = new ListUsersController();
const updateUserController = new UpdateUserController();
const deleteUserController = new DeleteUserController();

// Controllers de categorias
const createCategoryController = new CreateCategoryController();
const listCategoryController = new ListCategoryController();
const updateCategoryController = new UpdateCategoryController();
const deleteCategoryController = new DeleteCategoryController();

// Controllers de clientes
const createClientController = new CreateClientController();
const listClientController = new ListClientController();
const updateClientController = new UpdateClientController();
const deleteClientController = new DeleteClientController();

// Controllers de produtos
const createProductController = new CreateProductController();
const listProductController = new ListProductController();
const updateProductController = new UpdateProductController();
const deleteProductController = new DeleteProductController();

// Controllers de vendas
const createSalesController = new CreateSalesController();
const listSalesController = new ListSalesController();
const updateSalesController = new UpdateSalesController();
const deleteSalesController = new DeleteSalesController();

const router = Router();



// Rotas de login
router.post("/login", loginController.handle);



// Rotas de usuários
router.post("/users", createUserController.handle);
router.get("/users", listUsersController.handle);
router.put("/users/:id", updateUserController.handle);
router.delete("/users/:id", deleteUserController.handle);



// Rotas de categorias
router.post("/categories", createCategoryController.handle);
router.get("/categories", listCategoryController.handle);
router.put("/categories/:id", updateCategoryController.handle);
router.delete("/categories/:id", deleteCategoryController.handle);

// Rotas de clientes
router.post("/clients", createClientController.handle);
router.get("/clients", listClientController.handle);
router.put("/clients/:id", updateClientController.handle);
router.delete("/clients/:id", deleteClientController.handle);

// Rotas de produtos
router.post("/products", createProductController.handle);
router.get("/products", listProductController.handle);
router.put("/products/:id", updateProductController.handle);
router.delete("/products/:id", deleteProductController.handle);

// Rotas de vendas
router.post("/sales", createSalesController.handle);
router.get("/sales", listSalesController.handle);
router.put("/sales/:id", updateSalesController.handle);
router.delete("/sales/:id", deleteSalesController.handle);

router.use(ensureAuthenticated);

export { router };
