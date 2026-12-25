import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from 'src/entities/user.entity';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class AdminService {
    constructor (
            // Inject the user service
            @InjectModel(User)
            private readonly userModel: typeof User,
        ) {}

    async getUsers(): Promise<User[]> {
        return this.userModel.findAll();
    }

    async findOneByFirstName(firstName: string): Promise<User> {
        return this.userModel.findOne({ where: { firstName } });
    }

    async update(id: number, updateDto: UpdateUserDto): Promise<User> {
        const user = await this.findById(id);
        return user.update(updateDto); // the @BeforeSave hook hashes a new password
    }

    async remove(id: number): Promise<void> {
        const user = await this.findById(id);
        await user.destroy();
    }

    private async findById(id: number): Promise<User> {
        const user = await this.userModel.findByPk(id);
        if (!user) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        return user;
    }
}
