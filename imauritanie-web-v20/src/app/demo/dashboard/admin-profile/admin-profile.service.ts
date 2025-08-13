import { inject, Injectable, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AngularFireAuth } from '@angular/fire/auth';
import { URLS, Constants } from 'src/Constants/Constants';
import { Administrateur } from 'src/Models/Administrateur';
import { Service } from 'src/Services/Service';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AdminProfileService {
    static details: EventEmitter<any> = new EventEmitter();

    static async updateAdminProfile(admin: Administrateur, type: number): Promise<any> {
        const http = inject(HttpClient);
        const options = await Service.getHeadersWithIdToken();
        return await firstValueFrom(
            http.post(URLS.updateAdminProfile, { "admin": admin, "updateType": type }, options)
        );
    }

    static async sendResetPassword() {
        const auth = inject(AngularFireAuth);
        return await auth.auth.sendPasswordResetEmail(Constants.authAdmin.email);
    }

    static updateNameandUrl(name: string, url: string) {
        this.details.emit({ name, url });
    }

    static getAdminDetails() {
        return this.details;
    }
}