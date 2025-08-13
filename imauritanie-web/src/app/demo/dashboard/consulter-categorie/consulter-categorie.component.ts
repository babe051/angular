import { Component, OnInit } from '@angular/core';
import { Reclamation } from 'src/Models/reclamation';
import { HttpClient } from '@angular/common/http';
import { Title } from '@angular/platform-browser';
import { Demande } from 'src/Models/demande';
import { Constants, RolesId, URLS } from 'src/Constants/Constants';
import { ContributionsModel } from 'src/Models/ContributionsModel';
import { ClaimTags } from 'src/Models/ClaimTags';
import { Administrations } from 'src/Models/Administrations';
import { CategorieService } from './CategorieService';
import { Categories } from 'src/Models/Categories';
import { Tags } from 'src/Models/Tags';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { AngularFireStorage } from '@angular/fire/storage';
import { debounceTime, distinctUntilChanged, finalize } from 'rxjs/operators';

@Component({
  selector: 'app-consulter-categorie',
  templateUrl: './consulter-categorie.component.html',
  styleUrls: ['./consulter-categorie.component.scss']
})
export class ConsulterCategorieComponent implements OnInit {
  categorie: Categories[] = [];
  filtredcategorie: Categories[] = [];

  listeCategorieBytype: Categories[] = [];
  listeType:Categories[]=[];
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
  isSearching=false;
  ischecked=false;



  mycontributions: ContributionsModel[] = [];
  result:any;
  ClickedClaimUrl?:string="";
  ClickedClaimPosUrl="";
  TagsClaim?: ClaimTags[]=[];
  public isloading: boolean =false;
  adminGotTheRoleofTrait:boolean=false;

  public isSubmited: boolean =false;


