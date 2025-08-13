import { Component, OnInit } from '@angular/core';
import { NgbDropdownConfig } from '@ng-bootstrap/ng-bootstrap';
import { AngularFireAuth } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { Constants, RolesId } from 'src/Constants/Constants';
import { Administrateur } from 'src/Models/Administrateur';
import { AdminProfileService } from '../../../../../demo/dashboard/admin-profile/Admin-Profile-Service';



@Component({
  selector: 'app-nav-right',
  templateUrl: './nav-right.component.html',
  styleUrls: ['./nav-right.component.scss'],
  providers: [NgbDropdownConfig]
})
export class NavRightComponent implements OnInit {
  user;
  imgsrc;
  adminGotTheRole = false;
  constructor(private AUTH: AngularFireAuth, private router: Router) {
    let currentUser: Administrateur = Constants.admin;
    if (currentUser.prenom && currentUser.nom) {
      this.user = currentUser.prenom + " " + currentUser.nom;
    } else {
      this.user = currentUser.userName
    }
    this.imgsrc = Constants.imgsrc;
    if (Constants.admin.rolesGroupe.indexOf(RolesId.profile_admin) !== -1) {
      this.adminGotTheRole = true;

    }
  
  }

  ngOnInit() {
    AdminProfileService.getAdminDetails()
      .subscribe(item => { this.user = item.name; this.imgsrc = item.url });
  }
  profile() {
    this.router.navigateByUrl('/dashboard/profile')
  }
  logout() {
    this.AUTH.auth.signOut();
    this.router.navigateByUrl('')
  }
  settings() {

  }

}
