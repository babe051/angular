import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';

export class ConsulterPaiementService {


    static async searchPaiement(http: HttpClient, search) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.searchPaiement, { search }, options).toPromise())
        return result;
    }
    static async GetShortlinkbyIdTrans(http: HttpClient, idTrans) {
        let options = await Service.getHeadersWithIdToken();
        let data = { idTrans:idTrans };
        let result: any = (await http.post(URLS.GetShortlinkbyIdTrans, data, options).toPromise())
        return result;
    }
    static async GetNotifbyIdTransBa(http: HttpClient, starttime: number, endtime: number,ref:string) {
        let options = await Service.getHeadersWithIdToken();
        let data = {starttime: starttime, endtime: endtime,ref:ref };
        let result: any = (await http.post(URLS.GetNotifbyIdTransBa, data, options).toPromise())
        return result;
    }
    static async GetNotifbyIdTransMa(http: HttpClient, starttime: number, endtime: number,opid:string) {
        let options = await Service.getHeadersWithIdToken();
        let data = {starttime: starttime, endtime: endtime,opid:opid };
        let result: any = (await http.post(URLS.GetNotifbyIdTransMa, data, options).toPromise())
        return result;
    }
    static async GetNotifbyIdTransCl(http: HttpClient,starttime: number, endtime: number,opid:string) {
        let options = await Service.getHeadersWithIdToken();
        let data = { starttime: starttime, endtime: endtime,opid:opid };
        let result: any = (await http.post(URLS.GetNotifbyIdTransCl, data, options).toPromise())
        return result;
    }
    static async GetPaiementBankily(http: HttpClient) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.GetPaiementBankily, options).toPromise())
        return result;
    }

    static async GetPaiementMasrvi(http: HttpClient) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.GetPaiementMasrvi, options).toPromise())
        return result;
    }

    static async GetPaiementClick(http: HttpClient) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.GetPaiementClick, options).toPromise())
        return result;
    }



    static async getPaiementBankilyByDate(http: HttpClient, starttime: number, endtime: number,numero:number): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let data = { starttime: starttime, endtime: endtime,numero:numero}
        let result: any = (await http.post(URLS.getPaiementBankilyByDate, data, options).toPromise())
        return result;
    }

    static async getPaiementMasrviByDate(http: HttpClient, starttime: number, endtime: number,numero:number): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let data = { starttime: starttime, endtime: endtime,numero:numero}
        let result: any = (await http.post(URLS.getPaiementMasrviByDate, data, options).toPromise())
        return result;
    }
    static async getPaiementClickByDate(http: HttpClient, starttime: number, endtime: number,numero:number): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let data = { starttime: starttime, endtime: endtime,numero:numero}
        let result: any = (await http.post(URLS.getPaiementClickByDate, data, options).toPromise())
        return result;
    }
    
}