import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';

export class ConsulterUsersService {
    static async getTransactionsByUserId(http: HttpClient, idUser: string): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let data = { idUser }
        let result: any = (await http.post(URLS.getTransactionsByUserId, data, options).toPromise())
        return result;
    }

    static async getTransactionsByDate(http: HttpClient, idUser: string, starttime: number, endtime: number): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let data = { idUser: idUser, starttime: starttime, endtime: endtime}
        let result: any = (await http.post(URLS.getTransactionsByDate, data, options).toPromise())
        return result;
    }

    static async getDemandesByDate(http: HttpClient, idUser: string, starttime: number, endtime: number): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let data = { idUser: idUser, starttime: starttime, endtime: endtime}
        let result: any = (await http.post(URLS.getDemandesByDate, data, options).toPromise())
        return result;
    }

    static async getNotificationsByDate(http: HttpClient, idUser: string, starttime: number, endtime: number): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let data = { idUser: idUser, starttime: starttime, endtime: endtime}
        let result: any = (await http.post(URLS.getNotificationsByDate, data, options).toPromise())
        return result;
    }

    static async getDemandesByUserId(http: HttpClient, idUser: string): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let data = { idUser }
        let result: any = (await http.post(URLS.getDemandesByUserId, data, options).toPromise())
        return result;
    }



    static async getClaimsByUserId(http: HttpClient, idUser: string) {
        let options = await Service.getHeadersWithIdToken();
        let data = { idUser };
        let result: any = (await http.post(URLS.getClaimsByUserId, data, options).toPromise())
        return result;
    }

    static async getNotificationsByUserId(http: HttpClient, idUser) {
        let options = await Service.getHeadersWithIdToken();
        let data = { idUser };
        let result: any = (await http.post(URLS.getNotificationsByUserId, data, options).toPromise())
        return result;
    }

    static async GetShortlinkbyIdTrans(http: HttpClient, idTrans) {
        let options = await Service.getHeadersWithIdToken();
        let data = { idTrans:idTrans };
        let result: any = (await http.post(URLS.GetShortlinkbyIdTrans, data, options).toPromise())
        return result;
    }

    static async searchUsers(http: HttpClient, search) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.searchUsers, { search }, options).toPromise())
        return result;

    }
    
    static async getUserIndicator(http: HttpClient, search) {
        let options = await Service.getHeadersWithIdToken();
        console.log("getUserIndicator search iiiiiiiiiiiiiiiiiiiiiiiiiiiiii"+search)
        let url= URLS.getUserIndicator + '?id=' + search
        let result: any = (await http.get(url).toPromise())
        return result;

    }
    static async getUserService(http: HttpClient, search) {
        let options = await Service.getHeadersWithIdToken();
        console.log("getUserService search iiiiiiiiiiiiiiiiiiiiiiiiiiiiii"+search)
        let url= URLS.getUserService + '?id=' + search
        let result: any = (await http.get(url).toPromise())
        return result;

    }
    
    static async updateUserServicechosen(http: HttpClient, idUser: string, newchosen: number, serviceIndex: number): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let data = { idUser: idUser, newchosen: newchosen, serviceIndex: serviceIndex}
        console.log(newchosen)
        let result: any = (await http.post(URLS.updateUserServicechosen, data, options).toPromise())
        return result;
    }


    static async getPaiementUserByDate(http: HttpClient,idUser: string,starttime: number, endtime: number) {
        let options = await Service.getHeadersWithIdToken();
        let data = { idUser: idUser, starttime: starttime, endtime: endtime}
        console.log("idUser "+idUser)
        let result: any = (await http.post(URLS.getPaiementUserByDate, data, options).toPromise())
        return result;
    }
    
}