import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Title } from '@angular/platform-browser';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { Administrateur } from 'src/Models/Administrateur';
import { Constants, RolesId, Database, UpdateType } from 'src/Constants/Constants';
import { RoleService } from '../roles/RoleService';
import { AdminProfileService } from '../admin-profile/admin-profile.service';
import { AdminListService } from './admin-list.service';
import { Justification } from 'src/Models/Justification';
import { Service } from 'src/Services/Service';

// Import shared components
import { Alert } from '../../../theme/shared/components/alert/alert';
import { Card } from '../../../theme/shared/components/card/card';
import { UiModal } from '../../../theme/shared/components/modal/ui-modal/ui-modal';
import { Roles } from '../roles/roles';

@Component({
  selector: 'app-admins-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    Alert,
    Card,
    UiModal,
    Roles
  ],
  templateUrl: './admins-list.html',
  styleUrls: ['./admins-list.scss']
})
export class AdminsList implements OnInit {
  private http = inject(HttpClient);
  private titleService = inject(Title);

  admins: Administrateur[] = [];
  filteredadmins: Administrateur[] = [];

  isLoading = true;
  adminRoles: string[] = []
  type = "";
  alertText = "";
  adminIndex = -1;
  clickedAdmin: Administrateur = new Administrateur();

  window = window;
  adminsColor = []
  propertie;
  justifyingImage

  affectedRoles: {
    role: string;
    status: string;
  }[]
  adminManagementRoles = [
    RolesId.add_admin,
    RolesId.admin_Consultation,
    RolesId.Affect_Role_To_Admin,
    RolesId.block_unblock_admin,
    RolesId.Edit_Admin_Roles,
    RolesId.Make_Admin_Master,
  ]

  adminGotTheRole = false;
  adminCanChangeRoles = false;
  adminCanBlockUnblock = false;
  adminCanMakeOtherMaster = false;
  searchInput: FormControl = new FormControl('');
  nexitticket = false;
  isSubmitted = false;

  constructor() {
    if (Constants.admin.rolesGroupe.indexOf(RolesId.admin_Consultation) !== -1) {
      this.adminGotTheRole = true;
      this.verifyRoles()
    }
  }

  verifyRoles() {
    if (Constants.admin.rolesGroupe.indexOf(RolesId.Edit_Admin_Roles) !== -1) {
      this.adminCanChangeRoles = true;
    }
    if (Constants.admin.rolesGroupe.indexOf(RolesId.block_unblock_admin) !== -1) {
      this.adminCanBlockUnblock = true
    }
    if (Constants.admin.rolesGroupe.indexOf(RolesId.Make_Admin_Master) !== -1) {
      this.adminCanMakeOtherMaster = true;
    }
  }

  async ngOnInit() {
    this.titleService.setTitle("Consulter les Administrateurs");
    this.searchInput.valueChanges.pipe(
      debounceTime(100),
      distinctUntilChanged()
    ).subscribe(value => {
      this.filteradmins(value);
    });
  }

  filteradmins(query: string) {
    console.log("filteeer")
    if (!query) {
      this.filteredadmins = this.admins;
    } else {
      console.log("filtred " + this.filteredadmins.length);
      const lowerCaseQuery = query.toLowerCase();
      this.filteredadmins = this.admins.filter(admin => 
        admin.nom && admin.nom.toString().toLowerCase().includes(lowerCaseQuery)
      );
    }
  }

  ngAfterViewInit() {
    if (this.adminGotTheRole) {
      this.getAllAdmin();
      RoleService.get().subscribe(item => {
        if (item.setAdminRoles) {
          this.adminRoles = item.adminRoles;
          this.affectedRoles = item.affectedRoles
        }
      })
    }
  }

