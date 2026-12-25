import { IsOptional, IsString } from 'class-validator';
import { CreateHotelDto } from './create-hotel.dto';

export class UpdateHotelDto extends CreateHotelDto {
    @IsOptional()
    @IsString()
    HotelName: string;
}
