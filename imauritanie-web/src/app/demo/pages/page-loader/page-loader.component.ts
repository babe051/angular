import { Component, OnInit, Inject } from '@angular/core';
import { Router } from '@angular/router';
import { AngularFireAuth } from '@angular/fire/auth/auth';
import { Constants } from 'src/Constants/Constants';
import { HttpClient } from '@angular/common/http';
import { PageLoaderService } from './Page-Loader-service';
import { RoleService } from '../../dashboard/roles/RoleService';
import { AddNewAdminService } from '../../dashboard/add-new-admin/Add-New-Admin-Service';
import { Administrateur } from 'src/Models/Administrateur';
import { AngularFireStorage } from '@angular/fire/storage';




@Component({
  selector: 'app-page-loader',
  templateUrl: './page-loader.component.html',
  styleUrls: ['./page-loader.component.scss']
})
export class PageLoaderComponent implements OnInit {

  constructor(
    private router: Router,
    private AUTH?: AngularFireAuth,
    private http?: HttpClient,
    private strorage?: AngularFireStorage,
  ) {
  }

  async ngOnInit() {
    this.initWebSite();
  }



  async initWebSite() {
    let rout: string = Constants.route;
    this.AUTH.authState.subscribe(async user => {
      if (user === null) {
        if (rout.indexOf("/auth") == -1)
          rout = "/auth/signin";
        this.router.navigateByUrl(rout)
        Constants.authAdmin = null;
        Constants.admin = null;
      } else {
        Constants.authAdmin = user;
        console.log("uid : "+user.uid)
        let details = await PageLoaderService.getAdminByUID(this.http, user.uid);
        if (details.admin === null) {
console.log("hoooon")
          if (rout.indexOf("/auth") == -1)
          rout = "/auth/signin";
        this.router.navigateByUrl(rout)
        Constants.authAdmin = null;
        Constants.admin = null;
        }else{




        Constants.admin = Object.values(details.admin)[0];
        if (!Constants.admin.rolesGroupe) {
          Constants.admin.rolesGroupe = []
        }
        if (Constants.admin.profileImgUrl) {
          Constants.imgsrc = await this.strorage.storage.refFromURL(Constants.admin.profileImgUrl).getDownloadURL();;
        } else {
          Constants.imgsrc = "assets/images/user/anonymous.png"
        }
        if (rout === "" || rout === '/dashboard/manager' || rout === "/auth/signin" || rout === "/auth/reset-password" || rout === "/error" || rout === "/maintenance")
          rout = '/dashboard';
        this.router.navigateByUrl(rout)
        // .catch(e => {
        //   this.router.navigateByUrl("error")
        // })
        }
    }

    })
  }

}
