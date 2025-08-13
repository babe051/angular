import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { AdminListService } from '../admins-list/AdminListService';

export class DashboardTraceabilityService {
    static async getTraces(http: HttpClient) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.get(URLS.getTraces, options).toPromise())
        return result;
    }


    static async getAllAdmins(http: HttpClient) {
        let result = await AdminListService.getAdminsAndRefs(http);
        return result;
    }

    static async getTracesByAdminId(http: HttpClient, idAdmin: string) {
        let options = await Service.getHeadersWithIdToken();
        let id = { idAdmin };
        let result: any = (await http.post(URLS.getTracesByAdminId, id, options).toPromise())
        return result;
    }

}
