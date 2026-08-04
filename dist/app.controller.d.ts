import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getHello(): {
        hostname: string | undefined;
        taskName: string | undefined;
    };
}
