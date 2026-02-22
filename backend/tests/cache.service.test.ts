import 'reflect-metadata';
import { CacheService } from '../src/services/cache.service';

describe('CacheService', () => {
  let cacheService: CacheService;

  beforeEach(() => {
    cacheService = new CacheService();
  });

  afterEach(() => {
    cacheService.flush();
  });

  it('should store and retrieve a value', () => {
    cacheService.set('test-key', { foo: 'bar' });
    const result = cacheService.get<{ foo: string }>('test-key');
    expect(result).toEqual({ foo: 'bar' });
  });

  it('should return undefined for non-existent key', () => {
    const result = cacheService.get('non-existent');
    expect(result).toBeUndefined();
  });

  it('should correctly report whether a key exists', () => {
    cacheService.set('existing', 'value');
    expect(cacheService.has('existing')).toBe(true);
    expect(cacheService.has('missing')).toBe(false);
  });

  it('should delete a key', () => {
    cacheService.set('to-delete', 'value');
    cacheService.delete('to-delete');
    expect(cacheService.get('to-delete')).toBeUndefined();
  });

  it('should flush all keys', () => {
    cacheService.set('key1', 'value1');
    cacheService.set('key2', 'value2');
    cacheService.flush();
    expect(cacheService.get('key1')).toBeUndefined();
    expect(cacheService.get('key2')).toBeUndefined();
  });

  it('should return cache stats', () => {
    const stats = cacheService.getStats();
    expect(stats).toHaveProperty('hits');
    expect(stats).toHaveProperty('misses');
  });
});
