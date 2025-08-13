import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { Injectable, Output, EventEmitter } from '@angular/core';
import { Reclamation } from 'src/Models/reclamation';
import { ContributionsModel } from 'src/Models/ContributionsModel';

@Injectable()
export class ClaimArchService {
    @Output() static fire: EventEmitter<any> = new EventEmitter();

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

    

    static async getTypeClaims(http: HttpClient,admin: String) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.GET_ADMINRECARCH_BY_NUM+admin, options).toPromise());
        return result;
    }
    static async getAllClaimsArch(http: HttpClient,) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.getAllRecArch, options).toPromise());
        return result;
    }
    
    static async getClaimsByNum(http: HttpClient,admin: String,number:String) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.GET_ADMINRECARCH_BY_NUM+admin+"&"+number, options).toPromise());
        return result;
    }
    
 

    static async DesArchiver(http: HttpClient, claim: ContributionsModel) {
        let options = await Service.getHeadersWithIdToken();
        let result = await http.post(URLS.DesArchiverClaim, {
            "claim": claim,
          
        }, options).toPromise()
        return result
    }
    
    /*static async getTypeDemande(http: HttpClient,typeDemande: number) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.gettypeDemande,{typeDemande}, options).toPromise())
        return result;
    }*/

}
