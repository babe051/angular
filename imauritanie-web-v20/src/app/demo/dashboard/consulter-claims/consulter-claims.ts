import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Title } from '@angular/platform-browser';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { Reclamation } from 'src/Models/reclamation';
import { ClaimService } from './claims.service';
import { Demande } from 'src/Models/demande';
import { Constants, RolesId, URLS } from 'src/Constants/Constants';
import { ContributionsModel } from 'src/Models/ContributionsModel';
import { ClaimTags } from 'src/Models/ClaimTags';

// Import shared components
import { Alert } from '../../../theme/shared/components/alert/alert';
import { Card } from '../../../theme/shared/components/card/card';
import { ClaimDetails } from './claim-details/claim-details';

@Component({
  selector: 'app-consulter-claims',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    Alert,
    Card,
    ClaimDetails
  ],
  templateUrl: './consulter-claims.html',
  styleUrls: ['./consulter-claims.scss']
})
export class ConsulterClaims implements OnInit {
  private http = inject(HttpClient);
  private titleService = inject(Title);

  reclamations: ContributionsModel[] = [];
  filteredreclamations: ContributionsModel[] = [];
  listeClaimBytype: ContributionsModel[] = [];
  listeType: ContributionsModel[] = [];
  ClaimBytype: ContributionsModel[] = [];
  DemandeBytype: Demande[] = [];
  window = window;

  type = '';
  alertText = '';
  ValueCalim: String = '';
  typec: number;
  indexType: number;
  reclamationColor: string[] = [];
  clickedIndex = -1;
  searching = false;
  typeExiste = false;

  clickedRec: ContributionsModel = new ContributionsModel();
  propertie: any;
  initClaims = false;
  isModerateur = false;
  excludeNumbers = ["+22236326160", "+22232441431", "+22243568938", "+22248371158", "+22247328182", "+22222229134", "+22241948445", "36326160", "47328182"];

  mycontributions: ContributionsModel[] = [];
  result: any;
  ClickedClaimUrl?: string = "";
  ClickedClaimPosUrl = "";
  TagsClaim?: ClaimTags[] = [];
  public isloading: boolean = false;
  adminGotTheRoleofTrait: boolean = false;
  isSearching = false;
  nexitticket = false;

  searchInput: FormControl = new FormControl('');
  adminsuser = Constants.admin.administration

  constructor() { }

  ngOnInit() {
    this.titleService.setTitle('Consulter les Réclamations');
    this.initilaseClaims()
    if (Constants.admin.rolesGroupe.indexOf(RolesId.Rec_Traitement)) {
      this.adminGotTheRoleofTrait = true;
    }
    else {
      this.adminGotTheRoleofTrait = false;
    }

    this.searchInput.valueChanges.pipe(
      debounceTime(100),
      distinctUntilChanged()
    ).subscribe(value => {
      this.filterclaim(value);
    });
  }

  filterclaim(query: string) {
    console.log("filteeer")
    if (!query) {
      this.filteredreclamations = this.reclamations;
    } else {
      console.log(" filtred " + this.filteredreclamations.length)
      this.filteredreclamations = this.reclamations.filter(rec => rec.numero && rec.numero.toString().includes(query));
    }
  }

  myFunction() {
    document.getElementById('myDropdown').classList.toggle('show');
    const x = document.getElementById('contenuUtlisateur');
    if (x.style.display === 'none') {
      x.style.display = 'block';
    } else {
      x.style.display = 'none';
    }
  }

  getStars(starCount: number): any[] {
    return new Array(starCount);
  }

  getStatus(status: number): string {
    var st = "Non traitée "
    if (status == 1) { st = "En Cours" } else if (status == 2) { st = "traitée" }
    return st;
  }

  clickRec(claim) {
    this.clickedRec = claim;
    if (this.clickedRec.url) {
      this.ClickedClaimUrl = this.clickedRec.url.toString().substring(
        this.clickedRec.url.indexOf(']') + 1,
        this.clickedRec.url.length,
      );
    }
    if (this.clickedRec.positionUser) {
      this.ClickedClaimPosUrl =
        'https://www.google.com/maps?q=' +
        this.clickedRec.positionUser.lat +
        ',' +
        this.clickedRec.positionUser.lon
    }
    this.TagsClaim = []
    for (let i = 0; i < this.clickedRec.tags.length; i++) {
      var include = this.clickedRec.tags![i].includes("-");
      console.log("inculde " + this.clickedRec.tags[i].includes("-"));

      if (include) {
        var c = new ClaimTags();
        var t = this.clickedRec.tags[i].split("-");
        console.log("st " + t[2])
        c.nom = t[0];
        c.description = t[1];
        c.stars = t[2] == "null" ? 6 : Number(t[2]);
        c.color = t[3] == 'null' ? "#e0e0e0" : Number(t[3]) == 1 ? "#7FFFD4" : "#E27F7F";
        c.ordre = t[4];
        this.TagsClaim.push(c)
      }
      else {
        var c = new ClaimTags();
        c.nom = this.clickedRec.tags[i];
        c.description = undefined;
        c.stars = 6;
        c.color = "#e0e0e0";
        c.ordre = undefined;
        this.TagsClaim.push(c);
      }
    }
    ClaimService.setClaim(this.clickedRec);
    console.log("pos " + this.clickedRec.status)
  }

