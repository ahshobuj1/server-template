import { Router } from 'express';
import { testRoutes } from '../modules/Test/test.routes';

const router = Router();

const modulesRoutes = [
  {
    path: '/test',
    route: testRoutes,
  },
];

modulesRoutes.forEach((data) => router.use(data.path, data.route));

export default router;
