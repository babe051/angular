import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Justification } from 'src/Models/Justification';
import { DashboardTraceabilityService } from './DashboardTraceabilityService';
import { Administrateur } from 'src/Models/Administrateur';
import { Constants, RolesId } from 'src/Constants/Constants';

@Component({
  selector: 'app-dashboard-traceability',
  templateUrl: './dashboard-traceability.component.html',
  styleUrls: ['./dashboard-traceability.component.scss']
})
export class DashboardTraceabilityComponent implements OnInit {
  isCollapsed = true;
  openDetails: boolean[] = []
  clickedTraceIndex = -1;
  traces: Justification[] = []
  object: any[] = []
  objectName: any[] = [];
  initTraces = true;
  initAdmins = true;
  admins: Administrateur[] = [];
  clickedAdmin: Administrateur = new Administrateur();
  clickedAdminIndex = -1;
  adminsColor: string[] = []
  selectingAdmin = false;

  attributName = ["id", "idUser", "attribute", "emailUser", "affectedRoles", "phoneNumber", "email"];
  attributDescription = ["Id", "Id utilisateur", "Attribut vue", "Adresse email", "Rôles affectés", "Numéro de téléphone", "Adresse email"]
  adminGotTheRole = true;
  constructor(private http: HttpClient) {

  }

  async ngOnInit() {
    if (Constants.admin.rolesGroupe.indexOf(RolesId.Dashbord_Traceability)) {
      await this.getAllTraces();
    }
    else {
      this.adminGotTheRole = false;
    }


  }

  async getAllTraces() {
    let result = await DashboardTraceabilityService.getTraces(this.http);
    result.status == true ? this.traces = (result.traces ? Object.values(result.traces) : []) : []
    this.openDetails.length = this.traces.length
    this.openDetails.fill(false);
    this.initTraces = false;
  }

  async changeCollapsed() {
    this.isCollapsed = !this.isCollapsed;
    if (this.isCollapsed) {
      this.initTraces = true;
      this.selectingAdmin = false;
      await this.getAllTraces();
      this.initTraces = false;
    } else {
      this.selectingAdmin = true;
      this.clickedAdminIndex = -1;
      await this.getAllAdmin()

    }
  }


  openDetail(index, event) {
    this.object = []
    this.objectName = []
    if (this.clickedTraceIndex !== -1)
      event.target.parentElement.parentElement.parentElement.children[this.clickedTraceIndex].children[3].children[0].innerHTML = "Voir Plus"
    if (this.clickedTraceIndex !== index) {
      this.openDetails.fill(false)
      this.clickedTraceIndex = index;
    }
    for (let i in this.traces[index].object) {
      this.object[this.object.length] = this.getDescriptionFromAttribute(this.traces[index].object[i]);
      this.objectName[this.objectName.length] = this.getDescriptionFromAttribute(i)
    }
    this.openDetails[index] = !this.openDetails[index]
    this.openDetails[index] ? event.target.innerHTML = "Voir Moins" : event.target.innerHTML = "Voir Plus";
  }

  getDescriptionFromAttribute(i: string) {
    let index = this.attributName.indexOf(i);

    return index != -1 ? this.attributDescription[index] : i;
  }

  async getAllAdmin() {
    this.initAdmins = true;
    let result = await DashboardTraceabilityService.getAllAdmins(this.http);
    if (result.status) {
      this.admins = result.administrateurs ? Object.values(result.administrateurs) : []
      this.adminsColor.length = this.admins.length;
      this.adminsColor.fill("light")
    }
    this.initAdmins = false;
  }

  async adminClicked(index) {
    if (this.clickedAdminIndex !== index) {
      this.clickedAdmin = this.admins[index];
      this.clickedAdminIndex = index;
      this.adminsColor.fill("light")
      this.adminsColor[index] = "primary"
      this.selectingAdmin = false;
      await this.getTracesByAdminId(this.admins[index].id)
    }
  }

  async getTracesByAdminId(id: string) {
    this.initTraces = true
    let result = await DashboardTraceabilityService.getTracesByAdminId(this.http, id);
    result.status == true ? this.traces = (result.traces ? Object.values(result.traces) : []) : []
    this.initTraces = false
  }

  timestampToDate(timestamp) {
    let date = new Date(timestamp);
    return this.valueOf(date.getDate()) + "/" + this.valueOf(date.getMonth().valueOf() + 1) + "/" + date.getFullYear() + " - " + this.valueOf(date.getHours()) + ":" + this.valueOf(date.getMinutes()) + ":" + this.valueOf(date.getSeconds());
  }

  valueOf(i: number): string {
    if (i < 10) {
      return "0" + i
    }
    return i.toString();
  }

  hoverOn(adminIndex) {
    if (adminIndex !== this.clickedAdminIndex)
      this.adminsColor[adminIndex] = "dark"
  }

  hoverOff(adminIndex) {
    if (adminIndex === this.clickedAdminIndex) {
      this.adminsColor[adminIndex] = "primary"
    } else {
      this.adminsColor[adminIndex] = "light"
    }
  }

}