  async Updaterec(status: number) {
    this.isloading = true;
    console.log("updatee rec " + status);
    try {
      const idUser = this.clickedRec.idUser != null ? this.clickedRec.idUser : "";
      console.log("idddd " + idUser)
      const result = (await ClaimService.UpdateClaim(idUser, this.clickedRec.idClaim, status, this.clickedRec.Adminnom, this.timestampToDate(this.clickedRec.date), this.clickedRec.numero));
      this.showAlert("success", "Les informations ont été modifiées avec succès");

      this.isloading = false;
      this.clickedRec.status = this.clickedRec.status + 1;
    } catch (e) {
      this.showAlert("danger", "Une ereur est survenue");
      this.isloading = false;
    }
  }

  async Archiver() {
    this.isloading = true;
    const result = (await ClaimService.Archiver(this.clickedRec)) as any;
    console.log("st " + result.status)
    try {
      if (result.status) {
        this.isloading = false;
        this.clickedIndex = -1;

        this.showAlert("success", "Les informations ont été modifiées avec succès");
        this.initilaseClaims()

      } else {
        this.isloading = false;
        this.showAlert("danger", "Une ereur est survenue !");
      }
    } catch (e) {
      this.isloading = false;
      this.showAlert("danger", "Une ereur est survenue !");
    }
  }

  timestampToDate(timestamp) {
    const date = new Date(timestamp);
    return this.valueOf(date.getDate()) + '/' + this.valueOf(date.getMonth().valueOf() + 1) + '/' + date.getFullYear() + ' - ' + this.valueOf(date.getHours()) + ':' + this.valueOf(date.getMinutes()) + ':' + this.valueOf(date.getSeconds());
  }

  valueOf(i: number): string {
    if (i < 10) {
      return '0' + i;
    }
    return i.toString();
  }

  hoverOn(claimIndex) {
    this.reclamationColor[claimIndex] = 'dark';
  }

  hoverOff(claimIndex) {
    if (claimIndex === this.clickedIndex) {
      this.reclamationColor[claimIndex] = 'primary';
    } else {
      this.reclamationColor[claimIndex] = 'light';
    }
  }

  filterFunction() {
    let input, output, filter, ul, li, a, i, administrations, j;
    input = document.getElementById('newsearch');
    filter = input.value.toUpperCase();
    const div = document.getElementById('myDropdown');
    i = div.getElementsByTagName('dt');
    for (j = 0; j < i.length; j++) {
      const txtValue = i[j].textContent || i[j].innerText;

      if (txtValue.toUpperCase().indexOf(filter) > -1) {
        i[j].style.display = '';
      } else {
        i[j].style.display = 'none';
      }
    }
  }

  showAlert(type: string, text: string) {
    this.type = type;
    this.alertText = text;
    if ((<HTMLInputElement>document.getElementById("alert")))
      (<HTMLInputElement>document.getElementById("alert")).hidden = false;
  }

  checkstp(numero) {
    if (!Constants.admin.administration.includes('stp') && !this.excludeNumbers.includes(numero)) {
      return true;
    } else {
      return false;
    }
  }

  async initilaseClaims() {
    this.initClaims = true;
    console.log(" is modrateur " + Constants.admin.rolesGroupe.indexOf(RolesId.moderateur))
    let administration = Constants.admin.administration;

    console.log("myadminnn " + this.adminsuser)
    if (Constants.admin.rolesGroupe.indexOf(RolesId.moderateur) != -1) {
      this.isModerateur = true;

      const result = (await ClaimService.getAllClaims());
      console.log("res " + result)
      this.ClaimBytype = (result.contributions ? Object.values(result.contributions) : []);

      this.reclamations = this.ClaimBytype;

      this.reclamations.sort((a: ContributionsModel, b: ContributionsModel) => {
        const dateA = a.date || 0;
        const dateB = b.date || 0;
        return dateB - dateA;
      });
      this.filteredreclamations = this.reclamations;

      this.typeExiste = true;
      this.initClaims = false;
      console.log("totaaal " + this.reclamations.length)

    } else {

      console.log("hoon ")
      let administration = Constants.admin.administration;

      console.log("myadminnn " + administration)
      for (let i = 0; i < administration.length; i++) {
        console.log("myadminnn " + administration[i])

        const result = (await ClaimService.getTypeClaims(administration[i]));
        console.log("res " + result)
        this.ClaimBytype = (result.contributions ? Object.values(result.contributions) : []).concat(this.ClaimBytype);
      }
      this.reclamations = this.ClaimBytype;

      this.typeExiste = true;

      this.reclamations.sort((a: ContributionsModel, b: ContributionsModel) => {
        const dateA = a.date || 0;
        const dateB = b.date || 0;
        return dateB - dateA;
      });
      this.filteredreclamations = this.reclamations

      this.initClaims = false;
      console.log("totaaal " + this.reclamations.length)
    }
  }

  endSearch() {
    this.isSearching = false;
  }

  async GetClaimsBynum(numero: String) {
    this.isSearching = true
    console.log("nuuuum " + numero)

    this.isSearching
    this.initClaims = true;

    this.reclamations = this.reclamations.filter(reclamation => reclamation.numero === "+222" + numero);

    this.typeExiste = true;
    this.initClaims = false;
    console.log("totaaal " + this.reclamations.length)
    this.isSearching = false
  }
}