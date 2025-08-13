import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';

export class ConsulterSMSService {
    static async searchSMS(http: HttpClient, search) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.searchSMS, { search }, options).toPromise())
        return result;

    }
    
    static async getSMSByDate(http: HttpClient, starttime: number, endtime: number, search:string): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let data = { starttime: starttime, endtime: endtime, search: search}
        let result: any = (await http.post(URLS.getSMSByDate, data, options).toPromise())
        return result;
    }
}