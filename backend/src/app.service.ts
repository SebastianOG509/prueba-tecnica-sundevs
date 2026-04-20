import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Api para la prueba tecnica de SunDevs :D!';
  }
}
