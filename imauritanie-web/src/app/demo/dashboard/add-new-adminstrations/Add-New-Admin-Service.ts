import { URLS } from 'src/Constants/Constants';
import { HttpClient } from '@angular/common/http';
import { FormGroup } from '@angular/forms';
import { Role } from 'src/Models/Role';
import { Administrateur } from 'src/Models/Administrateur';
import { Service } from 'src/Services/Service';
import { Administrations } from 'src/Models/Administrations';
import { Categories } from 'src/Models/Categories';
import { Tags } from 'src/Models/Tags';


export class AddNewAdministrationService {


    static async createNewAdministartion(http: HttpClient, admin: Administrations) {
        let options = await Service.getHeadersWithIdToken();
        let result = await http.post(URLS.AddNewAdministrations, {
            "admins": admin,
           
        }, options).toPromise()
        return result
    }
    static async createNewTags(http: HttpClient, tags: Tags) {
        let options = await Service.getHeadersWithIdToken();
        let result = await http.post(URLS.AddNewTags, {
            "tags": tags,
           
        }, options).toPromise()
        return result
    }
    static async createNewCategorie(http: HttpClient, categorie: Categories) {
        let options = await Service.getHeadersWithIdToken();
        let result = await http.post(URLS.AddnewCategorie, {
            "categorie": categorie,
           
        }, options).toPromise()
        return result
    }
    
   
 
    static async getAllcategories(http: HttpClient,) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.getAllcategories, options).toPromise());
        return result;
    }
    static async getAllTags(http: HttpClient,) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.getAllTags, options).toPromise());
        return result;
    }


}