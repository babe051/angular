import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';

export class ConsulterPaiementErrService {


    static async searchPaiement(http: HttpClient, search) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.searchPaiementErr, { search }, options).toPromise())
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
        let result: any = (await http.post(URLS.GetPaiementBankilyErr, options).toPromise())
        return result;
    }

    static async GetPaiementMasrvi(http: HttpClient) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.GetPaiementMasrviErr, options).toPromise())
        return result;
    }

    static async GetPaiementClick(http: HttpClient) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.GetPaiementClickErr, options).toPromise())
        return result;
    }



    static async getPaiementBankilyByDate(http: HttpClient, starttime: number, endtime: number,opid:number): Promise<any> {
        let options = await Service.getHeadersWithIdToken(); 
        let data = { starttime: starttime, endtime: endtime,opid:opid}
        let result: any = (await http.post(URLS.getPaiementBankilyErrByDate, data, options).toPromise())
        return result;
    }

    static async getPaiementMasrviByDate(http: HttpClient, starttime: number, endtime: number,opid:number): Promise<any> {
        let options = await Service.getHeadersWithIdToken(); 
        let data = { starttime: starttime, endtime: endtime,opid:opid}
        let result: any = (await http.post(URLS.getPaiementMasrviErrByDate, data, options).toPromise())
        return result;
    }
    static async getPaiementClickByDate(http: HttpClient, starttime: number, endtime: number,opid:number): Promise<any> {
        let options = await Service.getHeadersWithIdToken(); 
        let data = { starttime: starttime, endtime: endtime,opid:opid}
        let result: any = (await http.post(URLS.getPaiementClickErrByDate, data, options).toPromise())
        return result;
    }

}