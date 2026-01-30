import { IsNotEmpty, IsString, IsInt, Min, Max, IsOptional, IsDateString } from 'class-validator';

export class CreateTaskDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  priority?: number; 

  @IsNotEmpty()
  @IsDateString()
  dueDate: string; // ISO 8601 date string
}