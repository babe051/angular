import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { database } from 'firebase';

export class ConsulterTicketService {
    

    static async searchTicket(http: HttpClient, search) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.searchVignette, { search }, options).toPromise())
        return result;

    }
    static async searchSMS(http: HttpClient, search) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.searchSMS, { search }, options).toPromise())
        return result;

    }
    static async getQrByIdTrans(http: HttpClient, search) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.getQrByIdTrans, { search }, options).toPromise())
        return result;

    }
    static async searchTicketByAcheteur(http: HttpClient, search) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.searchTicketByAcheteur, { search }, options).toPromise())
        return result;

    }
    static async searchQrcode(http: HttpClient, search) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.searchQrcode, { search }, options).toPromise())
        return result;

    }

    static async getTicketByDate(http: HttpClient, starttime: number, endtime: number, search:string): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let data = { starttime: starttime, endtime: endtime, search: search}
        let result: any = (await http.post(URLS.getTicketByDate, data, options).toPromise())
        return result;
    }
}
