import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { Injectable, Output, EventEmitter } from '@angular/core';
import { Reclamation } from 'src/Models/reclamation';
import { ContributionsModel } from 'src/Models/ContributionsModel';
import { Tags } from 'src/Models/Tags';

@Injectable()
export class TagsService {
    @Output() static fire: EventEmitter<any> = new EventEmitter();

    static SetTags(tag: Tags) {
        this.fire.emit({ tag });
    }

    static processClaim(index) {
        this.fire.emit({ process: true, index });
    }

    static getData() {
        return this.fire;
    }

    static initClaims() {
        this.fire.emit({ initClaims: true });
    }

   

 
    
  
    static async getAllTags(http: HttpClient,) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.getAllTags, options).toPromise());
        return result;
    }
    static async ModifyTags(http: HttpClient, tags: Tags) {
        let options = await Service.getHeadersWithIdToken();
        let result = await http.post(URLS.ModifyTags, {
            "tags": tags,
           
        }, options).toPromise()
        return result
    }
    /*static async getTypeDemande(http: HttpClient,typeDemande: number) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.gettypeDemande,{typeDemande}, options).toPromise())
        return result;
    }*/

}
