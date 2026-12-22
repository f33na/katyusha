import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { CreateUserDto } from '@katyusha/model';

// Any constant works; it only has to be the same for every call.
const FIRST_ADMIN_LOCK = 4_202_212;
import { UserEntity } from './user.entity';
import { hashPassword } from '../common/password';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly users: Repository<UserEntity>,
  ) {}

  findByEmail(email: string): Promise<UserEntity | null> {
    return this.users.findOne({ where: { email } });
  }

  findById(id: string): Promise<UserEntity | null> {
    return this.users.findOne({ where: { id } });
  }

  findAll(): Promise<UserEntity[]> {
    return this.users.find({ order: { createdAt: 'ASC' } });
  }

  async create(dto: CreateUserDto): Promise<UserEntity> {
    const existing = await this.findByEmail(dto.email);
    if (existing) throw new ConflictException('Email уже занят');

    const user = this.users.create({
      email: dto.email,
      passwordHash: await hashPassword(dto.password),
      firstName: dto.firstName,
      lastName: dto.lastName,
      role: dto.role ?? 'viewer',
    });
    return this.users.save(user);
  }

  /**
   * Creates the first user as admin. Returns null when a user already exists.
   * The advisory lock makes two parallel first sign-ups wait for each other,
   * so only one of them becomes admin.
   */
  createFirstAdmin(dto: Omit<CreateUserDto, 'role'>): Promise<UserEntity | null> {
    return this.users.manager.transaction(async (m) => {
      await m.query('SELECT pg_advisory_xact_lock($1)', [FIRST_ADMIN_LOCK]);
      if ((await m.count(UserEntity)) > 0) return null;
      const user = m.create(UserEntity, {
        email: dto.email,
        passwordHash: await hashPassword(dto.password),
        firstName: dto.firstName,
        lastName: dto.lastName,
        role: 'admin',
      });
      return m.save(user);
    });
  }

  count(): Promise<number> {
    return this.users.count();
  }
}
