import User from "../entities/user.entity";


export interface UserRepository{

    create(user: User): Promise<User>;
    findById(id: number): Promise<User | null>;
    findAll(): Promise<User | null>;
    update(id: number,user: User): Promise<User>;
    delete(id: number): Promise<void>;

}