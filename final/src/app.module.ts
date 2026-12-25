import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { User } from './entities/user.entity';
import { HotelsModule } from './hotels/hotels.module';
import { Role } from './entities/roles.entity';
import { Airport } from './entities/airports.entity';
import { PriceOffer } from './entities/priceOffer.entity';
import { City } from './entities/cities.entity';
import { Hotel } from './entities/hotel.entity';
import { HotelGroup } from './entities/hotelGroup.entity';
import { Region } from './entities/region.entity';
import { Zone } from './entities/zone.entity';
import { AdminModule } from './admin/admin.module';
import { HotelManagerModule } from './hotel-manager/hotel-manager.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Makes the config available throughout
    }), // Add this
    SequelizeModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        dialect: 'mysql',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: Number(config.get('DB_PORT', 3306)),
        username: config.getOrThrow<string>('DB_USER'),
        password: config.getOrThrow<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME', 'hotels'),
        autoLoadModels: true,
        synchronize: true,
        models: [User, Role, Airport, PriceOffer, City, Hotel, HotelGroup, Region, Zone],
      }),
    }),

    UserModule,
    AuthModule,
    HotelsModule,
    AdminModule,
    HotelManagerModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
