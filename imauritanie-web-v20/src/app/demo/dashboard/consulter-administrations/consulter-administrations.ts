import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Title } from '@angular/platform-browser';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { Reclamation } from 'src/Models/reclamation';
import { Demande } from 'src/Models/demande';
import { Constants, RolesId, URLS } from 'src/Constants/Constants';
import { ContributionsModel } from 'src/Models/ContributionsModel';
import { ClaimTags } from 'src/Models/ClaimTags';
import { Administrations } from 'src/Models/Administrations';
import { AdministrationsService } from './administrations.service';
import { Categories } from 'src/Models/Categories';
import { Tags } from 'src/Models/Tags';

// Import shared components
import { Alert } from '../../../theme/shared/components/alert/alert';
import { Card } from '../../../theme/shared/components/card/card';
import { UiModal } from '../../../theme/shared/components/modal/ui-modal/ui-modal';

@Component({
  selector: 'app-consulter-administrations',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    Alert,
    Card,
    UiModal
  ],
  templateUrl: './consulter-administrations.html',
  styleUrls: ['./consulter-administrations.scss']
})
export class ConsulterAdministrations implements OnInit {
  private http = inject(HttpClient);
  private titleService = inject(Title);
  private formBuilder = inject(FormBuilder);

  administrations: Administrations[] = [];
  filtredadministrations: Administrations[] = [];

  listeClaimBytype: Administrations[] = [];
  listeType: Administrations[] = [];
  ClaimBytype: Administrations[] = [];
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

  clickedAdmin: Administrations = new Administrations();
  deeplink = '';
  propertie: any;
  initClaims = false;
  isModerateur = false;
  isSearching = false;
  isExpire = false;
  initQrcode = false;
  isSubmitted = false;
  nexitticket = false;

  timestamp: number = 134555455;
  selectedDate: string = '';

  mycontributions: ContributionsModel[] = [];
  result: any;
  ClickedClaimUrl?: string = "";
  ClickedClaimPosUrl = "";
  TagsClaim?: ClaimTags[] = [];
  public isloading: boolean = false;
  adminGotTheRoleofTrait: boolean = false;
  searchInput: FormControl = new FormControl('');
  filteredTags: Tags[] = [];
  searchText: string = '';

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

  clickedAdminCatego: string;
  ClickAdadminTags: Tags[] = [];
  tags: Tags[] = [];

  ModifyForm: FormGroup;

  constructor() { }

  ngOnInit() {
    this.titleService.setTitle('Consulter les Réclamations');
    this.initilaseAdministrations()
    this.initilaseTags();
    if (Constants.admin.rolesGroupe.indexOf(RolesId.Rec_Traitement)) {
      this.adminGotTheRoleofTrait = true;
    }
    else {
      this.adminGotTheRoleofTrait = false;
    }
    this.ModifyForm = this.formBuilder.group({
      nomfr: ['',],
      nomar: [''],
      mail: [''],
      phoneNumber: [''],
      guidear: [''],
      guidefr: [''],
      latitude: [''],
      longitutide: [''],
      maxselec: [''],
      selectedOption: ['']
    });

    this.searchInput.valueChanges.pipe(
      debounceTime(100),
      distinctUntilChanged()
    ).subscribe(value => {
      this.filteradminstration(value);
    });
  }

  filteradminstration(query: string) {
    console.log("filteeer")
    if (!query) {
      this.filtredadministrations = this.administrations;
    } else {
      this.administrations
      console.log("filtred " + this.filtredadministrations.length);
      const lowerCaseQuery = query.toLowerCase();
      this.filtredadministrations = this.administrations.filter(admin => 
        admin.frnomapp && admin.frnomapp.toString().toLowerCase().includes(lowerCaseQuery)
      );
    }
  }

