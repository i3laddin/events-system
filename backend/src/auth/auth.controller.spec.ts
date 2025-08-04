import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { Response } from 'express';

describe('AuthController', () => {
  let controller: AuthController;
  let mockAuthService: Partial<AuthService>;

  beforeEach(async () => {
    mockAuthService = {
      signup: jest.fn().mockResolvedValue({ successful: true }),
      login: jest.fn().mockResolvedValue({ successful: true }),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: mockAuthService }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call authService.signup and return successful', async () => {
    const res = {} as Response;
    const result = await controller.signup(
      { name: 'John', email: 'john@example.com', password: '123456' },
      res,
    );
    expect(result).toEqual({ successful: true });
    expect(mockAuthService.signup).toHaveBeenCalled();
  });

  it('should call authService.login and return successful', async () => {
    const res = {} as Response;
    const result = await controller.login(
      { email: 'john@example.com', password: '123456' },
      res,
    );
    expect(result).toEqual({ successful: true });
    expect(mockAuthService.login).toHaveBeenCalled();
  });
});
