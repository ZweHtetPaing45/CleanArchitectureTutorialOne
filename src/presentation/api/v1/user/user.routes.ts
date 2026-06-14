import { Router } from "express";
import UserController from "./user.controller";
import { MySQLUserRepository } from "../../../../infrastructure/repositories/user/mysqlUser.repository";
import CreateUserUseCase from "../../../../application/user/useCase/Create.useCase";
import DeleteUserUseCase from "../../../../application/user/useCase/DeleteUser.useCase";
import GetAllUserUseCase from "../../../../application/user/useCase/GetAll.useCase";
import GetUserById from "../../../../application/user/useCase/GetUserById.useCase";
import UpdateUserUseCase from "../../../../application/user/useCase/UpdateUser.useCase";

const router = Router();

const repo = new MySQLUserRepository();

const createUser = new CreateUserUseCase(repo);
const deleteUser = new DeleteUserUseCase(repo);
const getAllUser = new GetAllUserUseCase(repo);
const getUser = new GetUserById(repo);
const updateUser = new UpdateUserUseCase(repo);

const controller = new UserController(createUser,getAllUser,getUser,updateUser,deleteUser)

//Post Method
router.post('/',controller.create.bind(controller));

//Get Method
router.get('/:id',controller.getById.bind(controller));
router.get('/',controller.getAllUser.bind(controller));

//Put Method
router.put('/:id',controller.update.bind(controller));

//Delete Method
router.delete('/:id',controller.delete.bind(controller));

export default router;