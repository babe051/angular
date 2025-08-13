import * as firebase from "firebase"
import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Justification } from 'src/Models/Justification';
import { URLS } from 'src/Constants/Constants';
export class Service {
    private static token: string = null;
    static async getHeadersWithIdToken(): Promise<any> {
        let options = {
            headers: new HttpHeaders({
                "Accept": "*/*",
                "authorisation": await this.getIdToken(),
            })
        }
        return options
    }

    static async getIdToken(): Promise<any> {
        if (this.token == null) {
            this.token = await firebase.auth().currentUser.getIdToken();
        }
        return this.token
    }

    static async sendJustification(http: HttpClient, justification: Justification): Promise<any> {
        let options = await this.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.sendJustification, { justification }, options).toPromise())
        return result
    }

    static async getHiddenData(http: HttpClient, data: {
        database: string,
        ref: string,
        children: string[],
        value: any
    }): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.getHiddenData, data, options).toPromise())
        return result;
    }

    static async getIPAddress(http: HttpClient) {
        let data = (await http.get<{ ip: string }>('https://jsonip.com').toPromise())
        return data.ip;
    }
}