import express, { Express } from 'express';
import { AuthController } from './modules/auth/auth.controller';
import { ParcelsController } from './modules/parcels/parcels.controller';
import { LayersController } from './modules/layers/layers.controller';
import { ExportController } from './modules/export/export.controller';
import { AdminController } from './modules/admin/admin.controller';

export class AppModule {
  registerRoutes(app: Express) {
    app.use('/auth', AuthController);
    app.use('/parcels', ParcelsController);
    app.use('/layers', LayersController);
    app.use('/export', ExportController);
    app.use('/admin', AdminController);
  }
}
