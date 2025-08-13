import { URLS } from 'src/Constants/Constants';
import { HttpClient } from '@angular/common/http';
import { Administrateur } from 'src/Models/Administrateur';
import { Service } from 'src/Services/Service';

export class CreateNotifService {


    static async createNewAdmin(http: HttpClient, admin: Administrateur, isAuth: boolean) {
        let options = await Service.getHeadersWithIdToken();
        let result = await http.post(URLS.createNewAdmin, {
            "admin": admin,
            "isAuth": isAuth,
        }, options).toPromise()
        return result
    }
   
    static async getAllAdministration(http: HttpClient,) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.getAlladminstartion, options).toPromise());
        return result;
    }
    static async SendNotifications(http: HttpClient,messagear:string,messagefr:string,numero:string,titre:string,isqr:boolean,data:string) {
        const options = await Service.getHeadersWithIdToken();
        let result = await http.post(URLS.sendNotification, {
            "messagear": messagear,
            "messagefr": messagefr,
            "numero": numero,
            "titre": titre,
            "isqr": isqr,
            "data":data,
            
        }, options).toPromise()
        return result
    }
    
}