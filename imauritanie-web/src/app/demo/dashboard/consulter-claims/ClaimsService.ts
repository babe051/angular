import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { Injectable, Output, EventEmitter } from '@angular/core';
import { Reclamation } from 'src/Models/reclamation';
import { ContributionsModel } from 'src/Models/ContributionsModel';

@Injectable()
export class ClaimService {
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

    static async getClaims(http: HttpClient) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.getClaims, options).toPromise());
        return result;
    }

    static async confirmeClaim(http: HttpClient, idUser: string, idClaim: string, dataClaim) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.post(URLS.confirmeClaim, { idUser, idClaim, dataClaim }, options).toPromise());
        return result;
    }

    static async getTypeClaims(http: HttpClient,admin: String) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.GET_ADMINREC+admin, options).toPromise());
        return result;
    }
    static async getAllClaims(http: HttpClient,) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.getAllRec, options).toPromise());
        return result;
    }
    
    static async getClaimsByNum(http: HttpClient,admin: String,number:String) {
        const options = await Service.getHeadersWithIdToken();
        const result: any = (await http.get(URLS.GET_ADMINREC_BY_NUM+admin+"&"+number, options).toPromise());
        return result;
    }
    
    // static async UpdateClaim(http: HttpClient,idUser:string,id:String,statut:number,nomadmin:String,datecl:String,PhoneUser:String) {
    //     const options = await Service.getHeadersWithIdToken();
    //     const result: any = (await http.get(URLS.UPDATE_CM+token+'&'+id+'&'+PhoneUser+'&'+statut+'&'+nomadmin+'&'+datecl+'&'+idUser, options).toPromise());
    //     return result;
    // }

    static async UpdateClaim(http: HttpClient,idUser:string,id:String,statut:number,nomadmin:String,datecl:String,PhoneUser:String) {
        let options = await Service.getHeadersWithIdToken();
        let result = await http.post(URLS.UPDATE_CM, {
            "idUser": idUser,
            "idClaim":id,
            "statut":statut,
            "nomadmin":nomadmin,
            "datecl":datecl,
            "PhoneUser":PhoneUser

          
        }, options).toPromise()
        return result
    }

    static async Archiver(http: HttpClient, claim: ContributionsModel) {
        let options = await Service.getHeadersWithIdToken();
        let result = await http.post(URLS.ArchiverClaim, {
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
