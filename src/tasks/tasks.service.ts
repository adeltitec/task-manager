import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
// import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';

@Injectable()
export class TasksService {
  private task: Task[] = [];

  create(createTaskDto: CreateTaskDto): Task {
    const id = new Date().getTime();
    const newTask = new Task(
      id,
      createTaskDto.title,
      createTaskDto.description,
    );
    this.task.push(newTask);
    return newTask;
  }

  findAll() {
    return `This action returns all tasks`;
  }

  findOne(id: number) {
    return `This action returns a #${id} task`;
  }

  // update(id: number, updateTaskDto: UpdateTaskDto) {
  //   return `This action updates a #${id} task`;
  // }

  remove(id: number) {
    return `This action removes a #${id} task`;
  }
}
