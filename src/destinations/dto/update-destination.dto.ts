import { PartialType } from '@nestjs/mapped-types';
import { CreateDestionationDto } from './create-destination.dto';

export class UpdateDestinationDto extends PartialType(CreateDestionationDto) {}
