import { Injectable } from '@nestjs/common';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class QuizzesService {

  constructor(private readonly prisma: PrismaService) {}


  async create(createQuizDto: CreateQuizDto) {

    return this.prisma.quiz.create({
      data: {
        title: createQuizDto.title,
        description: createQuizDto.description,
        questions: {
          create: createQuizDto.questions.map((question) => ({
            title: question.title,
            type: question.type,
            options: {
              create: question.options.map((option) => ({
                text: option.text,
                isCorrect: option.isCorrect || false,
              })),
            },
          })),
        },
      },

      include: {
        questions: {
          include: {
            options: true,
          },
        },
      },
    });
  }


  async findAll() {
    return this.prisma.quiz.findMany({
      orderBy: { createdAt: 'desc' }, 
      include: {
        _count: {

          select: { questions: true },
        },
      },
    });
  }


  async findOne(id: number) {
    return this.prisma.quiz.findUnique({
      where: { id },
      include: {
        questions: {
          include: {
            options: true,
          },
        },
      },
    });
  }


  async remove(id: number) {
    return this.prisma.quiz.delete({
      where: { id },
    });
  }


  update(id: number) {
    return `This action updates a #${id} quiz`;
  }
}
