import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { Injectable, Output, EventEmitter } from '@angular/core';
import { Demande } from 'src/Models/demande';

@Injectable()
export class ConsulterDemandesServices {
    @Output() static fire: EventEmitter<any> = new EventEmitter();

    static setDemande(demande: Demande, index,cantraite) {
        this.fire.emit({ demande, index,cantraite });
    }

    static getData() {
        return this.fire;
    }

    static processDemande(index: number) {
        this.fire.emit({ process: true, index });
    }

    static async getDemandes(http: HttpClient): Promise<any> {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.getDemandes, options).toPromise());
        return result;
    }

    static async confirmeDemande(http: HttpClient, idUser: string, dataUser: any, idDemande: string, dataDemande: any): Promise<any> {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.post(URLS.confirmeDemande, {
            idUser,
            dataUser,
            idDemande,
            dataDemande,
        }, options).toPromise());
        return result;
    }

    static async rejectDemande(http: HttpClient, idUser: string, idDemande: string, dataDemande: any): Promise<any> {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.post(URLS.rejectDemande, {
            idUser,
            idDemande,
            dataDemande,
        }, options).toPromise());
        return result;
    }
   
    static async getUserIndicator(http: HttpClient, search) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.getUserIndicator, { search }, options).toPromise())
        return result;

    }
    static async getTypeDemande(http: HttpClient) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.get(URLS.gettypeDemande, options).toPromise())
        return result;
    }
    static async getTypeClaims(http: HttpClient, type: number) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.post(URLS.gettypecalaim, {type}, options).toPromise());
        return result;
    }
    
}
