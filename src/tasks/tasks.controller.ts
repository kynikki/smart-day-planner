import { Controller, Get, Post, Body } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
    constructor(private tasksService: TasksService) {}

    @Get()
    getAllTasks() {
        return this.tasksService.findAll();
    }

    @Get('today')
    getTodaysTasks() {
        return this.tasksService.findTasksForToday();
    }

    @Post()
    createTask(@Body() body: { title: string; priority?: number; dueDate: string }) {
        return this.tasksService.create(body);
    }
}
