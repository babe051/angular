import { inject, Injectable, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { Reclamation } from 'src/Models/reclamation';
import { ContributionsModel } from 'src/Models/ContributionsModel';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ClaimService {
    static fire: EventEmitter<any> = new EventEmitter();

    static setClaim(claim: ContributionsModel) {
        this.fire.emit({ claim });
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

    static async getClaims() {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result: any = await firstValueFrom(
            http.get(URLS.getClaims, options)
        );
        return result;
    }

    static async confirmeClaim(idUser: string, idClaim: string, dataClaim) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result: any = await firstValueFrom(
            http.post(URLS.confirmeClaim, { idUser, idClaim, dataClaim }, options)
        );
        return result;
    }

    static async getTypeClaims(admin: String) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result: any = await firstValueFrom(
            http.get(URLS.GET_ADMINREC + admin, options)
        );
        return result;
    }

    static async getAllClaims() {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result: any = await firstValueFrom(
            http.get(URLS.getAllRec, options)
        );
        return result;
    }
    
    static async getClaimsByNum(admin: String, number: String) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result: any = await firstValueFrom(
            http.get(URLS.GET_ADMINREC_BY_NUM + admin + "&" + number, options)
        );
        return result;
    }

    static async UpdateClaim(idUser: string, id: String, statut: number, nomadmin: String, datecl: String, PhoneUser: String) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result = await firstValueFrom(
            http.post(URLS.UPDATE_CM, {
                "idUser": idUser,
                "idClaim": id,
                "statut": statut,
                "nomadmin": nomadmin,
                "datecl": datecl,
                "PhoneUser": PhoneUser
            }, options)
        );
        return result;
    }

    static async Archiver(claim: ContributionsModel) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result = await firstValueFrom(
            http.post(URLS.ArchiverClaim, {
                "claim": claim,
            }, options)
        );
        return result;
    }
}