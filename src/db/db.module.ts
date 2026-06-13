import { Module, Global } from '@nestjs/common';
import { Pool } from 'pg';

@Global()
@Module({
  providers: [
    {
      provide: 'PG_CONNECTION',
      useFactory: () => {
        return new Pool({
          host: process.env.PGHOST,
          port: parseInt(process.env.PGPORT, 10) || 5432,
          user: process.env.PGUSER,
          password: process.env.PGPASSWORD,
          database: process.env.PGDATABASE,
          ssl: {
            rejectUnauthorized: false,
          },
        });
      },
    },
  ],
  exports: ['PG_CONNECTION'],
})
export class DbModule {}
