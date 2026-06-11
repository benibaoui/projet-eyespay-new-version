import { Test, TestingModule } from '@nestjs/testing';
import { AvisClientService } from './avis-client.service';

describe('AvisClientService', () => {
  let service: AvisClientService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AvisClientService],
    }).compile();

    service = module.get<AvisClientService>(AvisClientService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
