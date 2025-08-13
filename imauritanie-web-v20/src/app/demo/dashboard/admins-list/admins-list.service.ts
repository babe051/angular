import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { firstValueFrom } from 'rxjs';

export class AdminListService {
    static async getAdminsAndRefs() {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result: any = await firstValueFrom(
            http.get(URLS.getAdmins, options)
        );
        return result;
    }
}