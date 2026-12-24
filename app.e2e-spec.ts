import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from '../src/app.module';
import * as request from 'supertest';

describe('Communities API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('POST /api/communities creates a community', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Reading Circle',
        description: 'A community for readers',
        type: 'social',
      })
      .expect(201);

    expect(response.body.id).toBeDefined();
    expect(response.body.name).toBe('Reading Circle');
    expect(response.body.createdAt).toBeDefined();
  });

  it('GET /api/communities supports search', async () => {
    await request(app.getHttpServer())
      .get('/api/communities?search=Reading')
      .expect(200)
      .expect((response) => {
        expect(response.body.some((item) => item.name === 'Reading Circle')).toBe(true);
      });
  });

  it('GET /api/communities/:id returns 404 for a missing community', async () => {
    await request(app.getHttpServer())
      .get('/api/communities/not-a-real-id')
      .expect(404);
  });
});