  master(checkbox, img) {
    let checked = checkbox.firstChild.checked
    let confirmed = confirm("Vous êtes sur de changer le type de cet administrateur ?")
    if (!confirmed) {
      checkbox.firstChild.checked = !checked
    } else {
      this.clickedAdmin.isMaster = !this.clickedAdmin.isMaster;
      checkbox.hidden = true;
      img.hidden = false
      if (!this.clickedAdmin.isMaster) {
        if (!this.clickedAdmin.rolesGroupe)
          this.clickedAdmin.rolesGroupe = []
        for (let i = 0; i < this.adminManagementRoles.length; i++) {
          let index = this.clickedAdmin.rolesGroupe.indexOf(this.adminManagementRoles[i])
          if (index != -1)
            this.clickedAdmin.rolesGroupe.splice(index, 1)
        }
      }
      this.admins[this.adminIndex].rolesGroupe = this.clickedAdmin.rolesGroupe;
      this.admins[this.adminIndex].isMaster = this.clickedAdmin.isMaster;
      let admin = this.admins[this.adminIndex]

      this.showAlert("info", "Mise à jour " + this.admins[this.adminIndex].userName + " ...")
      AdminProfileService.updateAdminProfile(admin, UpdateType.MODIFICATION).then(async res => {
        if (res.status) {
          let justification: Justification = new Justification();
          justification.ipAdresse = await Service.getIPAddress(this.http);
          justification.type = "Trace";
          justification.interface = "Les Administrateurs"
          justification.fromCollection = "admin";
          justification.description = (this.clickedAdmin.isMaster == true ? "Donner" : "Retirer") + " les privilèges d'un administrateur supérieur";
          justification.object.id = this.admins[this.adminIndex].id
          await Service.sendJustification(this.http, justification);
          this.showAlert("success", "Mise à jour " + this.admins[this.adminIndex].userName + " terminée avec succès")
        } else {
          this.showAlert("danger", "Mise à jour " + this.admins[this.adminIndex].userName + " terminée avec échec")
        }
        checkbox.hidden = false;
        img.hidden = true
      });
    }
  }

  initialize(adminIndex) {
    if (!this.admins[adminIndex].rolesGroupe) {
      this.admins[adminIndex].rolesGroupe = [];
      this.adminRoles = []
    } else {
      this.adminRoles = this.admins[adminIndex].rolesGroupe
    }
  }

  async getAllAdmin() {
    let result = (await AdminListService.getAdminsAndRefs());
    if (result.status) {
      this.admins = result.administrateurs;
      this.admins.splice(this.getAdminIndex(Constants.admin, this.admins), 1);
      this.admins.forEach(item => {
        item = null
      })
      this.filteredadmins = this.admins
      this.adminsColor.length = this.admins.length;
      this.adminsColor.fill("light")
      this.isLoading = false;
    }
  }

  adminClicked(admin) {
    this.adminsColor.fill('light');
    this.clickedAdmin = admin;
  }

  getAdminIndex(admin: Administrateur, tab: Administrateur[]) {
    let i: number = 0;
    let index: number = -1;
    let repeat = true;
    while (i < tab.length && repeat) {
      if (admin.id == tab[i].id) {
        index = i;
        repeat = !repeat
      }
      i++;
    }
    return index;
  }

  refresh() {
    this.isLoading = true;
    this.getAllAdmin()
  }

  editRoles() {
    let admin = this.clickedAdmin
    RoleService.setMaster(admin.isMaster)
    RoleService.initializeRole(admin)
  }

  saveChanges(editRolesPop) {
    this.showAlert("info", "Mise à jour " + this.admins[this.adminIndex].userName + " ...")
    let admin = this.admins[this.adminIndex];
    this.clickedAdmin.rolesGroupe = this.adminRoles;
    admin.rolesGroupe = this.adminRoles;
    this.admins[this.adminIndex].rolesGroupe = this.clickedAdmin.rolesGroupe;
    editRolesPop.hide();
    AdminProfileService.updateAdminProfile(admin, UpdateType.MODIFICATION).then(async res => {
      if (res.status) {
        this.showAlert("success", "Mise à jour " + this.admins[this.adminIndex].userName + " terminée avec succès")
      } else {
        this.showAlert("danger", "Mise à jour " + this.admins[this.adminIndex].userName + " terminée avec échec")
      }
    });
  }

  showAlert(type: string, text: string) {
    this.type = type;
    this.alertText = text;
    if ((<HTMLInputElement>document.getElementById("alert")))
      (<HTMLInputElement>document.getElementById("alert")).hidden = false;
  }

