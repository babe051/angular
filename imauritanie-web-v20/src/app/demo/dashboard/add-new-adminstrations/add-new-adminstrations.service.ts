import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { URLS } from 'src/Constants/Constants';
import { Administrations } from 'src/Models/Administrations';
import { Categories } from 'src/Models/Categories';
import { Tags } from 'src/Models/Tags';
import { Service } from 'src/Services/Service';
import { firstValueFrom } from 'rxjs';

export class AddNewAdministrationService {

    static async createNewAdministartion(admin: Administrations) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result = await firstValueFrom(
            http.post(URLS.AddNewAdministrations, {
                "admins": admin,
            }, options)
        );
        return result;
    }

    static async createNewTags(tags: Tags) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result = await firstValueFrom(
            http.post(URLS.AddNewTags, {
                "tags": tags,
            }, options)
        );
        return result;
    }

    static async createNewCategorie(categorie: Categories) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result = await firstValueFrom(
            http.post(URLS.AddnewCategorie, {
                "categorie": categorie,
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

    static async getAllTags() {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result: any = await firstValueFrom(
            http.get(URLS.getAllTags, options)
        );
        return result;
    }
}