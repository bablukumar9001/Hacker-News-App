import 'reflect-metadata';
import { container } from 'tsyringe';
import { CacheService } from './services/cache.service';
import { HackerNewsService } from './services/hackernews.service';
import { StoriesController } from './controllers/stories.controller';
import app from './app';
import { config } from './config';

// Register services with tsyringe DI container
container.registerSingleton(CacheService);
container.registerSingleton(HackerNewsService);
container.registerSingleton(StoriesController);

app.listen(config.port, () => {
  console.log(`✅ Hacker News API server running on http://localhost:${config.port}`);
  console.log(`📦 Cache TTL: ${config.cacheTtlSeconds}s`);
});
