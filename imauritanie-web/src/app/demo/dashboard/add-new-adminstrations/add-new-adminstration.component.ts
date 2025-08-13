import { Component, OnInit } from '@angular/core';
import { RolesGroupe } from 'src/Models/RolesGroupe';
import { AngularFireAuth } from '@angular/fire/auth';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { Administrateur } from 'src/Models/Administrateur';
import { Constants, RolesId } from 'src/Constants/Constants';
import { AddNewAdministrationService } from './Add-New-Admin-Service';
import { HttpClient } from '@angular/common/http';
import { Role } from 'src/Models/Role';
import { RoleService } from '../roles/RoleService';
import { Service } from 'src/Services/Service';
import { Justification } from 'src/Models/Justification';
import { Administrations } from 'src/Models/Administrations';
import { Categories } from 'src/Models/Categories';
import { Tags } from 'src/Models/Tags';
import { Observable } from 'rxjs';
import { AngularFireStorage } from '@angular/fire/storage';

import { finalize } from 'rxjs/operators';
import { FormFieldModel } from 'src/Models/formfield';


@Component({
  selector: 'app-add-new-adminstration',
  templateUrl: './add-new-adminstration.component.html',
  styleUrls: ['./add-new-adminstration.component.scss']
})
export class AddNewAdministrationComponent implements OnInit {
    window = window;

  type = "";
  alertText = "";
  adminToAdd: Administrateur;
  adminRoles: string[] = []
  AddForm: FormGroup;
  AddCatForm: FormGroup;
  AddTagsForm: FormGroup;
  isMaster = false;
  isSubmitted = false;

  adminGotTheRole = false
  adminCanSeeRoles = false;
  categories: Categories[] = [];
  tags: Tags[] = [];
  filteredTags: Tags[] = [];
  searchText: string = '';
  isShow:boolean=false;
  isDefaultpin:boolean=false;
  isTgasSubmitted = false;


  options = [
    
  ];
  tagsOptionInput = [
    { value: 1, label: 'Text' },
    { value: 2, label: 'Numero' },
    { value: 3, label: 'Date' },
    { value: 4, label: 'Commentaire ' },
    { value: 5, label: 'Image' },
    { value: 10, label: 'Sondage' },
  ];
  
