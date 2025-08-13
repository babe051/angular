import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Title } from '@angular/platform-browser';
import { AngularFireStorage } from '@angular/fire/storage';
import { debounceTime, distinctUntilChanged, finalize } from 'rxjs/operators';

import { Reclamation } from 'src/Models/reclamation';
import { Demande } from 'src/Models/demande';
import { Constants, RolesId, URLS } from 'src/Constants/Constants';
import { ContributionsModel } from 'src/Models/ContributionsModel';
import { ClaimTags } from 'src/Models/ClaimTags';
import { Administrations } from 'src/Models/Administrations';
import { CategorieService } from './categorie.service';
import { Categories } from 'src/Models/Categories';
import { Tags } from 'src/Models/Tags';

// Import shared components
import { Alert } from '../../../theme/shared/components/alert/alert';
import { Card } from '../../../theme/shared/components/card/card';
import { UiModal } from '../../../theme/shared/components/modal/ui-modal/ui-modal';

@Component({
  selector: 'app-consulter-categorie',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    Alert,
    Card,
    UiModal
  ],
  templateUrl: './consulter-categorie.html',
  styleUrls: ['./consulter-categorie.scss']
})
export class ConsulterCategorie implements OnInit {
  private http = inject(HttpClient);
  private titleService = inject(Title);
  private formBuilder = inject(FormBuilder);
  private storage = inject(AngularFireStorage);

  categorie: Categories[] = [];
  filtredcategorie: Categories[] = [];

  listeCategorieBytype: Categories[] = [];
  listeType: Categories[] = [];
  CategorieBytype: Categories[] = [];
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

  clickedCategorie: Categories = new Categories();
  propertie: any;
  initClaims = false;
  isModerateur = false;
  isSearching = false;
  ischecked = false;
  nexitticket = false;

  mycontributions: ContributionsModel[] = [];
  result: any;
  ClickedClaimUrl?: string = "";
  ClickedClaimPosUrl = "";
  TagsClaim?: ClaimTags[] = [];
  public isloading: boolean = false;
  adminGotTheRoleofTrait: boolean = false;
  public isSubmited: boolean = false;

  flags = ["Tags rectangulaires", "Tags Ordonnées", "CheckList", "Tags Évaluables", "Tags avec plus d'info", "Affiché sur le map", "Accessible via Qrcode", "Dans my location", "Ses tags sont Évaluables"]

  selectedFlags: string[] = [];

  Flagsbin: Record<string, any> = {
    "Tags rectangulaires": 1,
    "Tags Ordonnées": 2,
    "CheckList": 4,
    "Tags Évaluables": 8,
    "Tags avec plus d'info": 16,
    "Affiché sur le map": 32,
    "Accessible via Qrcode": 64,
    "Dans my location": 128,
    "Ses tags sont Évaluables": 256,
  };

  file: File;
  clickedAdminCatego: string;
  ClickCategorieTags: Tags[] = [];
  tags: Tags[] = [];

  ModifyForm: FormGroup;
  searchInput: FormControl = new FormControl('');

  constructor() { }

  ngOnInit() {
    this.titleService.setTitle('Consulter les Catégories');
    this.initializecategorie()
    this.initilaseTags();

    this.ModifyForm = this.formBuilder.group({
      nomfr: ['',],
      nomar: [''],
      pin: [''],
      urlc: [''],
      isShow: [''],
    });

    this.searchInput.valueChanges.pipe(
      debounceTime(100),
      distinctUntilChanged()
    ).subscribe(value => {
      this.filtercatgorie(value);
    });
  }

  filtercatgorie(query: string) {
    console.log("filteeer")
    if (!query) {
      this.filtredcategorie = this.categorie;
    } else {
      console.log("filtred " + this.filtredcategorie.length);
      const lowerCaseQuery = query.toLowerCase();
      this.filtredcategorie = this.categorie.filter(cat => 
        cat.nomfr && cat.nomfr.toString().toLowerCase().includes(lowerCaseQuery)
      );
    }
  }

  updateSelectedFlags(flag: string): void {
    const index = this.selectedFlags.indexOf(flag);

    if (index === -1) {
      this.selectedFlags.push(flag);
    } else {
      this.selectedFlags.splice(index, 1);
    }
  }

  onTagSelected(tag: Tags): void {
    const index = this.ClickCategorieTags.findIndex(selectedTag => selectedTag.id === tag.id);

    if (index === -1) {
      this.ClickCategorieTags.push(tag);
    } else {
      this.ClickCategorieTags.splice(index, 1);
    }
    console.log("leeeen " + this.ClickCategorieTags.length)
  }

  isSelected(tag: Tags): boolean {
    return this.ClickCategorieTags.some(selectedTag => selectedTag.id === tag.id);
  }