  blockOrUnblockAdmin(event) {
    let traitement = "";
    this.clickedAdmin.accountStatut == 1 ? traitement = "Blocage" : traitement = "Déblocage"
    let confirmed = confirm("Vous êtes sur de faire le " + traitement.toLowerCase() + " pour cet administrateur ?")
    if (confirmed) {
      event.target.disabled = true
      this.showAlert("info", traitement + " " + this.admins[this.adminIndex].userName + " ...");
      this.clickedAdmin.accountStatut = this.clickedAdmin.accountStatut == 1 ? 2 : 1;
      this.admins[this.adminIndex].accountStatut = this.clickedAdmin.accountStatut;
      AdminProfileService.updateAdminProfile(this.admins[this.adminIndex], UpdateType.MODIFICATION).then(async res => {
        if (res.status) {
          let justification: Justification = new Justification();
          justification.ipAdresse = await Service.getIPAddress(this.http);
          justification.type = "Trace";
          justification.interface = "Les Administrateurs"
          justification.fromCollection = "admin";
          justification.description = traitement + " d'un administrateur";
          justification.object.id = this.admins[this.adminIndex].id
          await Service.sendJustification(this.http, justification);
          this.showAlert("success", traitement + " " + this.admins[this.adminIndex].userName + " terminé avec succès");
        } else {
          this.showAlert("danger", traitement + " " + this.admins[this.adminIndex].userName + " terminé avec échec");
        }
      }).finally(() => {
        event.target.disabled = false
      });
    }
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

  getAdminStatus() {
    let image = "";
    let title = "";
    if (this.admins[this.adminIndex].accountStatut === 2) {
      image = "assets/images/unblock.png"
      title = "unblock"
    }
    else {
      image = "assets/images/block.png"
      title = "block"
    }
    return { image, title }
  }

  getAdminImage(adminIndex) {
    let admin = this.admins[adminIndex];
    let imageUrl = "assets/images/user/anonymous.png";
    if (admin.profileImgUrl != null && admin.profileImgUrl != undefined) {
      imageUrl = admin.profileImgUrl;
    }
    return imageUrl;
  }

  justifying(propertie: string, justificationModal, justification, justifyingImage) {
    if ((<string>justifyingImage.src).indexOf("showInfo.png") !== -1) {
      justification.value = "";
      justificationModal.show()
      this.propertie = propertie;
      this.justifyingImage = justifyingImage;
    }
  }

  async justify(justificationModal, justify) {
    if (justify.value !== "") {
      justificationModal.hide();
      this.justifyingImage.src = "assets/images/loading.gif";
      let justification: Justification = new Justification();
      justification.ipAdresse = await Service.getIPAddress(this.http);
      justification.description = "Voir une donnée cachée"
      justification.type = "Justification";
      justification.interface = "Les Administrateurs"
      justification.fromCollection = "admin";
      justification.justification = justify.value;
      justification.object.id = this.admins[this.adminIndex].id
      justification.object.attribute = this.propertie;
      Service.sendJustification(this.http, justification)
        .then(async result => {
          if (result.status) {
            let res = await Service.getHiddenData(this.http, {
              database: "admins",
              ref: "admin",
              children: [this.clickedAdmin.id],
              value: this.propertie
            })
            if (res.status) {
              this.admins[this.adminIndex][this.propertie] = res.data
              this.justifyingImage.remove();
            } else {
              this.justifyingImage.src = "assets/images/showInfo.png";
            }
          } else {
            this.justifyingImage.src = "assets/images/showInfo.png";
          }
        }).catch(() => {
          this.justifyingImage.src = "assets/images/showInfo.png";
        })
    }
  }

  hoverOn(adminIndex) {
    if (adminIndex !== this.adminIndex)
      this.adminsColor[adminIndex] = "primary"
  }

  hoverOff(adminIndex) {
    if (adminIndex === this.adminIndex) {
      this.adminsColor[adminIndex] = "primary"
    } else {
      this.adminsColor[adminIndex] = "light"
    }
  }
}