import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateDestionationDto } from './dto/create-destination.dto';
import { UpdateDestinationDto } from './dto/update-destination.dto';

@Injectable()
export class DestinationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, createDestionationDto: CreateDestionationDto) {
    return await this.prisma.destination.create({
      data: {
        ...createDestionationDto,
        travelDate: new Date(createDestionationDto.travelDate).toISOString(),
        userId,
      },
    });
  }
  async findAll(userId: string) {
    return await this.prisma.destination.findMany({
      where: {
        userId,
      },
    });
  }
  async findOne(userId: string, id: string) {
    const destination = await this.prisma.destination.findFirst({
      where: {
        id,
        userId,
      },
    });
    if (!destination) throw new NotFoundException('Destination not found');
    return destination;
  }

  async removeDestination(userId: string, id: string) {
    await this.findOne(userId, id);
    return await this.prisma.destination.delete({
      where: {
        id,
        userId,
      },
    });
  }
  async update(
    userId: string,
    id: string,
    updateDestinationDto: UpdateDestinationDto,
  ) {
    await this.findOne(userId, id);
    return await this.prisma.destination.update({
      where: {
        id,
        userId,
      },
      data: { ...updateDestinationDto },
    });
  }
}
