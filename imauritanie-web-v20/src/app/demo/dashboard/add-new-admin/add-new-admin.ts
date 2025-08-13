import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AngularFireAuth } from '@angular/fire/auth';
import { HttpClient } from '@angular/common/http';

import { RolesGroupe } from 'src/Models/RolesGroupe';
import { Administrateur } from 'src/Models/Administrateur';
import { Constants, RolesId } from 'src/Constants/Constants';
import { AddNewAdminService } from './add-new-admin.service';
import { Role } from 'src/Models/Role';
import { RoleService } from '../roles/RoleService';
import { Service } from 'src/Services/Service';
import { Justification } from 'src/Models/Justification';
import { Administrations } from 'src/Models/Administrations';

// Import shared components (these need to be standalone too)
import { Alert } from '../../../theme/shared/components/alert/alert';
import { Card } from '../../../theme/shared/components/card/card';
import { Roles } from '../roles/roles';

@Component({
  selector: 'app-add-new-admin',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    Alert,
    Card,
    Roles
  ],
  templateUrl: './add-new-admin.html',
  styleUrls: ['./add-new-admin.scss']
})
export class AddNewAdminComponent implements OnInit {
  private auth = inject(AngularFireAuth);
  private formBuilder = inject(FormBuilder);
  private http = inject(HttpClient);

  type = "";
  alertText = "";
  adminToAdd: Administrateur;
  adminRoles: string[] = []
  AddForm: FormGroup;
  isMaster = false;
  isSubmitted = false;

  adminGotTheRole = false
  adminCanSeeRoles = false;
  administrations: Administrations[] = [];

  options = [];
  listofSelectedAdmin: string[] = [];
  listofSelectedAdminnom: string[] = [];
  
  selectedOption: string = '';

  constructor() {
    if (Constants.admin.rolesGroupe.indexOf(RolesId.add_admin) !== -1) {
      this.adminGotTheRole = true
      if (Constants.admin.rolesGroupe.indexOf(RolesId.Affect_Role_To_Admin) !== -1) {
        this.adminCanSeeRoles = true
      }
    }
  }

  ngOnInit() {
    this.AddForm = this.formBuilder.group({
      email: ['', Validators.required],
      nom: [''],
      prenom: [''],
      phoneNumber: [''],
      selectedOption:['']
    });
    this.initilaseAdministartion();
    RoleService.get().subscribe(item => {
      if (item.adminRoles) {
        this.adminRoles = item.adminRoles;
      }
    })
  }

  ngAfterViewInit() {

  }

  addItem() {
    if (this.AddForm.value.selectedOption && !this.listofSelectedAdmin.includes(this.AddForm.value.selectedOption)) {
      this.listofSelectedAdmin.push(this.AddForm.value.selectedOption);
      const admid = this.AddForm.value.selectedOption;
      this.listofSelectedAdminnom.push(this.getAdministrationById(admid).frnomapp)
    }
  }

  deleteItem(index: number) {
    this.listofSelectedAdmin.splice(index, 1);
    this.listofSelectedAdminnom.splice(index, 1)
    if (this.listofSelectedAdmin.length === 0) {
      this.AddForm.value.selectedOption = null;
    }
  }

  master() {
    this.isMaster = !this.isMaster
    RoleService.setMaster(this.isMaster)
  }

  getAdministrationById(id: string): Administrations | undefined {
    return this.administrations.find(admin => admin.id === id);
  }

  async initilaseAdministartion() {
    const result = (await AddNewAdminService.getAllAdministration());
    console.log("res " + result)
    this.administrations = (result.administration ? Object.values(result.administration) : []);
    this.options = this.administrations.map(admin => ({
      value: admin.id,
      label: admin.nomfr,
    }));
  }

  async addAdmin() {
    try {
      if (this.AddForm.value.email !== "") {
        let email = <string>this.AddForm.value.email;
        const regex = "^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$";
        
        if (email.match(regex)) {
          var adminstration: string[] = []; 
          if (!this.adminRoles.includes('moderator')) {
            adminstration = this.listofSelectedAdmin
          } else {
            adminstration.push("all")
          }
          this.isSubmitted = true;
          this.showAlert("info", "Ajout de l'administrateur . . .");
          let email: string = this.AddForm.value.email;
          let admin: Administrateur = {
            nom: this.AddForm.value.nom,
            prenom: this.AddForm.value.prenom,
            phoneNumber: this.AddForm.value.phoneNumber,
            isMaster: this.isMaster,
            rolesGroupe: this.adminRoles,
            email: email,
            administration: adminstration
          }
          console.log("adm : " + adminstration.toString())
          console.log("email : " + email)
          console.log("prenom : " + this.AddForm.value.prenom)
          console.log("phoneNumber : " + this.AddForm.value.phoneNumber)
          console.log("nom : " + this.AddForm.value.nom)
          
          let result = await AddNewAdminService.createNewAdmin(admin, false);
          //@ts-ignore
          if (result.status) {
            await this.auth.auth.sendPasswordResetEmail(email);
            this.showAlert("success", "Administrateur ajouté!");
            this.resetPage();
          } else {
            //@ts-ignore
            this.showAlert("danger", "Administrateur n'est pas ajouté");
          }
          this.isSubmitted = false;
        } else {
          this.showAlert("danger", "Le format de l'email est incorrect")
        }
      } else {
        this.showAlert("danger", "Certains champs sont vides")
      }
    } catch (e) {
      console.log("erooor " + e)
    }
  }

  showAlert(type: string, text: string) {
    this.type = type;
    this.alertText = text;
    if ((<HTMLInputElement>document.getElementById("alert")))
      (<HTMLInputElement>document.getElementById("alert")).hidden = false;
  }

  resetPage() {
    this.AddForm.reset();
    this.isSubmitted = false;
    RoleService.resetPage();
    this.isMaster = false
    RoleService.setMaster(this.isMaster)
  }
}