import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ClientService } from './client.service';
import * as clientModel from './client.model';

@Controller('clients')
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Get()
  async getAll() {
    return this.clientService.getAllClients();
  }

  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.clientService.getClientById(+id);
  }

  @Post()
  async create(@Body() body: clientModel.CreateClientModel) {
    return this.clientService.createClient(body);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() body: clientModel.UpdateClientModel,
  ) {
    return this.clientService.updateClient(+id, body);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.clientService.deleteClient(+id);
  }
}
