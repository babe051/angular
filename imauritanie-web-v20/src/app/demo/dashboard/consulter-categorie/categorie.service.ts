import { inject, Injectable, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { Categories } from 'src/Models/Categories';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class CategorieService {
    static fire: EventEmitter<any> = new EventEmitter();

    static setClaim(claim: Categories) {
        this.fire.emit({ claim });
    }

    static processClaim(index) {
        this.fire.emit({ process: true, index });
    }

    static getData() {
        return this.fire;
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

    static async ModifyCategorie(catego: Categories) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result = await firstValueFrom(
            http.post(URLS.ModifyCategorie, {
                "categorie": catego,
            }, options)
        );
        return result;
    }
    
    static async getAllcategories() {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result: any = await firstValueFrom(
            http.get(URLS.getAllcategories, options)
        );
        return result;
    }
}