  async ModifierCategorie() {
    try {
      this.isSubmited = true;
      const tagsList: string[] = this.ClickCategorieTags.map(tag => tag.id);

      if (this.file) {
        console.log('hoooon ')
        const path = 'categorie-path';
        const filePath = `${path}/${this.file.name}`;
        const fileNameWithoutExtension = this.file.name.split('.').slice(0, -1).join('.');

        const storageRef = this.storage.ref(filePath);
        const uploadTask = this.storage.upload(filePath, this.file);

        uploadTask.snapshotChanges().pipe(
          finalize(() => {
            storageRef.getDownloadURL().subscribe(async (downloadURL) => {
              console.log('Image uploaded. Download URL:', downloadURL);

              let categorie: Categories = {
                id: this.clickedCategorie.id,
                pin: fileNameWithoutExtension,
                tags: tagsList,
                urlc: downloadURL,
                isShow: this.ischecked == false ? 0 : 1,
                nomar: this.ModifyForm.value.nomar,
                nomfr: this.ModifyForm.value.nomfr,
              }

              const result = (await CategorieService.ModifyCategorie(categorie));
              //@ts-ignore
              if (result.status) {
                document.getElementById("closeModify").click();
                this.showAlert("success", "Categorie modifiée !");
                this.resetPage();
              } else {
                document.getElementById("closeModify").click();
                this.showAlert("danger", "Categorie n'est pas modifiée");
              }
            });
          })
        ).subscribe();

      } else {
        console.log('hoooon 1')

        let categorie: Categories = {
          id: this.clickedCategorie.id,
          pin: this.clickedCategorie.pin,
          tags: tagsList,
          urlc: this.ModifyForm.value.urlc,
          isShow: this.ischecked == false ? 0 : 1,
          nomar: this.ModifyForm.value.nomar,
          nomfr: this.ModifyForm.value.nomfr,
        }

        const result = (await CategorieService.ModifyCategorie(categorie));
        //@ts-ignore
        if (result.status) {
          document.getElementById("closeModify").click();
          this.showAlert("success", "Categorie modifiée !");
          this.resetPage();
        } else {
          document.getElementById("closeModify").click();
          this.showAlert("danger", "Categorie n'est pas modifiée");
        }
      }

      this.isSubmited = false;
    } catch (e) {
      console.log("erooor " + JSON.stringify(e))
      document.getElementById("closeModify").click();
      this.showAlert("danger", "Une ereur est survenue");
      this.isSubmited = false;
    }
  }

  updateisShecked() {
    this.ischecked = !this.ischecked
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

  async initilaseTags() {
    const result = (await CategorieService.getAllTags());
    console.log("res " + result)
    this.tags = (result.tags ? Object.values(result.tags) : []);
  }

  getStars(starCount: number): any[] {
    return new Array(starCount);
  }

  getStatus(status: number): string {
    var st = "Non traitée "
    if (status == 1) { st = "En Cours" } else if (status == 2) { st = "traitée" }
    return st;
  }

  Flagsbinary: Record<string, any> = {
    "Tags rectangulaires": 1,
    "Tags Ordonnées": 10,
    "CheckList": 100,
    "Tags Évaluables": 1000,
    "Tags avec plus d'info": 10000,
    "Affiché sur le map": 100000,
    "Accessible via Qrcode": 1000000,
    "Dans my location": 10000000,
    "Ses tags sont Évaluables": 100000000,
  };

  async clickRec(cat) {
    this.selectedFlags = []
    this.clickedCategorie = null;
    this.clickedAdminCatego = ''
    this.ClickCategorieTags = [];
    this.clickedCategorie = cat;
    if (this.clickedCategorie.tags) {
      this.ClickCategorieTags = this.tags.filter(tag => this.clickedCategorie.tags.includes(tag.id));
    }

    console.log("taaaaaa " + this.tags.length)
    CategorieService.setClaim(this.clickedCategorie);
  }

  roleCheck(flag: string): boolean {
    return this.selectedFlags.includes(flag);
  }

  objectToBase64String(obj) {
    const jsonString = JSON.stringify(obj);
    const base64String = btoa(jsonString);
    return base64String;
  }

  bitwiseAndBinary(binary1: string, binary2: string): string {
    const maxLength = Math.max(binary1.length, binary2.length);
    binary1 = binary1.padStart(maxLength, '0');
    binary2 = binary2.padStart(maxLength, '0');
    let result = '';
    for (let i = 0; i < maxLength; i++) {
      const bit1 = parseInt(binary1[i]);
      const bit2 = parseInt(binary2[i]);
      const resultBit = bit1 & bit2;
      result += resultBit.toString();
    }

    const withoutLeadingZeros = result.replace(/^0+/, '');
    console.log("res " + withoutLeadingZeros + "  ")
    return withoutLeadingZeros;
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

  async initializecategorie() {
    this.initClaims = true;

    const result = (await CategorieService.getAllcategories());
    console.log("res " + result)
    this.CategorieBytype = (result.categories ? Object.values(result.categories) : []);

    this.typeExiste = true;
    this.categorie = this.CategorieBytype.reverse();
    this.filtredcategorie = this.categorie
    this.initClaims = false;
    console.log("caaaaaaaat len " + this.categorie.length.toString())
  }

  async ShowModifyAdministration() {
    this.ModifyForm.get('nomfr').setValue(this.clickedCategorie.nomfr);
    this.ModifyForm.get('nomar').setValue(this.clickedCategorie.nomar);
    this.ModifyForm.get('pin').setValue(this.clickedCategorie.pin);
    this.ModifyForm.get('isShow').setValue(this.clickedCategorie.isShow);
    this.clickedCategorie.isShow == 1 ? this.ischecked = true : this.ischecked = false;
  }

  CheckIsChecked(): boolean {
    return this.ischecked;
  }

  map(visible: number): string {
    if (visible == 1) {
      return "Oui";
    } else {
      return 'Non';
    }
  }

  uploadImage(event: any) {
    this.file = event.target.files[0];
  }

  async ModifyAdministrations() {
    try {
      const flags: number = this.selectedFlags.reduce((sum, flag) => sum + this.Flagsbin[flag], 0);
      const tagsList: string[] = this.ClickCategorieTags.map(tag => tag.id);
      const Tagss: string = tagsList.join(',');
    } catch (e) {
      console.log("erooor " + e)
      document.getElementById("closeModify").click();
      this.showAlert("danger", "Une ereur est survenue");
    }
  }

  showAlert(type: string, text: string) {
    this.type = type;
    this.alertText = text;
    if ((<HTMLInputElement>document.getElementById("alert")))
      (<HTMLInputElement>document.getElementById("alert")).hidden = false;
  }

  resetPage() {
    this.ModifyForm.reset();
    this.selectedFlags = []
  }
}