import { Router, Response } from 'express';
import prisma from '../config/database';

const router = Router();

// GET /api/stats — real platform counts from the database
router.get('/', async (_req, res: Response) => {
  const [farmers, mandis] = await Promise.all([
    prisma.user.count({ where: { role: 'FARMER' } }),
    prisma.mandiPrice.findMany({ select: { mandiName: true }, distinct: ['mandiName'] }),
  ]);

  res.json({ farmers, mandis: mandis.length });
});

export default router;
