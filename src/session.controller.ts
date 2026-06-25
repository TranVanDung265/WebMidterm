import { Controller, Get, Req } from '@nestjs/common';

@Controller('session')
export class SessionController {
  @Get('create')
  createSession(@Req() req: any) {
    req.session.username = 'admin';

    return {
      message: 'Session created',
    };
  }

  @Get('get')
  getSession(@Req() req: any) {
    return {
      username: req.session.username,
    };
  }
}
