import { INestApplication, ValidationPipe } from '@nestjs/common';

// Shared by main.ts and tests, so both run with the same validation rules.
export function configureApp(app: INestApplication) {
  app.enableCors();
  // whitelist drops any body field that is not declared in the DTO
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
}
