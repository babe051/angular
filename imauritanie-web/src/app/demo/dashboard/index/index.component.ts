import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Constants, } from 'src/Constants/Constants';
import { Administrateur } from 'src/Models/Administrateur';
import { HttpClient } from '@angular/common/http';
import { RoleService } from '../roles/RoleService';
import { IndexService } from './IndexServices';
import { Router } from '@angular/router';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.scss']
})
export class IndexComponent implements OnInit {

  constructor(
    private http: HttpClient,
    private router: Router,
    private title:Title
  ) {
    
   }

  async ngOnInit() {
    //this.title.setTitle("Tableau de bord"); 
    //await this.initDashbord();
    Constants.redirect = true;
    this.router.navigate(["/dashboard/manager"])
    
  }

  async initAllRoles() {

  }

  // async initDashbord() {
  //   let result = await IndexService.getDashboard(this.http);
  //   Constants.dashbord = result.status ? result.dash : null;
  // }

}
