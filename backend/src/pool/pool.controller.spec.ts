import { Test, TestingModule } from '@nestjs/testing';
import { PoolController } from './pool.controller';
import { PoolService } from './pool.service';

describe('PoolController', () => {
  let controller: PoolController;
  let service: PoolService;

  const mockPoolStats = {
    totalDeposited: 500000,
    totalFunded: 350000,
    utilizationPercentage: 70,
    averageApy: 12.5,
    activeInvoicesCount: 42,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PoolController],
      providers: [
        {
          provide: PoolService,
          useValue: {
            getPoolStats: jest.fn().mockResolvedValue(mockPoolStats),
          },
        },
      ],
    }).compile();

    controller = module.get<PoolController>(PoolController);
    service = module.get<PoolService>(PoolService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getStats', () => {
    it('should return pool stats from the service', async () => {
      const result = await controller.getStats();
      expect(result).toEqual(mockPoolStats);
    });

    it('should call poolService.getPoolStats', async () => {
      await controller.getStats();
      expect(service.getPoolStats).toHaveBeenCalledTimes(1);
    });
  });
});
