import { Test, TestingModule } from '@nestjs/testing';
import { PortefeuilleController } from './portefeuille.controller';
import { PortefeuilleService } from './portefeuille.service';
import { TypeTransaction } from './dto/create-transaction.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { AdminGuard } from '../auth/guards/admin.guard';

describe('PortefeuilleController', () => {
  let controller: PortefeuilleController;

  const mockPortefeuilleService = {
    findOne: jest.fn(),
    findByUtilisateurId: jest.fn(),
    deposer: jest.fn(),
    retirer: jest.fn(),
    initierTransaction: jest.fn(),
    getTotalTransactionsByStatut: jest.fn(),
    listTransactionsByStatut: jest.fn(),
  };

  const mockGuard = { canActivate: jest.fn(() => true) };

  beforeEach(async () => {
    const moduleBuilder = Test.createTestingModule({
      controllers: [PortefeuilleController],
      providers: [
        {
          provide: PortefeuilleService,
          useValue: mockPortefeuilleService,
        },
      ],
    });

    const module: TestingModule = await moduleBuilder
      .overrideGuard(JwtAuthGuard)
      .useValue(mockGuard)
      .overrideGuard(RolesGuard)
      .useValue(mockGuard)
      .overrideGuard(AdminGuard)
      .useValue(mockGuard)
      .compile();

    controller = module.get<PortefeuilleController>(PortefeuilleController);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should forbid a vendeur from depositing money', async () => {
    mockPortefeuilleService.findOne.mockResolvedValue({
      id: 'w1',
      utilisateurId: 'seller-1',
    });

    const req = { user: { id: 'seller-1', typeCompte: 'VENDEUR' } } as any;

    await expect(
      controller.deposer(req, 'w1', { montant: 100 }),
    ).rejects.toThrow("Les vendeurs ne peuvent pas déposer de l'argent");
    expect(mockPortefeuilleService.deposer).not.toHaveBeenCalled();
  });

  it('should return a wallet by utilisateurId', async () => {
    mockPortefeuilleService.findByUtilisateurId.mockResolvedValue({
      id: 'w2',
      utilisateurId: 'user-1',
      solde: 1000,
    });

    const result = await controller.findByUtilisateurId('user-1');

    expect(result).toEqual({
      id: 'w2',
      utilisateurId: 'user-1',
      solde: 1000,
    });
    expect(mockPortefeuilleService.findByUtilisateurId).toHaveBeenCalledWith(
      'user-1',
    );
  });

  it('should allow a vendeur to withdraw from their own wallet', async () => {
    mockPortefeuilleService.findOne.mockResolvedValue({
      id: 'w1',
      utilisateurId: 'seller-1',
    });
    mockPortefeuilleService.retirer.mockResolvedValue({ id: 'w1', solde: 900 });

    const req = { user: { id: 'seller-1', typeCompte: 'VENDEUR' } } as any;

    const result = await controller.retirer(req, 'w1', { montant: 100 });

    expect(result).toEqual({ id: 'w1', solde: 900 });
    expect(mockPortefeuilleService.retirer).toHaveBeenCalledWith('w1', 100);
  });

  it('should forbid a vendeur from initiating a transaction as sender', async () => {
    mockPortefeuilleService.findByUtilisateurId.mockResolvedValue({
      id: 'w1',
      utilisateurId: 'seller-1',
    });

    const req = { user: { id: 'seller-1', typeCompte: 'VENDEUR' } } as any;

    await expect(
      controller.initierTransaction(req, {
        recepteurId: 'w2',
        montant: 100,
        type: TypeTransaction.ENVOI,
      }),
    ).rejects.toThrow("Les vendeurs ne peuvent pas envoyer de l'argent");
    expect(mockPortefeuilleService.initierTransaction).not.toHaveBeenCalled();
  });

  it('should NEVER use client-provided envoyeurId - always derive from authenticated user', async () => {
    mockPortefeuilleService.findByUtilisateurId.mockResolvedValue({
      id: 'correct_wallet_id',
      utilisateurId: 'authenticated_user_id',
    });
    mockPortefeuilleService.initierTransaction.mockResolvedValue({ id: 'tx1' });

    const req = {
      user: { id: 'authenticated_user_id', typeCompte: 'CLIENT' },
    } as any;

    // If envoyeurId were in the DTO, it would be rejected by ValidationPipe.
    // Here we verify the controller derives it from req.user.id
    await controller.initierTransaction(req, {
      recepteurId: 'recipient_user_id',
      montant: 100,
      type: TypeTransaction.ENVOI,
    });

    // Service should be called with wallet ID derived from authenticated user
    expect(mockPortefeuilleService.initierTransaction).toHaveBeenCalledWith({
      envoyeurId: 'correct_wallet_id',
      recepteurId: 'recipient_user_id',
      montant: 100,
      type: TypeTransaction.ENVOI,
    });
  });

  it('should NOT accept user-provided frais - always auto-calculate server-side', async () => {
    mockPortefeuilleService.findByUtilisateurId.mockResolvedValue({
      id: 'wallet1',
      utilisateurId: 'user1',
    });
    mockPortefeuilleService.initierTransaction.mockResolvedValue({
      id: 'tx1',
      frais: 1.0, // 1% auto-calculated
    });

    const req = { user: { id: 'user1', typeCompte: 'CLIENT' } } as any;

    // If frais were in the DTO, it would be rejected by ValidationPipe.
    // Here we verify service is called without frais parameter
    await controller.initierTransaction(req, {
      recepteurId: 'user2',
      montant: 100,
      type: TypeTransaction.ENVOI,
    });

    // Service should be called without frais - it will calculate 1% internally
    expect(mockPortefeuilleService.initierTransaction).toHaveBeenCalledWith({
      envoyeurId: 'wallet1',
      recepteurId: 'user2',
      montant: 100,
      type: TypeTransaction.ENVOI,
      // NO frais field - it's calculated server-side
    });
  });
  it('should return total INITIE transactions separated by direction (sent/received)', async () => {
    const expected = {
      walletId: 'w1',
      statut: 'INITIE',
      totalEnvoye: 500,
      totalRecu: 200,
      grand_total: 700,
    };
    mockPortefeuilleService.getTotalTransactionsByStatut.mockResolvedValue(
      expected,
    );

    const result = await controller.getTotalTransactionsInitie('w1');

    expect(result).toEqual(expected);
    expect(
      mockPortefeuilleService.getTotalTransactionsByStatut,
    ).toHaveBeenCalledWith('w1', 'INITIE');
  });

  it('should return total ANNULE transactions separated by direction (sent/received)', async () => {
    const expected = {
      walletId: 'w1',
      statut: 'ANNULE',
      totalEnvoye: 100,
      totalRecu: 50,
      grand_total: 150,
    };
    mockPortefeuilleService.getTotalTransactionsByStatut.mockResolvedValue(
      expected,
    );

    const result = await controller.getTotalTransactionsAnnule('w1');

    expect(result).toEqual(expected);
    expect(
      mockPortefeuilleService.getTotalTransactionsByStatut,
    ).toHaveBeenCalledWith('w1', 'ANNULE');
  });

  it('should list all INITIE transactions for a wallet', async () => {
    const transactions = [
      { id: 'tx1', statut: 'INITIE', montant: 100 },
      { id: 'tx2', statut: 'INITIE', montant: 50 },
    ];
    mockPortefeuilleService.listTransactionsByStatut.mockResolvedValue(
      transactions,
    );

    const result = await controller.listInitieeTransactions('w1');

    expect(result).toEqual(transactions);
    expect(
      mockPortefeuilleService.listTransactionsByStatut,
    ).toHaveBeenCalledWith('w1', 'INITIE');
  });

  it('should list all ANNULE transactions for a wallet', async () => {
    const transactions = [
      { id: 'tx3', statut: 'ANNULE', montant: 75 },
      { id: 'tx4', statut: 'ANNULE', montant: 25 },
    ];
    mockPortefeuilleService.listTransactionsByStatut.mockResolvedValue(
      transactions,
    );

    const result = await controller.listAnnuleeTransactions('w1');

    expect(result).toEqual(transactions);
    expect(
      mockPortefeuilleService.listTransactionsByStatut,
    ).toHaveBeenCalledWith('w1', 'ANNULE');
  });
});
