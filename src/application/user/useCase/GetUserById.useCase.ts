import User from "../../../domain/user/entities/user.entity";
import { UserRepository } from "../../../domain/user/repositories/user.repository";


class GetUserById{

    constructor(
        private userRepository: UserRepository
    ){}

    async execute(id: number): Promise<User | null>{
        return await this.userRepository.findById(id);
    }

}

export default GetUserById;