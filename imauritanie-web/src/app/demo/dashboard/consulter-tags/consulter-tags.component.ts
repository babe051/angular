import { Component, OnInit } from '@angular/core';
import { Reclamation } from 'src/Models/reclamation';
import { HttpClient } from '@angular/common/http';
import { TagsService } from './TagsService';
import { Title } from '@angular/platform-browser';
import { Demande } from 'src/Models/demande';
import { Constants, RolesId, URLS } from 'src/Constants/Constants';
import { ContributionsModel } from 'src/Models/ContributionsModel';
import { ClaimTags } from 'src/Models/ClaimTags';
import { Tags } from 'src/Models/Tags';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged, finalize } from 'rxjs/operators';
import { AngularFireStorage } from '@angular/fire/storage';
import { FormFieldModel } from 'src/Models/formfield';

@Component({
  selector: 'app-consulter-tags',
  templateUrl: './consulter-tags.component.html',
  styleUrls: ['./consulter-tags.component.scss']
})
export class ConsulterTagsComponent implements OnInit {
  tags: Tags[] = [];
  filtredtags: Tags[] = [];
  flags=["est un CheckList","est un Tag Évaluable","est un Tag avec plus d'info","est un Auto Enabled","est un required"]
  Flagsbin: Record<string, any> = {
    "est un CheckList":4,
    "est un Tag Évaluable":8,
    "est un Tag avec plus d'info":16,
    "est un Auto Enabled":512,
    "est un required":1024
  }; 
  tagsOptionInput = [
    { value: 1, label: 'Text' },
    { value: 2, label: 'Numero' },
    { value: 3, label: 'Date' },
    { value: 4, label: 'Commentaire ' },
    { value: 5, label: 'Image' },
    { value: 10, label: 'Sondage' },
  ];
 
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

  clickedTags: Tags = new Tags();
  propertie: any;
  initClaims = false;
  isModerateur = false;

  ModifyForm: FormGroup;


  result:any;
  ClickedClaimUrl?:string="";
  ClickedClaimPosUrl="";
  TagsClaim?: ClaimTags[]=[];
  public isloading: boolean =false;
  adminGotTheRoleofTrait:boolean=false;
  isSearching=false

  selectedFlags: string[] = [];
  file: File;
  isSubmitted = false;
  searchInput: FormControl = new FormControl('');


  constructor(
    private http?: HttpClient,
    private titleService?: Title,
    private storage?: AngularFireStorage,
    private formBuilder?: FormBuilder,

  ) { }


  ngOnInit() {
    this.titleService.setTitle('Consulter les Tags');
   this.initilaseTags()
   this.ModifyForm = this.formBuilder.group({
    nomfr:['',],
    nomar:[''],
    maxchar:[''],
    commentaire:[''],
    commentaireAr:[''],
    selectedOption:[''],
    formFields: this.formBuilder.array([]),

  });

  this.searchInput.valueChanges.pipe(
    debounceTime(100), // Add debounce time to avoid too many calls
    distinctUntilChanged()
  ).subscribe(value => {
    this.filtertags(value);
  });

  }
  get formFields() {
    return this.ModifyForm.get('formFields') as FormArray;
  }

