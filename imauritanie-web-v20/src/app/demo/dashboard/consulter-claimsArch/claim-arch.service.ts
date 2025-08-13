import { inject, Injectable, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { Reclamation } from 'src/Models/reclamation';
import { ContributionsModel } from 'src/Models/ContributionsModel';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ClaimArchService {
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

    static async getTypeClaims(admin: String) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result: any = await firstValueFrom(
            http.get(URLS.GET_ADMINRECARCH_BY_NUM + admin, options)
        );
        return result;
    }

    static async getAllClaimsArch() {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result: any = await firstValueFrom(
            http.get(URLS.getAllRecArch, options)
        );
        return result;
    }
    
    static async getClaimsByNum(admin: String, number: String) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result: any = await firstValueFrom(
            http.get(URLS.GET_ADMINRECARCH_BY_NUM + admin + "&" + number, options)
        );
        return result;
    }

    static async DesArchiver(claim: ContributionsModel) {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        const result = await firstValueFrom(
            http.post(URLS.DesArchiverClaim, {
                "claim": claim,
            }, options)
        );
        return result;
    }
}