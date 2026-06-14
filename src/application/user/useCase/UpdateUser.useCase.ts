import User from "../../../domain/user/entities/user.entity";
import { UserRepository } from "../../../domain/user/repositories/user.repository";

class UpdateUserUseCase{

    constructor(
        private userRepository: UserRepository
    ){}

    async execute(id:number,user: User): Promise<User>{
        return await this.userRepository.update(id,user);
    }

}

export default UpdateUserUseCase;