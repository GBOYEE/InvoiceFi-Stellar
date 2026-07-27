import { HealthController } from './health.controller';

describe('HealthController', () => {
  let controller: HealthController;

  beforeEach(() => {
    controller = new HealthController();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('check', () => {
    it('should return status ok', () => {
      const result = controller.check();
      expect(result).toEqual({ status: 'ok' });
    });

    it('should return a JSON object with status string', () => {
      const result = controller.check();
      expect(result).toHaveProperty('status');
      expect(typeof result.status).toBe('string');
    });
  });
});