  convertToTimestamp(): void {
    if (this.selectedDate) {
      const date = new Date(this.selectedDate);
      this.timestamp = date.getTime();
    } else {
      this.timestamp = null;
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

  Expire() {
    this.isExpire = !this.isExpire
    AdministrationsService.setIsExpire(this.isExpire)
  }

  async GetAdminBynom(nom: string) {
    this.isSearching = true
    this.initClaims = true;
    this.administrations = this.administrations.filter(admins => admins.nomfr.includes(nom));
    this.typeExiste = true;
    this.initClaims = false;
    console.log("totaaal " + this.administrations.length)
    this.isSearching = false
  }

  urlShort(longUrl: string): Promise<string> {
    console.log("urlShort start");

    const apiKey = "AIzaSyAUN37wRaUKPUaa7iTGu1p03_uIMr5W6o0";
    const url = `https://firebasedynamiclinks.googleapis.com/v1/shortLinks?key=${apiKey}`;

    const postData = {
      "longDynamicLink": `https://tselampay.page.link/?link=${longUrl}`,
      "suffix": { "option": "SHORT" }
    };

    return this.http.post<any>(url, postData).toPromise().then(response => {
      console.log("Response received:", response);
      return response.shortLink;
    }).catch(error => {
      console.error("Error in URL shortening:", error);
      throw error;
    });
  }

  onTagSelected(tag: Tags): void {
    const index = this.ClickAdadminTags.findIndex(selectedTag => selectedTag.id === tag.id);

    if (index === -1) {
      this.ClickAdadminTags.push(tag);
    } else {
      this.ClickAdadminTags.splice(index, 1);
    }
    console.log("leeeen " + this.ClickAdadminTags.length)
  }

  isSelected(tag: Tags): boolean {
    return this.ClickAdadminTags.some(selectedTag => selectedTag.id === tag.id);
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
    const result = (await AdministrationsService.getAllTags());
    console.log("res " + result)
    this.tags = (result.tags ? Object.values(result.tags) : []);
    this.filteredTags = this.tags
  }

  endSearch() {
    this.isSearching = false;
    this.administrations = this.filtredadministrations;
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

  async clickRec(claim) {
    this.deeplink = ""
    this.selectedFlags = []
    this.clickedAdmin = null;
    this.reclamationColor.fill('light');

    this.clickedAdminCatego = ''
    this.ClickAdadminTags = [];
    this.clickedAdmin = claim;
    let binaryFlags = this.clickedAdmin.flags.toString(2);

    console.log(" flaaaaags " + binaryFlags)

    for (const key in this.Flagsbinary) {
      if (this.Flagsbinary.hasOwnProperty(key)) {
        const binaryValue: number = this.Flagsbinary[key];
        console.log("bin val " + binaryValue + "  ")
        const flagSet: boolean = this.bitwiseAndBinary(binaryFlags.toString(), binaryValue.toString()) == binaryValue.toString();
        if (flagSet) {
          console.log("trrrrue " + key)
          this.selectedFlags.push(key);
        }
      }
    }

    const result = (await AdministrationsService.getCategoriebyid(this.clickedAdmin.categorie));
    //@ts-ignore
    var data = result.categories
    this.clickedAdminCatego = data["nomfr"]
    if (this.clickedAdmin.tags) {

      console.log(this.clickedAdmin.tags)
      const res = (await AdministrationsService.getTagsbyid(this.clickedAdmin.tags));

      //@ts-ignore
      this.ClickAdadminTags = (res.tags ? Object.values(res.tags) : []);
      this.ClickAdadminTags = this.ClickAdadminTags.sort((a, b) => {
        return this.clickedAdmin.tags.indexOf(a.id!) - this.clickedAdmin.tags.indexOf(b.id!);
      });
      console.log(this.clickedAdmin.tags)
      //@ts-ignore
      console.log("leeeeeen " + this.ClickAdadminTags.length)
    }
    this.deeplink = await this.urlShort("https://imauritanie.com/claimdp/" + this.MakeQrcodedata(1, null));
    AdministrationsService.setClaim(this.clickedAdmin);
  }

  roleCheck(flag: string): boolean {
    return this.selectedFlags.includes(flag);
  }

  objectToBase64String(obj) {
    const jsonString = JSON.stringify(obj);
    const base64String = btoa(jsonString);
    return base64String;
  }

  initQr() {
    this.initQrcode = true
    AdministrationsService.initQr(this.initQrcode)
  }

  MakeQrcodedata(version: number, exp: number) {
    console.log("verrrrrrrr " + version)
    console.log("expppppp " + exp)
    let str = {
      "c": this.clickedAdmin.categorie,
      "s": this.clickedAdmin.id,
      "a": this.clickedAdmin.frnomapp,
      "v": version,
      "h": exp
    };
    const result = this.objectToBase64String(str);
    return result;
  }

  MakeQrcode(version: number, exp: number) {
    let qrdata = "https://imauritanie.com/claimdp/" + this.MakeQrcodedata(version, exp)
    return qrdata;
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

  async initilaseAdministrations() {
    this.initClaims = true;

    const result = (await AdministrationsService.getAllAdministration());
    console.log("res " + result)
    this.ClaimBytype = (result.administration ? Object.values(result.administration) : []);

    this.typeExiste = true;
    this.administrations = this.ClaimBytype.reverse();
    this.filtredadministrations = this.administrations;

    this.initClaims = false;
    console.log("totaaal " + this.administrations.length)
  }

  async ShowModifyAdministration() {
    this.ModifyForm.get('nomfr').setValue(this.clickedAdmin.nomfr);
    this.ModifyForm.get('nomar').setValue(this.clickedAdmin.nomar);
    this.ModifyForm.get('mail').setValue(this.clickedAdmin.mail);
    this.ModifyForm.get('phoneNumber').setValue(this.clickedAdmin.tel);
    this.ModifyForm.get('guidear').setValue(this.clickedAdmin.tagsguidear);
    this.ModifyForm.get('guidefr').setValue(this.clickedAdmin.tagsguidefr);
    this.ModifyForm.get('latitude').setValue(this.clickedAdmin.Lat);
    this.ModifyForm.get('longitutide').setValue(this.clickedAdmin.Long);
    this.ModifyForm.get('maxselec').setValue(this.clickedAdmin.maxselec);
  }

  filterTags() {
    if (!this.searchText) {
      console.log("111111")
      this.filteredTags = this.tags.slice();
    } else {
      console.log("222222")
      this.filteredTags = this.tags.filter(tag => 
        tag.libell.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }
  }

  async ModifyAdministrations() {
    try {
      console.log(this.ClickAdadminTags)
      const flags: number = this.selectedFlags.reduce((sum, flag) => sum + this.Flagsbin[flag], 0);
      const tagsList: string[] = this.ClickAdadminTags.map(tag => tag.id);
      const Tagss: string = tagsList.join(',');
      console.log(Tagss)

      let admin: Administrations = {
        id: this.clickedAdmin.id,
        nip: this.clickedAdmin.nip,
        Lat: this.ModifyForm.value.latitude,
        Long: this.ModifyForm.value.longitutide,
        categorie: this.clickedAdmin.categorie,
        frnomapp: this.ModifyForm.value.nomfr,
        imagefacade: "",
        mail: this.ModifyForm.value.mail,
        nomar: this.ModifyForm.value.nomar,
        nomfr: this.ModifyForm.value.nomfr,
        positionAdm: {
          lat: this.ModifyForm.value.latitude,
          lon: this.ModifyForm.value.longitutide,
        },
        flags: flags,
        tel: this.ModifyForm.value.phoneNumber,
        maxselec: Number(this.ModifyForm.value.maxselec),
        tags: Tagss,
        tagsguidefr: this.ModifyForm.value.guidefr,
        tagsguidear: this.ModifyForm.value.guidear,
      }

      const requiredFields = [
        admin.id, admin.Lat, admin.Long, admin.categorie,
        admin.frnomapp, admin.mail, admin.nomar, admin.nomfr,
        admin.tel, admin.maxselec, admin.tagsguidefr, admin.tagsguidear
      ];
      console.log("Required Fields:", requiredFields);

      if (requiredFields.some(field => field === null || field === undefined || field === "")) {
        this.showAlert("danger", "Tous les champs obligatoires doivent être remplis.");
        return;
      }
      console.log("prenom : " + admin.tags)
      console.log("prenom : " + admin.flags)

      const result = (await AdministrationsService.ModifyAdministartion(admin));
      //@ts-ignore
      if (result.status) {
        document.getElementById("closeModify").click();

        this.showAlert("success", "Administrateur ajouté!");
        let binaryFlags = flags.toString(2);

        console.log(" flaaaaags " + binaryFlags)

        for (const key in this.Flagsbinary) {
          if (this.Flagsbinary.hasOwnProperty(key)) {
            const binaryValue: number = this.Flagsbinary[key];
            console.log("bin val " + binaryValue + "  ")
            console.log("binaryFlags val " + binaryFlags + "  ")
            const flagSet: boolean = this.bitwiseAndBinary(binaryFlags.toString(), binaryValue.toString()) == binaryValue.toString();
            if (flagSet) {
              console.log("trrrrue " + key)
              this.selectedFlags.push(key);
            }
          }
        }
        this.resetPage();
      } else {
        document.getElementById("closeModify").click();
        this.showAlert("danger", "Administrateur n'est pas ajouté");
      }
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
  }
}