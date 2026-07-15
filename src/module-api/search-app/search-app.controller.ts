import { Controller, Get, Query } from '@nestjs/common';
import { SearchAppService } from './search-app.service';

@Controller('search-app')
export class SearchAppController {
  constructor(private readonly searchAppService: SearchAppService) { }
  
  @Get()
    //decorator query -> get field text
  searchApp(@Query("text") text: string) {
    return this.searchAppService.searchApp(text);
  }
}
