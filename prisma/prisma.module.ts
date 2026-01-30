import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService],  // tää on tärkeä! -> antaa muille moduleille käyttää PrismaServiceä
})
export class PrismaModule {}
