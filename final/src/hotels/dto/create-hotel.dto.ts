import { Type } from 'class-transformer';
import { IsInt, IsLatitude, IsLongitude, IsOptional, IsString } from 'class-validator';

export class CreateHotelDto {
    @IsString()
    HotelName: string;

    @IsOptional()
    @Type(() => Number)
    @IsLatitude()
    Latitude?: number;

    @IsOptional()
    @Type(() => Number)
    @IsLongitude()
    Longitude?: number;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    RegionID?: number;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    CityID?: number;

    @IsOptional()
    @IsString()
    Address?: string;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    GroupID?: number;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    ManagerId?: number;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    ManagerGroupId?: number;
}
