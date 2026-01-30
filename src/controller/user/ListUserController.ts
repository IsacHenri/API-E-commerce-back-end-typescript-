import { Request, Response } from "express";
import { ListUsersService } from "../../service/User/ListUserService";

class ListUsersController {
    async handle(request: Request, response: Response) {
        const listUserService = new ListUsersService;
        const users = await listUserService.execute();
        response.json(users);
    };
}
export { ListUsersController };