  selectedTags: Tags[] = [];
  selectedcatTags: Tags[] = [];
  file: File;
  optionss = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
    // Add more options as needed
  ];

  selectedOptions: any[] = [];

  removeOption(option: any): void {
    this.selectedOptions = this.selectedOptions.filter(o => o !== option);
  }


  flags=["Tags rectangulaires" ,"Tags Ordonnées","CheckList","Tags Évaluables","Tags avec plus d'info","Affiché sur le map","Accessible via Qrcode","Dans my location","Ses tags  sont Évaluables"]
  flagsTags=["est un CheckList","est un Tag Évaluable","est un Tag avec plus d'info","est un Auto Enabled"]

  selectedFlags: string[] = [];
  selectedTgsFlags: string[] = [];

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
    "est un CheckList":4,
    "est un Tag Évaluable":8,
    "est un Tag avec plus d'info":16,
    "est un Auto Enabled":512
  };  



  constructor(
    private AUTH?: AngularFireAuth,
    private formBuilder?: FormBuilder,
    private catformBuilder?: FormBuilder,
    private tgsformBuilder?: FormBuilder,
    private http?: HttpClient,
    private storage?: AngularFireStorage
  ) {
    if (Constants.admin.rolesGroupe.indexOf(RolesId.add_admin) !== -1) {
      this.adminGotTheRole = true
      if (Constants.admin.rolesGroupe.indexOf(RolesId.Affect_Role_To_Admin) !== -1) {
        this.adminCanSeeRoles = true
      }
    }
  }

  filterTags() {
    if (!this.searchText) {
      console.log("111111")
      // If search text is empty, show all tags
      this.filteredTags = this.tags.slice();
    } else {
      console.log("222222")

      // Filter tags based on search text
      this.filteredTags = this.tags.filter(tag => 
        tag.libell.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }
  }
  ngOnInit() {
    this.AddForm = this.formBuilder.group({
      nomfr: ['',],
      nomar: [''],
      mail: [''],
      phoneNumber: [''],
      guidear:[''],
      guidefr:[''],
      latitude:[''],
      longitutide:[''],
      maxselec:[''],
      selectedOption:['']
    });
    this.AddCatForm=this.catformBuilder.group({
      nomfr:['',],
      nomar:['']
    })
    this.AddTagsForm=this.tgsformBuilder.group({
      nomfr:['',],
      nomar:[''],
      maxchar:[''],
      commentaire:[''],
      commentAr:[''],
      selectedOption:[''],
      fields: this.tgsformBuilder.array([])

    })
    
    this.initilaseCategories();
    this.initilaseTags();
 
  }
  get fields(): FormArray {
    return this.AddTagsForm.get('fields') as FormArray;
  }

  addField() {
    const fieldGroup = this.tgsformBuilder.group({
      id: ['', Validators.required],
      labelAr: ['', Validators.required],
      labelFr: ['', Validators.required],
      inputType: [0, Validators.required],
      required: [false, Validators.required],
      hintTextAr: [''],
      hintTextFr: [''],
      maxLength: [''],
      optionsAr: [null],
      optionsFr: [null],
    });
    this.fields.push(fieldGroup);
  }
  ngAfterViewInit() {

  }
  CheckisCheked(){
    return this.isShow;
  }
  
  removeField(index: number) {
    this.fields.removeAt(index);
  }
  updateIsShow() {
    this.isShow=!this.isShow;

    // Your logic here when the checkbox state changes
    console.log('Checkbox state changed. New value:', this.isShow);
  }
  updateIsDefaultPin() {
    this.isDefaultpin=!this.isDefaultpin;

  }


  uploadImage(event: any) {
    this.file = event.target.files[0];
  
  }



  updateSelectedTgsFlags(flag: string): void {
    const index = this.selectedTgsFlags.indexOf(flag);

    if (index === -1) {
      // Flag not in the list, add it
      this.selectedTgsFlags.push(flag);
    } else {
      // Flag already in the list, remove it
      this.selectedTgsFlags.splice(index, 1);
    }

  }

  CheckTgsFlgs(flag:string): boolean {
    return this.selectedTgsFlags.includes(flag);
  }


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

  roleCheck(flag:string): boolean {
    return this.selectedFlags.includes(flag);
  }

// tag categorie

  onTagCatSelected(tag: Tags): void {
    // Check if the tag is already selected
    const index = this.selectedcatTags.findIndex(selectedTag => selectedTag.id === tag.id);

    if (index === -1) {
      // Tag not selected, add it to the list
      this.selectedcatTags.push(tag);
    } else {
      // Tag already selected, remove it from the list
      this.selectedcatTags.splice(index, 1);
    }
    console.log("leeeen "+this.selectedcatTags.length)
  }
  isTagSelected(tag: Tags): boolean {
    return this.selectedcatTags.some(selectedTag => selectedTag.id === tag.id);
  }

// tag admin


  onTagSelected(tag: Tags): void {
    // Check if the tag is already selected
    const index = this.selectedTags.findIndex(selectedTag => selectedTag.id === tag.id);

    if (index === -1) {
      // Tag not selected, add it to the list
      this.selectedTags.push(tag);
    } else {
      // Tag already selected, remove it from the list
      this.selectedTags.splice(index, 1);
    }
    console.log("leeeen "+this.selectedTags.length)
  }
  isSelected(tag: Tags): boolean {
    return this.selectedTags.some(selectedTag => selectedTag.id === tag.id);
  }

  async initilaseCategories() {
    const result = (await AddNewAdministrationService.getAllcategories(this.http));
    console.log("res "+result)
    this.categories = (result.categories ? Object.values(result.categories) : []);
    this.options = this.categories.map(admin => ({
      value: admin.id,
      label: admin.nomfr,
    }));

    
    

  }
  async initilaseTags() {
    const result = (await AddNewAdministrationService.getAllTags(this.http));
    console.log("res "+result)
    this.tags = (result.tags ? Object.values(result.tags) : []);
    this.filteredTags=this.tags
 

    
    

  }


  async addAdministrations() {
    try{
      this.showAlert("info", "Ajout de l'administration . . .");
      const flags: number = this.selectedFlags.reduce((sum, flag) => sum + this.Flagsbin[flag], 0);
      const tagsList: string[] = this.selectedTags.map(tag => tag.id);
        this.isSubmitted = true;
        const Tagss: string = tagsList.join(','); 

   
        let admin: Administrations = {
          Lat: this.AddForm.value.latitude==""?"0":this.AddForm.value.latitude,
          Long: this.AddForm.value.longitutide==""?"0":this.AddForm.value.longitutide,
          categorie: this.AddForm.value.selectedOption,
          frnomapp: this.AddForm.value.nomfr,
          imagefacade: "",
          mail: this.AddForm.value.mail,
          nomar: this.AddForm.value.nomar,

          nomfr: this.AddForm.value.nomfr,

          positionAdm: {
            lat:this.AddForm.value.latitude==""?"0":this.AddForm.value.latitude,
            lon:this.AddForm.value.longitutide==""?"0":this.AddForm.value.longitutide,
          },
          flags:flags,

          tel: this.AddForm.value.phoneNumber==""?"0":this.AddForm.value.phoneNumber,
          maxselec: Number(this.AddForm.value.maxselec),
          tags:Tagss,
          tagsguidefr:this.AddForm.value.guidefr,
          tagsguidear:this.AddForm.value.guidear,



     
        }
        console.log("mail : "+admin.mail)
        console.log("prenom : "+admin.flags)

        const result = (await AddNewAdministrationService.createNewAdministartion(this.http,admin));
        //@ts-ignore
        if(result.status){

          this.showAlert("success", "Administrateur ajouté!");
          this.resetPage();
        } else {
          //@ts-ignore
          this.showAlert("danger", "Administrateur n'est pas ajouté");
        }
        this.isSubmitted = false;
     
  }catch(e){
    console.log("erooor "+e)
    this.showAlert("danger", "Une ereur est survenue");

  }
  }

  async addCategorie(){
    var pinurl=""
    var pinnom="logoIM"
    this.isSubmitted = true;

if(!this.isDefaultpin){
  pinnom=   this.file.name.split('.').slice(0, -1).join('.');

  const path = 'categorie-pin'; 
  const filePath = `${path}/${this.file.name}`;
  const storageRef = this.storage.ref(filePath);
  const uploadTask = this.storage.upload(filePath, this.file);

  uploadTask.snapshotChanges().pipe(
    finalize(() => {
      storageRef.getDownloadURL().subscribe(async (downloadURL) => {
        console.log('Image uploaded. Download URL:', downloadURL);
        pinurl=downloadURL
        const tagsList: string[] = this.selectedcatTags.map(tag => tag.id);

let categorie :Categories={
  nomar:this.AddCatForm.value.nomar,
  nomfr:this.AddCatForm.value.nomfr,
  pin:pinnom,
  isShow:this.isShow?1:0,
  tags:tagsList,
  urlc:downloadURL


}

console.log(categorie.nomar)
console.log(categorie.nomfr)
console.log(categorie.pin)
console.log(categorie.tags)
console.log(categorie.urlc)
try{
  const result = (await AddNewAdministrationService.createNewCategorie(this.http,categorie));
          //@ts-ignore
          if(result.status){
            this.isSubmitted = false;

            this.showAlert("success", "Categorie ajouté!");
            document.getElementById("closeAdd").click();
  
            this.resetPage();
          } else {
            //@ts-ignore
            this.showAlert("danger", "Categorie n'est pas ajouté");
            document.getElementById("closeAdd").click();
            this.isSubmitted = false;

  
          }
  
        }catch(e){
          this.isSubmitted = false;

          console.log("erooor "+e)
          this.showAlert("danger", "Une ereur est survenue");
          document.getElementById("closeAdd").click();
  
        }

      });
    })
  ).subscribe();
}else{
const tagsList: string[] = this.selectedcatTags.map(tag => tag.id);

let categorie :Categories={
  nomar:this.AddCatForm.value.nomar,
  nomfr:this.AddCatForm.value.nomfr,
  pin:pinnom,
  isShow:this.isShow?1:0,
  tags:tagsList,
  urlc:pinurl


}

console.log(categorie.nomar)
console.log(categorie.nomfr)
console.log(categorie.pin)
console.log(categorie.tags)
console.log(categorie.urlc)

try{
const result = (await AddNewAdministrationService.createNewCategorie(this.http,categorie));
        //@ts-ignore
        if(result.status){

          this.showAlert("success", "Categorie ajouté!");
          document.getElementById("closeAdd").click();

          this.resetPage();
        } else {
          //@ts-ignore
          this.showAlert("danger", "Categorie n'est pas ajouté");
          document.getElementById("closeAdd").click();

        }
        this.isSubmitted = false;

      }catch(e){
        console.log("erooor "+e)
        this.showAlert("danger", "Une ereur est survenue");
        document.getElementById("closeAdd").click();

      }

  }
}

formatFormFields(fields: FormFieldModel[]): FormFieldModel[] {

  return fields.map(field => ({
    ...field,
    optionsAr: field.optionsAr ? field.optionsAr.join(',').split(',') : null, // convert to string[] or null
    optionsFr: field.optionsFr ? field.optionsFr.join(',').split(',') : null, // convert to string[] or null
  }));
}
 parseJson<T>(json: string): T | null {
  try {
    return JSON.parse(json) as T;
  } catch (error) {
    console.error('Invalid JSON:', error);
    return null;
  }
}
  async addTags(){
    this.isTgasSubmitted=true;
    var fields: FormFieldModel[] | null ;
        if(this.fields.length>0){


  console.log("vaaaalid");
     fields= this.parseJson<FormFieldModel[]>(JSON.stringify(this.AddTagsForm.value.fields)).map((item: any) => ({
      id: item.id,
      labelAr: item.labelAr,
      labelFr: item.labelFr,
      inputType: Number(item.inputType), // Convert to number
      required: item.required,
      hintTextAr: item.hintTextAr,
      hintTextFr: item.hintTextFr,
      maxLength: item.maxLength,
      optionsAr: item.optionsAr ? item.optionsAr.split(',') : null, // Convert to array
      optionsFr: item.optionsFr ? item.optionsFr.split(',') : null  // Convert to array
     

  })
);
console.log("fileeeed 1"+ JSON.stringify(fields));
    }

  

  

  



    const flags: number = this.selectedTgsFlags.reduce((sum, flag) => sum + this.Flagsbin[flag], 0);

  const path = 'tags-path'; 
  const filePath = `${path}/${this.file.name}`;
  const fileNameWithoutExtension = this.file.name.split('.').slice(0, -1).join('.');

  const storageRef = this.storage.ref(filePath);
  const uploadTask = this.storage.upload(filePath, this.file);

  uploadTask.snapshotChanges().pipe(
    finalize(() => {
      storageRef.getDownloadURL().subscribe(async (downloadURL) => {
        console.log('Image uploaded. Download URL:', downloadURL);
        let tags :Tags={
          icon:fileNameWithoutExtension,
          libell:this.AddTagsForm.value.nomfr,
          libellAr:this.AddTagsForm.value.nomar,
          urlt:downloadURL,
          flags:flags,
          inPutType:Number(this.AddTagsForm.value.selectedOption),
          comment:this.AddTagsForm.value.commentaire,
          commentAr:this.AddTagsForm.value.commentAr,
          maxchar:Number(this.AddTagsForm.value.maxchar==""?"0":this.AddTagsForm.value.maxchar),
          formFields:this.fields.length>0?fields:null
          }
          
          
          
          try{
          const result = (await AddNewAdministrationService.createNewTags(this.http,tags));
                  //@ts-ignore
                  if(result.status){
          
                    this.showAlert("success", "Tags ajouté!");
                    document.getElementById("closeAddTgs").click();
          
                    this.resetPage();
                  } else {
                    //@ts-ignore
                    this.showAlert("danger", "Tags n'est pas ajouté");
                    document.getElementById("closeAddTgs").click();
          
                  }
                  this.isTgasSubmitted = false;
          
                }catch(e){
                  console.log("erooor "+e)
                  this.showAlert("danger", "Une ereur est survenue");
                  document.getElementById("closeAddTgs").click();
          
                }
              this.isTgasSubmitted=false;

        // Do something with the download URL, like saving it in your database or displaying the image
      });
    })
  ).subscribe();




  }

  showAlert(type: string, text: string) {
    this.type = type;
    this.alertText = text;
    if ((<HTMLInputElement>document.getElementById("alert")))
      (<HTMLInputElement>document.getElementById("alert")).hidden = false;
  }


  resetPage() {
    this.AddForm.reset();
    this.selectedTags=[];
    this.selectedFlags=[]
    this.isSubmitted = false;
    RoleService.resetPage();
    this.isMaster = false
    RoleService.setMaster(this.isMaster)
  }
}
