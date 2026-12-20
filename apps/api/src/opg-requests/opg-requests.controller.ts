import { Body, Controller, Post } from '@nestjs/common';
import { CreateOpgRequestDto } from './create-opg-request.dto';
import { OpgRequestsService } from './opg-requests.service';

@Controller('opg')
export class OpgRequestsController {
  constructor(private readonly opgRequests: OpgRequestsService) {}

  @Post('zahtjevi')
  submit(@Body() dto: CreateOpgRequestDto) {
    return this.opgRequests.submit(dto);
  }
}