import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { EventEmitter, Output } from '@angular/core';

export class IndexService {
    @Output() static fire: EventEmitter<any> = new EventEmitter();

    static async getDashboard(http: HttpClient) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.get(URLS.getDashbord, options).toPromise())
        return result;
    }
    static async getMachineLocation(http: HttpClient) {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.get(URLS.getMachineLocation, options).toPromise())
        return result;
    }

    
    static async getMachineActive(http: HttpClient, startAt: number, endAt: number): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.getMachineActive, { startAt, endAt }, options).toPromise())
        return result;
    }

    static async getLastLocation(http: HttpClient, search: string): Promise<any> {
        let options = await Service.getHeadersWithIdToken();
        let result: any = (await http.post(URLS.getLastLocation, { search }, options).toPromise())
        return result;
    }
    static clickOnMachine(index, marker) {
        this.fire.emit({ "machineClicked": true, index, marker })
    }

    

    static get() {
        return this.fire;
    }
    
}