  addField() {
    const fieldGroup = this.formBuilder.group({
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
    this.formFields.push(fieldGroup);
  }

  populateFormFields() {
    const formArray = this.formFields;
    formArray.clear(); // Clear existing form fields if any
    this.clickedTags.formFields.forEach(field => {
      formArray.push(this.formBuilder.group({



        id: [field.labelFr, Validators.required],
        labelAr: [field.labelAr, Validators.required],
        labelFr: [field.labelFr, Validators.required],
        inputType: [field.inputType, Validators.required],
        required: [field.required, Validators.required],
        hintTextAr: [field.hintTextAr],
        hintTextFr: [field.hintTextFr],
        maxLength: [field.maxLength],
        optionsAr: [field.optionsAr],
        optionsFr: [field.optionsFr],


      }));
    });
  }

  removeField(index: number) {
    this.formFields.removeAt(index);
  }

  filtertags(query: string) {
    console.log("filteeer")
    if (!query) {
      this.filtredtags =this.tags;
    } else {
  
      console.log("filtred " + this.filtredtags.length);
      const lowerCaseQuery = query.toLowerCase();
      this.filtredtags = this.filtredtags.filter(tags => 
        tags.libell && tags.libell.toString().toLowerCase().includes(lowerCaseQuery)
      );
  }}
  uploadImage(event: any) {
    this.file = event.target.files[0];
  
  }
  roleCheck(flag:string): boolean {
    return this.selectedFlags.includes(flag);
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

  parseJson<T>(json: string): T | null {
    try {
      return JSON.parse(json) as T;
    } catch (error) {
      console.error('Invalid JSON:', error);
      return null;
    }
  }
  async ModiferTags(){
    var fields: FormFieldModel[] | null ;
        if(this.formFields.length>0){


  console.log("vaaaalid");
     fields= this.parseJson<FormFieldModel[]>(JSON.stringify(this.ModifyForm.value.formFields)).map((item: any) => ({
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


    this.isSubmitted = true;

    const flags: number = this.selectedFlags.reduce((sum, flag) => sum + this.Flagsbin[flag], 0);

    if(this.file){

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
         id:this.clickedTags.id,
          icon:fileNameWithoutExtension,
          libell:this.ModifyForm.value.nomfr,
          libellAr:this.ModifyForm.value.nomar,
          urlt:downloadURL,
          flags:flags,
          inPutType:Number(this.ModifyForm.value.selectedOption),
          comment:this.ModifyForm.value.commentaire,
          commentAr:this.ModifyForm.value.commentaireAr,
          maxchar:Number(this.ModifyForm.value.maxchar),
          formFields:this.formFields.length>0?fields:null
          
          
          }
          
          
          
          try{
          const result = (await TagsService.ModifyTags(this.http,tags));
                  //@ts-ignore
                  if(result.status){
          
                    this.showAlert("success", "Tags modifiée!");
                    document.getElementById("closeAddTgs").click();

                    let binaryFlags =flags.toString(2); 

                    console.log(" flaaaaags "+binaryFlags)
                
                
                    for (const key in this.Flagsbinary) {
                      if (this.Flagsbinary.hasOwnProperty(key)) {
                        const binaryValue: number = this.Flagsbinary[key];
                        console.log("bin val "+binaryValue +"  ")
                        console.log("binaryFlags val "+binaryFlags +"  ")
                        const flagSet: boolean = this.bitwiseAndBinary(binaryFlags.toString(),binaryValue.toString()) == binaryValue.toString();
                        if (flagSet) {
                          console.log("trrrrue "+key)
                          this.selectedFlags.push(key);
                        }
                      }
                    }
        
                    this.resetPage();
                  } else {
                    //@ts-ignore
                    this.showAlert("danger", "Tags n'est pas ajouté");
                    document.getElementById("closeAddTgs").click();
          
                  }
                  this.isSubmitted = false;
          
                }catch(e){
                  console.log("erooor "+e)
                  this.showAlert("danger", "Une ereur est survenue");
                  document.getElementById("closeAddTgs").click();
          
                }
                this.isSubmitted = false;

        // Do something with the download URL, like saving it in your database or displaying the image
      });
    })
  ).subscribe();

  }else{
    let tags :Tags={
      id:this.clickedTags.id,
      icon:this.clickedTags.icon,
      libell:this.ModifyForm.value.nomfr,
      libellAr:this.ModifyForm.value.nomar,
      urlt:this.clickedTags.urlt,
      flags:flags,
      inPutType:this.ModifyForm.value.selectedOption==''?this.clickedTags.inPutType:Number(this.ModifyForm.value.selectedOption),
      comment:this.ModifyForm.value.commentaire,
      commentAr:this.ModifyForm.value.commentaireAr,
      maxchar:Number(this.ModifyForm.value.maxchar),
      formFields:this.formFields.length>0?fields:null

      
      
      }
      
      
      
      try{
      const result = (await TagsService.ModifyTags(this.http,tags));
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
              this.isSubmitted = false;
      
            }catch(e){
              console.log("erooor "+e)
              this.showAlert("danger", "Une ereur est survenue");
              document.getElementById("closeAddTgs").click();
      
            }
            this.isSubmitted = false;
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
  
 
    this.isSubmitted = false;


  }
  CheckTgsFlgs(flag:string): boolean {
    return this.selectedFlags.includes(flag);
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

  getType(type:number|undefined):string{
var st="INPUT_TEXT "
    switch(type) { 
      case 1: { 
         st="INPUT_TEXT"; 
         break; 
      } 
      case 2: { 
         st="INPUT_NUMBER"
         break; 
      } 
      case 3: { 
        st="INPUT_DATE"
        break; 
     } 
     case 4: { 
      st="COMMENTAIRE_TYPE"
      break; 
   } 
   case 5: { 
    st="INPUT_IMAGE"
    break; 
 } 
 case 10: { 
  st="SONDAGE_TYPE"
  break; 
} 
      default: { 
        st="INPUT_TEXT"; 
         break; 
      } 
   }

  
    

  
    return st;
  }

  bitwiseAndBinary(binary1: string, binary2: string): string {
    const maxLength = Math.max(binary1.length, binary2.length);
    binary1 = binary1.padStart(maxLength, '0');
    binary2 = binary2.padStart(maxLength, '0');
    console.log("bin 1 "+binary1)
    console.log("bin 2 "+binary2)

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

  Flagsbinary: Record<string, any> = {
    "est un CheckList":100,
    "est un Tag Évaluable":1000,
    "est un Tag avec plus d'info":10000,
    "est un Auto Enabled":1000000000,
    "est un required":10000000000
  };

  clickRec(tags) {
    this.selectedFlags=[]
    this.reclamationColor.fill('light');
  
   
    this.clickedTags = tags;
    console.log(" tags cicked "+JSON.stringify(this.clickedTags))
    let binaryFlags = this.clickedTags.flags.toString(2); 

    console.log(" flaaaaags "+binaryFlags)


    for (const key in this.Flagsbinary) {
      if (this.Flagsbinary.hasOwnProperty(key)) {
        const binaryValue: number = this.Flagsbinary[key];
        console.log("bin val "+binaryValue +"  ")
        console.log("binaryFlags val "+binaryFlags +"  ")
        const flagSet: boolean = this.bitwiseAndBinary(binaryFlags.toString(),binaryValue.toString()) == binaryValue.toString();
        if (flagSet) {
          console.log("trrrrue "+key)
          this.selectedFlags.push(key);
        }
      }
    }
    TagsService.SetTags(this.clickedTags);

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
  async ShowModifyTags(){
   
    this.ModifyForm.get('nomfr').setValue(this.clickedTags.libell);
    this.ModifyForm.get('nomar').setValue(this.clickedTags.libellAr);
    this.ModifyForm.get('maxchar').setValue(this.clickedTags.maxchar);
    this.ModifyForm.get('commentaire').setValue(this.clickedTags.comment);
    this.ModifyForm.get('commentaireAr').setValue(this.clickedTags.commentAr);
    this.ModifyForm.get('selectedOption').setValue(this.clickedTags.inPutType);

this.populateFormFields()



  }
  /* ============== clencheur  du recherch =================== */

  /*async getCalimType(type) {
    
      this.typeExiste = false
      //this.reclamations.splice(0,this.reclamations.length)
      this.listeClaimBytype=[]
      console.log(this.listeClaimBytype);
      
      console.log(type);
      
      for(let i=0;i<this.ClaimBytype.length;i++){x
        if(this.ClaimBytype[i].type=type){
          //console.log(this.ClaimBytype[i]);
          this.listeClaimBytype.push(this.ClaimBytype[i])  
          const x = JSON.stringify(this.ClaimBytype ); // pour verif si array est vide
          console.log(x.length); // x.length =2 donc array est  vide
          if (x.length == 2) {
          this.typeExiste = false; // affiche app-card du html vide
          } else {       
            this.typeExiste = true;
          }
        }
      }
      console.log(this.listeClaimBytype);
      console.log(this.reclamations);
      
      
      //this.reclamations.push(this.ClaimBytype.find(c =>c.type=type))
    
    this.initClaims = false;
  }
  */

/* =============== resulta du recherche ================== */
/* =========================== type by demande ============= */

/* =========================== type by demande ============= */






  async initilaseTags() {
    this.initClaims = true;





  const result = (await TagsService.getAllTags(this.http));
  console.log("res "+result)
  this.tags = (result.tags ? Object.values(result.tags) : []);
  this.filtredtags=this.tags


  //console.log(this.ClaimBytype);
  
 
    this.typeExiste = true; // affiche les details

   
    this.initClaims = false;

    }




}
