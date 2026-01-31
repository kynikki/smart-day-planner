import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) { }

  async findAll() {
    return this.prisma.task.findMany();
  }

  async create(data: { title: string; priority?: number; dueDate: string }) {
    return this.prisma.task.create({
      data: {
        title: data.title,
        priority: data.priority ?? 3,
        dueDate: new Date(data.dueDate),
        userId: 1, // Assuming a default userId for demonstration
      },
    });
  }

  async findTasksForToday() {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date();
    end.setHours(23, 59, 59, 999);
    
    return this.prisma.task.findMany({
      where: {
        dueDate: {
          gte: start,
          lte: end
        }
      },
      orderBy: {
        priority: 'asc'
      },
    });
  }

  async findUpcomingTasks() {
    const now = new Date();
    return this.prisma.task.findMany({
      where: {
        dueDate: {
          gt: now 
        }
      },
      orderBy: [
        { dueDate: 'asc' },
        { priority: 'asc' }
      ],
    });
  }
}