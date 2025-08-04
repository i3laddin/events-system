import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { JwtService } from '@nestjs/jwt';
import { getModelToken } from '@nestjs/mongoose';

describe('AuthService', () => {
  let service: AuthService;
  let mockUserModel: any;

  beforeEach(async () => {
    mockUserModel = {
      findOne: jest.fn(),
      create: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: JwtService,
          useValue: { sign: jest.fn().mockReturnValue('mock-token') },
        },
        {
          provide: getModelToken('User'),
          useValue: mockUserModel,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should throw conflict if email exists on signup', async () => {
    mockUserModel.findOne.mockResolvedValue(true);

    await expect(
      service.signup(
        { name: 'test', email: 'test@test.com', password: 'pass123' },
        {} as any,
      ),
    ).rejects.toThrow('Email already in use');
  });

  it('should hash password and create user on signup', async () => {
    mockUserModel.findOne.mockResolvedValue(null);
    mockUserModel.create.mockResolvedValue({ email: 'test@test.com', name: 'test' });

    const res: any = { cookie: jest.fn() };

    const result = await service.signup(
      { name: 'test', email: 'test@test.com', password: 'pass123' },
      res,
    );

    expect(mockUserModel.create).toHaveBeenCalled();
    expect(res.cookie).toHaveBeenCalled();
    expect(result).toEqual({ successful: true });
  });
});
