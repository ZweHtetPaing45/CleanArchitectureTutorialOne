import {Request,Response,NextFunction} from 'express';
import CreateUserUseCase from '../../../../application/user/useCase/Create.useCase';
import GetAllUserUseCase from '../../../../application/user/useCase/GetAll.useCase';
import GetUserById from '../../../../application/user/useCase/GetUserById.useCase';
import UpdateUserUseCase from '../../../../application/user/useCase/UpdateUser.useCase';
import DeleteUserUseCase from '../../../../application/user/useCase/DeleteUser.useCase';

export default class UserController{

    constructor(
        private createUserUseCase: CreateUserUseCase,
        private getAllUserUseCase: GetAllUserUseCase,
        private getUserById: GetUserById,
        private updateUserUseCase: UpdateUserUseCase,
        private deleteUserUseCase: DeleteUserUseCase
    ){}

    
    //Create
    async create(req: Request,res: Response,next: NextFunction){
        try{

            const user = await this.createUserUseCase.execute(req.body);

            if(user){
                res.status(201).json({
                    success: true,
                    message: 'Create User Successfully',
                    user
                })
            }else{
                res.status(200).json({
                    success: false,
                    message: 'Can not create user'
                })
            }

        }catch(error){
            next(error);
        }
    }

    //Find By id User 
    async getById(req: Request,res: Response,next: NextFunction){
        try{
            const id = Number(req.params.id);

            console.log('id',id);

            const user = await this.getUserById.execute(id);

            if(user){
                res.status(201).json({
                    success: true,
                    message: 'Get User By id successfully',
                    user
                });
            }else{
                res.status(200).json({
                    success: false,
                    message: 'Can not show user'
                })
            }

        }catch(error){
            next(error);
        }
    }

    //Find user All
    async getAllUser(req: Request,res: Response,next: NextFunction){
        try{

            const user = await this.getAllUserUseCase.execute();

            if(user){
                res.status(201).json({
                    success: true,
                    message: 'Get User list successfully',
                    user
                });
            }else{
                res.status(200).json({
                    success: false,
                    message: 'Can not show user list'
                });
            }

        }catch(error){
            next(error);
        }
    }

    //Update
    async update(req:Request,res:Response,next:NextFunction){
        try{

            const id = Number(req.params.id);

            const updateUser = await this.updateUserUseCase.execute(id,req.body);

            if(updateUser){
                res.status(201).json({
                    success: true,
                    message: 'Update User Successfully',
                });
            }else{
                res.status(200).json({
                    success: false,
                    message: 'Can not Update User'
                });
            }


        }catch(error){
            next(error);
        }
    }

    //Delete
    async delete(req:Request,res:Response,next: NextFunction){
        try{

            const id = Number(req.params.id);

            await this.deleteUserUseCase.execute(id);

            res.status(201).json({
                success: true,
                message: 'Delete User Successfully',
            });
            
            
        }catch(error){
            next(error);
        }
    }
}