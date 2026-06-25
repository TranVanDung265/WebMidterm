import { Controller, Get, Req, Res } from '@nestjs/common';

@Controller('cookie')
export class CookieController {
  @Get('set')
  setCookie(@Res() res: any) {
    res.cookie('username', 'admin');

    return res.send('Cookie created');
  }

  @Get('get')
  getCookie(@Req() req: any) {
    return req.cookies;
  }
}
