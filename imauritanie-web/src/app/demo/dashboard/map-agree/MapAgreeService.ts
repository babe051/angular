import { Service } from 'src/Services/Service';
import { HttpClient } from '@angular/common/http';
import { URLS } from 'src/Constants/Constants';
import { Component, Injectable, Input, Output, EventEmitter } from '@angular/core'
import { Agree } from 'src/Models/Agree';
import { Location } from 'src/Models/Location';


@Injectable()
export class MapAgreeService {
    @Output() static fire: EventEmitter<any> = new EventEmitter();

    static async getAgrees(http: HttpClient) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.get(URLS.getAgrees, options).toPromise())
        return result;
    }
    static async getLocation(http: HttpClient) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.get(URLS.getLocation, options).toPromise())
        return result;
    }
    
    static async getLocationById(http: HttpClient, search: string, startAt: number, endAt: number): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.getLocationById, { search, startAt, endAt }, options).toPromise())
        return result;
    }

    static clickOnAgree(index, marker) {
        this.fire.emit({ "agreeClicked": true, index, marker })
    }

    

    static get() {
        return this.fire;
    }

    static setAgree(clickedLocation: Location) {
        this.fire.emit({ clickedLocation})
    } 

    static closeAgreeDetails() {
        this.fire.emit({ "fermerAgreeDetails": true });
    }

    static focusOnMap() {
        this.fire.emit({ "inMapAgreeComponent": true })
    }

    static async searchCertified(http: HttpClient, search: string): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.searchCertified, { search }, options).toPromise())
        return result;
    }
    

}