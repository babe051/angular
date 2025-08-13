import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { XMLHttpRequest } from 'xmlhttprequest';


export class AdminListService {
    static async getAdminsAndRefs(http: HttpClient) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.get(URLS.getAdmins, options).toPromise())
        return result;
    }


    
}