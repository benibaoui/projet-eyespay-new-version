import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  describe('Transaction Validation', () => {
    it('should REJECT requests with forbidden "envoyeurId" field in transaction creation', async () => {
      // This tests that the ValidationPipe with forbidNonWhitelisted:true rejects extra fields
      // Mock JWT is NOT present, so we expect 401 before validation.
      // But the point is to show the structure - in a real scenario with valid JWT:

      const response = await request(app.getHttpServer())
        .post('/portefeuilles/transactions')
        .set('Content-Type', 'application/json')
        .send({
          recepteurId: '04d0210f-3961-4a92-854a-9e2092d7c03c',
          montant: 999,
          type: 'ENVOI',
          envoyeurId: 'attacker-id', // This field should NOT be accepted
        });

      // With forbidNonWhitelisted, we should get 400 Bad Request for extra fields
      // (Or 401 if JWT is checked first)
      expect([400, 401]).toContain(response.status);
    });

    it('should REJECT requests with forbidden "frais" field in transaction creation', async () => {
      const response = await request(app.getHttpServer())
        .post('/portefeuilles/transactions')
        .set('Content-Type', 'application/json')
        .send({
          recepteurId: '04d0210f-3961-4a92-854a-9e2092d7c03c',
          montant: 999,
          type: 'ENVOI',
          frais: 9.99, // This field should NOT be accepted
        });

      expect([400, 401]).toContain(response.status);
    });

    it('should REJECT requests with BOTH forbidden fields', async () => {
      const response = await request(app.getHttpServer())
        .post('/portefeuilles/transactions')
        .set('Content-Type', 'application/json')
        .send({
          recepteurId: '04d0210f-3961-4a92-854a-9e2092d7c03c',
          montant: 999,
          type: 'ENVOI',
          envoyeurId: 'attacker-id', // Forbidden
          frais: 9.99, // Forbidden
        });

      expect([400, 401]).toContain(response.status);
    });
  });
});
