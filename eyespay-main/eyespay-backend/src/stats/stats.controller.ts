import { Controller, Get, Query } from '@nestjs/common';
import { StatsService } from './stats.service';

@Controller('stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get('dashboard')
  getDashboardStats(@Query('range') range?: string) {
    return this.statsService.getDashboardStats(range);
  }

  @Get('analytics')
  getAnalyticsStats(@Query('range') range?: string) {
    return this.statsService.getAnalyticsStats(range);
  }
}