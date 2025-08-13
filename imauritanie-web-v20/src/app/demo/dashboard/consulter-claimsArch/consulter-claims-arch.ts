import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Title } from '@angular/platform-browser';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { Reclamation } from 'src/Models/reclamation';
import { ClaimArchService } from './claim-arch.service';
import { Demande } from 'src/Models/demande';
import { Constants, RolesId, URLS } from 'src/Constants/Constants';
import { ContributionsModel } from 'src/Models/ContributionsModel';
import { ClaimTags } from 'src/Models/ClaimTags';

// Import shared components
import { Alert } from '../../../theme/shared/components/alert/alert';
import { Card } from '../../../theme/shared/components/card/card';

@Component({
  selector: 'app-consulter-claims-arch',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    Alert,
    Card
  ],
  templateUrl: './consulter-claims-arch.html',
  styleUrls: ['./consulter-claims-arch.scss']
})
export class ConsulterClaimsArch implements OnInit {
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
  nexitticket = false;

  mycontributions: ContributionsModel[] = [];
  result: any;
  ClickedClaimUrl?: string = "";
  ClickedClaimPosUrl = "";
  TagsClaim?: ClaimTags[] = [];
  public isloading: boolean = false;
  adminGotTheRoleofTrait: boolean = false;

  searchInput: FormControl = new FormControl('');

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
    this.reclamationColor.fill('light');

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
    ClaimArchService.setClaim(this.clickedRec);
    console.log("pos " + this.clickedRec.status)
  }

  async Archiver() {
    this.isloading = true;
    const result = (await ClaimArchService.DesArchiver(this.clickedRec)) as any;
    console.log("st " + result.status)
    try {
      if (result.status) {
        this.isloading = false;
        this.clickedIndex = -1;
        await this.initilaseClaims()
        this.showAlert("success", "Les informations ont été modifiées avec succès");
      } else {
        this.isloading = false;
      }
    } catch (e) {
      this.isloading = false;
      this.showAlert("danger", "Une ereur est survenue !");
    }
  }

  showAlert(type: string, text: string) {
    this.type = type;
    this.alertText = text;
    if ((<HTMLInputElement>document.getElementById("alert")))
      (<HTMLInputElement>document.getElementById("alert")).hidden = false;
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

  async initilaseClaims() {
    this.initClaims = true;

    if (Constants.admin.rolesGroupe.indexOf(RolesId.moderateur)) {
      this.isModerateur = true;

      const result = (await ClaimArchService.getAllClaimsArch());
      console.log("res " + result)
      this.ClaimBytype = (result.contributions ? Object.values(result.contributions) : []);

      this.reclamations = this.ClaimBytype;

      this.typeExiste = true;
      this.reclamations.forEach((reclamation: ContributionsModel) => {
        if (reclamation.numero === "+22210000000" || reclamation.numero === "") {
          reclamation.numero = "Anonyme";
        }
      });
      this.reclamations.sort((a: ContributionsModel, b: ContributionsModel) => {
        const dateA = a.date || 0;
        const dateB = b.date || 0;
        return dateB - dateA;
      });

      this.filteredreclamations = this.reclamations;
      this.initClaims = false;
      console.log("totaaal " + this.reclamations.length)

    } else {
      let administration = Constants.admin.administration;
      for (let i = 0; i < administration.length; i++) {

        const result = (await ClaimArchService.getTypeClaims(administration[i]));
        console.log("res " + result)
        this.ClaimBytype = (result.contributions ? Object.values(result.contributions) : []).concat(this.ClaimBytype);
      }
      this.reclamations = this.ClaimBytype;

      this.typeExiste = true;
      this.reclamations.forEach((reclamation: ContributionsModel) => {
        if (reclamation.numero === "+22210000000" || reclamation.numero === "") {
          reclamation.numero = "Anonyme";
        }
      });
      this.reclamations.sort((a: ContributionsModel, b: ContributionsModel) => {
        const dateA = a.date || 0;
        const dateB = b.date || 0;
        return dateB - dateA;
      });

      this.filteredreclamations = this.reclamations;

      this.initClaims = false;
      console.log("totaaal " + this.reclamations.length)
    }
  }

  async GetClaimsBynum(numero: String) {
    this.initClaims = true;
    this.reclamations = [];
    this.ClaimBytype = [];
    let administration = Constants.admin.administration;
    for (let i = 0; i < administration.length; i++) {

      const result = (await ClaimArchService.getClaimsByNum(administration[i], "+222" + numero));
      console.log("res " + result)
      this.ClaimBytype = (result.contributions ? Object.values(result.contributions) : []).concat(this.ClaimBytype);
    }
    this.reclamations = this.ClaimBytype;

    this.typeExiste = true;
    this.reclamations = this.ClaimBytype.reverse();

    this.initClaims = false;
    console.log("totaaal " + this.reclamations.length)
  }
}