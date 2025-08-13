import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { Injectable, Output, EventEmitter } from '@angular/core';
import { Administrations } from 'src/Models/Administrations';

@Injectable()
export class AdministrationsService {
    @Output() static fire: EventEmitter<any> = new EventEmitter();

    static setClaim(claim: Administrations) {
        this.fire.emit({ claim });
    }
    static setIsExpire(isExpire) {
        this.fire.emit({ 'isExpire': isExpire })
    }
    static initQr(initQrcode) {
        this.fire.emit({ 'initQrcode': initQrcode })
    }

    static processClaim(index) {
        this.fire.emit({ process: true, index });
    }

    static getData() {
        return this.fire;
    }

    static async getAllAdministration(http: HttpClient,) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.getAlladminstartion, options).toPromise());
        return result;
    }

    static async getCategoriebyid(http: HttpClient,id:string) {
        let options = await Service.getHeadersWithIdToken();
        let result = await http.post(URLS.getcategoriebyid, {
            "id": id,        
        }, options).toPromise()
        return result;
    }

    static async getTagsbyid(http: HttpClient,id:string) {
        let options = await Service.getHeadersWithIdToken();
        let result = await http.post(URLS.gettagsbyid, {
            "ids": id,        
        }, options).toPromise()
        return result;
    }
    
    static async getAllTags(http: HttpClient,) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.getAllTags, options).toPromise());
        return result;
    }

    static async ModifyAdministartion(http: HttpClient, admin: Administrations) {
        let options = await Service.getHeadersWithIdToken();
        let result = await http.post(URLS.ModifyAdministartion, {
            "admins": admin,
           
        }, options).toPromise()
        return result
    }

}
