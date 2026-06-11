import { Controller, Get, Patch, Post, Delete, Param, Body, Query } from '@nestjs/common';
import { BoutiquesService } from './boutiques.service';
import { UpdateBoutiqueDto } from './dto/update-boutique.dto';
import { CreateProduitDto } from './dto/create-produit.dto';
import { UpdateProduitDto } from './dto/update-produit.dto';

@Controller('boutiques')
export class BoutiquesController {
  constructor(private readonly boutiquesService: BoutiquesService) {}

  @Get('stats')
  getStats() {
    return this.boutiquesService.getStats();
  }

  @Get()
  findAll() {
    return this.boutiquesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.boutiquesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateBoutiqueDto) {
    return this.boutiquesService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.boutiquesService.delete(id);
  }

  // --- Produits ---

  @Get(':id/avis')
  getAvis(@Param('id') id: string, @Query('me') me?: string) {
    return this.boutiquesService.getAvis(id, me);
  }

  @Get(':id/produits')
  getProduits(@Param('id') id: string) {
    return this.boutiquesService.getProduits(id);
  }

  @Post(':id/produits')
  createProduit(@Param('id') id: string, @Body() dto: CreateProduitDto) {
    return this.boutiquesService.createProduit(id, dto);
  }

  @Patch(':id/produits/:produitId')
  updateProduit(
    @Param('id') id: string,
    @Param('produitId') produitId: string,
    @Body() dto: UpdateProduitDto,
  ) {
    return this.boutiquesService.updateProduit(id, produitId, dto);
  }

  @Delete(':id/produits/:produitId')
  deleteProduit(@Param('id') id: string, @Param('produitId') produitId: string) {
    return this.boutiquesService.deleteProduit(id, produitId);
  }
}
