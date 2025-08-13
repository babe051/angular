import { URLS } from 'src/Constants/Constants';
import { HttpClient } from '@angular/common/http';
import { FormGroup } from '@angular/forms';
import { Role } from 'src/Models/Role';
import { Administrateur } from 'src/Models/Administrateur';
import { Service } from 'src/Services/Service';


export class AddNewAdminService {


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


}