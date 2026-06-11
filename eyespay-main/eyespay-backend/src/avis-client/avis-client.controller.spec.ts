import { Test, TestingModule } from '@nestjs/testing';
import { AvisClientController } from './avis-client.controller';
import { AvisClientService } from './avis-client.service';

describe('AvisClientController', () => {
  let controller: AvisClientController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AvisClientController],
      providers: [AvisClientService],
    }).compile();

    controller = module.get<AvisClientController>(AvisClientController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
