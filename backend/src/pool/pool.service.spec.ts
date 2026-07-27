import { PoolService } from './pool.service';

describe('PoolService', () => {
  const service = new PoolService();

  describe('getPoolStats', () => {
    it('should return totalDeposited as 500000', async () => {
      const stats = await service.getPoolStats();
      expect(stats.totalDeposited).toBe(500000);
    });

    it('should return totalFunded as 350000', async () => {
      const stats = await service.getPoolStats();
      expect(stats.totalFunded).toBe(350000);
    });

    it('should calculate utilizationPercentage correctly', async () => {
      const stats = await service.getPoolStats();
      // (350000 / 500000) * 100 = 70
      expect(stats.utilizationPercentage).toBe(70);
    });

    it('should return averageApy as 12.5', async () => {
      const stats = await service.getPoolStats();
      expect(stats.averageApy).toBe(12.5);
    });

    it('should return activeInvoicesCount as 42', async () => {
      const stats = await service.getPoolStats();
      expect(stats.activeInvoicesCount).toBe(42);
    });

    it('should return all expected keys', async () => {
      const stats = await service.getPoolStats();
      expect(Object.keys(stats).sort()).toEqual([
        'activeInvoicesCount',
        'averageApy',
        'totalDeposited',
        'totalFunded',
        'utilizationPercentage',
      ]);
    });
  });
});