  flags=["Tags rectangulaires" ,"Tags Ordonnées","CheckList","Tags Évaluables","Tags avec plus d'info","Affiché sur le map","Accessible via Qrcode","Dans my location","Ses tags  sont Évaluables"]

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
    "Ses tags  sont Évaluables": 256,
  
  };
  file: File;
  clickedAdminCatego: string ;
  ClickCategorieTags: Tags[] = [];
  tags: Tags[] = [];


  ModifyForm: FormGroup;
  searchInput: FormControl = new FormControl('');


  constructor(
    private http?: HttpClient,
    private titleService?: Title,
    private formBuilder?: FormBuilder,
    private storage?: AngularFireStorage,




  ) { }


  ngOnInit() {
    this.titleService.setTitle('Consulter les Catégories');
   this.initializecategorie()
   this.initilaseTags();

  this.ModifyForm = this.formBuilder.group({
    nomfr: ['',],
    nomar: [''],
    pin: [''],
    urlc: [''],
    isShow:[''],
  
  });
  this.searchInput.valueChanges.pipe(
    debounceTime(100), // Add debounce time to avoid too many calls
    distinctUntilChanged()
  ).subscribe(value => {
    this.filtercatgorie(value);
  });
    // ClaimService.getData().subscribe(item => {
    //   if (item.initClaims) {
    //     this.initilaseAdministrations();
    //   } else if (item.process) {
    //     this.administrations.splice(item.index, 1);
    //     this.reclamationColor.fill('light');
    //     this.clickedIndex = -1;
    //   }
    // });
  }

  filtercatgorie(query: string) {
    console.log("filteeer")
    if (!query) {
      this.filtredcategorie =this.categorie;
    } else {
      console.log("filtred " + this.filtredcategorie.length);
      const lowerCaseQuery = query.toLowerCase();
      this.filtredcategorie = this.categorie.filter(cat => 
        cat.nomfr && cat.nomfr.toString().toLowerCase().includes(lowerCaseQuery)
      );
  }}
  /*async initilaseAdministrations() {
    this.initClaims = true;
    let result = (await ClaimService.getClaims(this.http))
    if (result.status) {
      this.reclamationColor = [];
      this.administrations = result.claims;
      //console.log("claim: "+this.administrations);
      this.clickedIndex = -1;
      for(let i=0;i<this.administrations.length;i++){
        if(this.administrations[i].type ==1){
          console.log(this.administrations[i]);

        }

      }
      console.log(this.administrations.find(c => c.type ==1));


    }

    this.initClaims = false
  }*/
  updateSelectedFlags(flag: string): void {
    const index = this.selectedFlags.indexOf(flag);

    if (index === -1) {
      // Flag not in the list, add it
      this.selectedFlags.push(flag);
    } else {
      // Flag already in the list, remove it
      this.selectedFlags.splice(index, 1);
    }

  }


  onTagSelected(tag: Tags): void {
    // Check if the tag is already selected
    const index = this.ClickCategorieTags.findIndex(selectedTag => selectedTag.id === tag.id);

    if (index === -1) {
      // Tag not selected, add it to the list
      this.ClickCategorieTags.push(tag);
    } else {
      // Tag already selected, remove it from the list
      this.ClickCategorieTags.splice(index, 1);
    }
    console.log("leeeen "+this.ClickCategorieTags.length)
  }
  isSelected(tag: Tags): boolean {
    return this.ClickCategorieTags.some(selectedTag => selectedTag.id === tag.id);
  }

  async ModifierCategorie() {
    try{
      this.isSubmited=true;
      const tagsList: string[] = this.ClickCategorieTags.map(tag => tag.id);

   



      if(this.file){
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
                id:this.clickedCategorie.id,
                pin:fileNameWithoutExtension,
                tags: tagsList,
                urlc: downloadURL,
                isShow: this.ischecked==false?0:1,
                nomar:this.ModifyForm.value.nomar,
                nomfr:this.ModifyForm.value.nomfr,
       
              }
      
      
              const result = (await CategorieService.ModifyCategorie(this.http,categorie));
              //@ts-ignore
              if(result.status){
                document.getElementById("closeModify").click(); 
      
                this.showAlert("success", "Categorie modifiéer !");
                this.resetPage();
              } else {
                document.getElementById("closeModify").click(); 
      
                this.showAlert("danger", "Categorie n'est pas modifiée");
              }

          
            });
          })
        ).subscribe();
      
        }else{
          console.log('hoooon 1')

          let categorie: Categories = {
            id:this.clickedCategorie.id,
            pin:this.clickedCategorie.pin,
            tags: tagsList,
            urlc: this.ModifyForm.value.urlc,
            isShow: this.ischecked==false?0:1,
            nomar:this.ModifyForm.value.nomar,
            nomfr:this.ModifyForm.value.nomfr,
   
          }
  
  
          const result = (await CategorieService.ModifyCategorie(this.http,categorie));
          //@ts-ignore
          if(result.status){
            document.getElementById("closeModify").click(); 
  
            this.showAlert("success", "Categorie modifiéer !");
            this.resetPage();
          } else {
            document.getElementById("closeModify").click(); 
  
            this.showAlert("danger", "Categorie n'est pas modifiée");
          }
        }

        this.isSubmited=false;


  
     
  }catch(e){
    console.log("erooor "+JSON.stringify(e))
    document.getElementById("closeModify").click(); 

    this.showAlert("danger", "Une ereur est survenue");
    this.isSubmited=false;


  }
  }

  updateisShecked(){
this.ischecked=!this.ischecked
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
    const result = (await CategorieService.getAllTags(this.http));
    console.log("res "+result)
    this.tags = (result.tags ? Object.values(result.tags) : []);
 

    
    

  }

 

  getStars(starCount: number): any[] {
    return new Array(starCount);
  }
  getStatus(status:number):string{
    var st="Non traitée "
    if(status==1){ st ="En Cours"}else if(status==2){ st="traitée"}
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
    "Ses tags  sont Évaluables": 100000000,
  };

  async clickRec(cat) {
    this.selectedFlags=[]
    this.clickedCategorie=null;

    this.clickedAdminCatego =''
   this.ClickCategorieTags=[];
    this.clickedCategorie = cat;
    if(this.clickedCategorie.tags){
    this.ClickCategorieTags=this.tags.filter(tag => this.clickedCategorie.tags.includes(tag.id));
    }
    // let binaryFlags = this.clickedAdminCatego.flags.toString(2); 

    // console.log(" flaaaaags "+binaryFlags)


    // for (const key in this.Flagsbinary) {
    //   if (this.Flagsbinary.hasOwnProperty(key)) {
    //     const binaryValue: number = this.Flagsbinary[key];
    //     console.log("bin val "+binaryValue +"  ")
    //     const flagSet: boolean = this.bitwiseAndBinary(binaryFlags.toString(),binaryValue.toString()) == binaryValue.toString();
    //     if (flagSet) {
    //       console.log("trrrrue "+key)
    //       this.selectedFlags.push(key);
    //     }
    //   }
    // }

    // for (let i = 0; i < binaryFlags.length; i++) {
    //   if (binaryFlags.charAt(i) === '1') {
    //     const flagKey = Object.keys(this.Flagsbinary)[i];
    //     this.selectedFlags.push(flagKey);
    //   }
    // }

    console.log("taaaaaa "+this.tags.length)


    CategorieService.setClaim(this.clickedCategorie);

  }
  roleCheck(flag:string): boolean {
    return this.selectedFlags.includes(flag);
  }

   objectToBase64String(obj) {
    // Step 1: Convert the JavaScript object to a JSON string
    const jsonString = JSON.stringify(obj);
  
    // Step 2: Encode the JSON string to Base64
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
    console.log("res "+withoutLeadingZeros +"  ")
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
   // output=document.getElementById("choix");
    filter = input.value.toUpperCase();
    const div = document.getElementById('myDropdown');
    i = div.getElementsByTagName('dt');
    for (j = 0; j < i.length; j++) {
      const txtValue = i[j].textContent || i[j].innerText;

      if (txtValue.toUpperCase().indexOf(filter) > -1) {
        i[j].style.display = '';
        // output=i[j]
      } else {
        i[j].style.display = 'none';
        // output=i[j]
      }
    }
  }


  async initializecategorie() {
    this.initClaims = true;

  const result = (await CategorieService.getAllcategories(this.http));
  console.log("res "+result)
  this.CategorieBytype = (result.categories ? Object.values(result.categories) : []);
  
 
    this.typeExiste = true; // affiche les details
    this.categorie = this.CategorieBytype.reverse();
   this.filtredcategorie=this.categorie
    this.initClaims = false;
    console.log("caaaaaaaat len "+this.categorie.length.toString()
    )

  
  }

  async ShowModifyAdministration(){

    this.ModifyForm.get('nomfr').setValue(this.clickedCategorie.nomfr);
    this.ModifyForm.get('nomar').setValue(this.clickedCategorie.nomar);
    this.ModifyForm.get('pin').setValue(this.clickedCategorie.pin);
    this.ModifyForm.get('isShow').setValue(this.clickedCategorie.isShow);
    this.clickedCategorie.isShow==1?this.ischecked=true:this.ischecked=false;
  }
  CheckIsChecked(): boolean {
    return this.ischecked;
  }


   map(visible:number):string{
    if(visible==1){
   return "Oui";
    }else{
      return 'Non';
    }
  }
  uploadImage(event: any) {
    this.file = event.target.files[0];
  
  }
  async ModifyAdministrations() {
    try{
      const flags: number = this.selectedFlags.reduce((sum, flag) => sum + this.Flagsbin[flag], 0);
      const tagsList: string[] = this.ClickCategorieTags.map(tag => tag.id);
        const Tagss: string = tagsList.join(','); 

   
        // let admin: Administrations = {
        //   id:this.clickedAdmin.id,
        //   nip:this.clickedAdmin.nip,
        //   Lat: this.ModifyForm.value.latitude,
        //   Long: this.ModifyForm.value.longitutide,
        //   categorie: this.clickedAdmin.categorie,
        //   frnomapp: this.ModifyForm.value.nomfr,
        //   imagefacade: "",
        //   mail: this.ModifyForm.value.mail,
        //   nomar: this.ModifyForm.value.nomar,

        //   nomfr: this.ModifyForm.value.nomfr,

        //   positionAdm: {
        //     lat:this.ModifyForm.value.latitude,
        //     lon:this.ModifyForm.value.longitutide,
        //   },
        //   flags:flags,

        //   tel: this.ModifyForm.value.phoneNumber,
        //   maxselec: Number(this.ModifyForm.value.maxselec),
        //   tags:Tagss,
        //   tagsguidefr:this.ModifyForm.value.guidefr,
        //   tagsguidear:this.ModifyForm.value.guidear,



     
        // }
        // console.log("prenom : "+admin.tags)
        // console.log("prenom : "+admin.flags)

        // const result = (await CategorieService.ModifyAdministartion(this.http,admin));
        // //@ts-ignore
        // if(result.status){
        //   document.getElementById("closeModify").click(); 

        //   this.showAlert("success", "Administrateur ajouté!");
        //   this.resetPage();
        // } else {
        //   document.getElementById("closeModify").click(); 

        //   this.showAlert("danger", "Administrateur n'est pas ajouté");
        // }
     
  }catch(e){
    console.log("erooor "+e)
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
    this.selectedFlags=[]

  }
  
 

}
