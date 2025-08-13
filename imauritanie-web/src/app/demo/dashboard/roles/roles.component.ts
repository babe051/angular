import { Component, OnInit } from '@angular/core';
import { RoleService } from './RoleService';
import { HttpClient } from '@angular/common/http';
import { Role } from 'src/Models/Role';
import { Administrateur } from 'src/Models/Administrateur';
export class AffectedRoles {
  role: string;
  status: string;
}
@Component({
  selector: 'app-roles',
  templateUrl: './roles.component.html',
  styleUrls: ['./roles.component.scss']
})

export class RolesComponent implements OnInit {
  isLoaded = false;
  rolesGroupKeys = [];
  rolesGroupIds = []
  rolesGroupe: any[][] = [[], [], []];
  roleGroupChecked: any[][] = [[], [], []];
  adminRoles: string[] = [];
  snapshotRoles
  isMaster = false;
  affectedRoles: AffectedRoles[] = []
  constructor(
    private http: HttpClient
  ) {

  }

  async ngOnInit() {
    this.snapshotRoles = await RoleService.getAllRoles(this.http)
    RoleService.get().subscribe(item => {
      if (item.resetPage) {
        this.resetPage();
      } else if (item.initRoles) {
        let admin = item.admin;
        if (!this.isLoaded) {
          while (!this.isLoaded);
        }
        this.initRoles(admin);
      } else if (item.master) {
        this.isMaster = item.isMaster;
        this.roleGroupChecked[0] = []
      } else {
      }
    });

    this.initRoles();
  }

  ngAfterViewInit() {
  }

  initRoles(admin?: Administrateur) {

    this.adminRoles = [];
    this.roleGroupChecked = [[], [], []];
    this.rolesGroupe = [[], [], []];

    let allgroupedRoles = this.snapshotRoles;
    let groupedRoles = Object.values(allgroupedRoles);
    for (let i = 0; i < groupedRoles.length; i++) {
      let groupe: any = groupedRoles[i]
      const des = groupe.description
      const id = groupe.id;
      if (this.rolesGroupKeys.length < groupedRoles.length && this.rolesGroupIds.length < groupedRoles.length) {
        this.rolesGroupIds.push(id);
        this.rolesGroupKeys.push(des);
        delete groupe.description
        delete groupe.id
      }
      let roles = Object.values(groupe)
      for (let j = 0; j < roles.length; j++) {
        this.rolesGroupe[i][j] = Object.values(roles[j])
        if (admin && admin.rolesGroupe) {
          this.roleGroupChecked[i][j] = (admin.rolesGroupe.indexOf(this.rolesGroupe[i][j][1]) >= 0)
          if (this.roleGroupChecked[i][j]) {
            this.adminRoles.push(this.rolesGroupe[i][j][1])
          }
        } else {
          this.roleGroupChecked[i][j] = false
        }
      }
    }
    this.affectedRoles = []
    this.isLoaded = true;
  }

  roleCheck(roleGroupIndex, rolesIndex): boolean {
    return this.roleGroupChecked[roleGroupIndex][rolesIndex];
  }

  roleClick(roleGroupIndex, rolesIndex) {
    let affectedRole = new AffectedRoles();
    this.roleGroupChecked[roleGroupIndex][rolesIndex] = !this.roleGroupChecked[roleGroupIndex][rolesIndex];
    if (this.roleGroupChecked[roleGroupIndex][rolesIndex]) {
      this.adminRoles.push(this.rolesGroupe[roleGroupIndex][rolesIndex][1]);
      affectedRole.status = "Ajouté"
    } else {
      let index = this.adminRoles.indexOf(this.rolesGroupe[roleGroupIndex][rolesIndex][1]);
      this.adminRoles.splice(index, 1)
      affectedRole.status = "Supprimer"
    }
    affectedRole.role = this.rolesGroupe[roleGroupIndex][rolesIndex][0];

    let result = this.roleAlreadyAffected(affectedRole, this.affectedRoles);

    if (!result.exist) {
      this.affectedRoles[this.affectedRoles.length] = affectedRole;
    } else {
      this.affectedRoles.splice(result.index, 1)
    }
    RoleService.setAdminRoles(this.adminRoles, this.affectedRoles);
  }


  roleAlreadyAffected(affectedRole: AffectedRoles, affectedRoles: AffectedRoles[]): { exist: boolean, index: number } {
    let exist = false;
    let index = -1
    for (let i = 0; i < affectedRoles.length; i++) {
      if (affectedRole.role === affectedRoles[i].role) {
        exist = true;
        index = i;
      }
    }
    return { exist, index }
  }

  resetPage() {
    this.roleGroupChecked = [[], [], [], []];
    this.adminRoles = []
  }

}
