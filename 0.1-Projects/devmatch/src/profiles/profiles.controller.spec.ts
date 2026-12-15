import { Test, TestingModule } from '@nestjs/testing';
import { ProfilesController } from './profiles.controller.js';
import { ProfilesModule } from './profiles.module.js';

describe('ProfilesController', () => {
  let controller: ProfilesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ProfilesModule],
    }).compile();

    controller = module.get<ProfilesController>(ProfilesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
