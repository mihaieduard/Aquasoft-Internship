// auth/auth.service.ts
import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/sequelize';
import { User } from '../entities/user.entity';
import * as bcrypt from 'bcrypt';
import { createHash } from 'crypto';
import { Role } from  '../entities/roles.entity';
import { TokenBlacklist } from '../entities/token-blacklist.entity';




@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    @InjectModel(User)
    private readonly userModel: typeof User,
    @InjectModel(Role)
    private readonly roleModel: typeof Role,
    @InjectModel(TokenBlacklist)
    private tokenBlacklistModel: typeof TokenBlacklist,
  ) {}

  async logout(token: string) {
    // Decode token to get expiration
    const decoded = this.jwtService.decode(token);
    const expiresAt = new Date(decoded['exp'] * 1000);

    // Store a hash: a JWT can be longer than the VARCHAR(255) column
    await this.tokenBlacklistModel.create({
      token: this.hashToken(token),
      expiresAt,
    });

    return { message: 'Successfully logged out' };
  }

  async isTokenBlacklisted(token: string): Promise<boolean> {
    const blacklistedToken = await this.tokenBlacklistModel.findOne({
      where: { token: this.hashToken(token) }
    });
    return !!blacklistedToken;
  }

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.userModel.findOne({ 
        where: { email },
        include: [{
            model: Role,
            attributes: ['RoleId', 'RoleName']
        }]
    });

    // Same message in both cases, so the response does not reveal which emails exist
    if (!user || !(await bcrypt.compare(password, user.password))) {
        throw new UnauthorizedException('Invalid email or password');
    }

    return user.toJSON(); // User.toJSON() leaves the password out
}
async generateToken(user: any): Promise<string> {
    const payload = {
        email: user.email,
        sub: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role?.RoleName,
        RoleId: user.RoleId
    };
    return this.jwtService.sign(payload);
}

async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    
    return {
        user,
        access_token: await this.generateToken(user),
    };
}
  // auth/auth.service.ts
  async register(registerDto: RegisterDto) {
    // Check if user already exists
    const existingUser = await this.userModel.findOne({
      where: { email: registerDto.email },
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Pick the fields explicitly: a new account is always a Traveler.
    // The @BeforeSave hook hashes the password.
    const { firstName, lastName, email, password } = registerDto;
    const created = await this.userModel.create({ firstName, lastName, email, password, RoleId: 3 });
    const user = await this.userModel.findByPk(created.id, { include: [Role] });

    return {
      user: user.toJSON(),
      access_token: await this.generateToken(user),
    };
  }
  getRoles() {
    return this.roleModel.findAll();
  }
}
