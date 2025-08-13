import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { Injectable, Output, EventEmitter } from '@angular/core';
import { Administrations } from 'src/Models/Administrations';
import { Categories } from 'src/Models/Categories';

@Injectable()
export class CategorieService {
    @Output() static fire: EventEmitter<any> = new EventEmitter();

    static setClaim(claim: Categories) {
        this.fire.emit({ claim });
    }

    static processClaim(index) {
        this.fire.emit({ process: true, index });
    }

    static getData() {
        return this.fire;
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

    static async ModifyCategorie(http: HttpClient, catego: Categories) {
        let options = await Service.getHeadersWithIdToken();
        let result = await http.post(URLS.ModifyCategorie, {
            "categorie": catego,
           
        }, options).toPromise()
        return result
    }
    static async getAllcategories(http: HttpClient,) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.getAllcategories, options).toPromise());
        return result;
    }

}
