import { inject, Injectable, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { Administrations } from 'src/Models/Administrations';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AdministrationsService {
    static fire: EventEmitter<any> = new EventEmitter();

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

    static async getAllAdministration() {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result: any = await firstValueFrom(
            http.get(URLS.getAlladminstartion, options)
        );
        return result;
    }

    static async getCategoriebyid(id: string) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result = await firstValueFrom(
            http.post(URLS.getcategoriebyid, {
                "id": id,        
            }, options)
        );
        return result;
    }

    static async getTagsbyid(id: string) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result = await firstValueFrom(
            http.post(URLS.gettagsbyid, {
                "ids": id,        
            }, options)
        );
        return result;
    }
    
    static async getAllTags() {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result: any = await firstValueFrom(
            http.get(URLS.getAllTags, options)
        );
        return result;
    }

    static async ModifyAdministartion(admin: Administrations) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result = await firstValueFrom(
            http.post(URLS.ModifyAdministartion, {
                "admins": admin,
            }, options)
        );
        return result;
    }
}