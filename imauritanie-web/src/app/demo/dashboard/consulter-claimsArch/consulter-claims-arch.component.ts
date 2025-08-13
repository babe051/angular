import { Component, OnInit } from '@angular/core';
import { Reclamation } from 'src/Models/reclamation';
import { HttpClient } from '@angular/common/http';
import { ClaimArchService } from './ClaimsArchService';
import { Title } from '@angular/platform-browser';
import { Demande } from 'src/Models/demande';
import { Constants, RolesId, URLS } from 'src/Constants/Constants';
import { ContributionsModel } from 'src/Models/ContributionsModel';
import { ClaimTags } from 'src/Models/ClaimTags';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-consulter-claimsArch',
  templateUrl: './consulter-claims-arch.component.html',
  styleUrls: ['./consulter-claims-arch.component.scss']
})
export class ConsulterClaimsArchComponent implements OnInit {
  reclamations: ContributionsModel[] = [];
  filteredreclamations: ContributionsModel[] = [];

  listeClaimBytype: ContributionsModel[] = [];
  listeType:ContributionsModel[]=[];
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



  mycontributions: ContributionsModel[] = [];
  result:any;
  ClickedClaimUrl?:string="";
  ClickedClaimPosUrl="";
  TagsClaim?: ClaimTags[]=[];
  public isloading: boolean =false;
  adminGotTheRoleofTrait:boolean=false;

  searchInput: FormControl = new FormControl('');



  constructor(
    private http?: HttpClient,
    private titleService?: Title,


  ) { }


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
    debounceTime(100), // Add debounce time to avoid too many calls
    distinctUntilChanged()
  ).subscribe(value => {
    this.filterclaim(value);
  });
    // ClaimService.getData().subscribe(item => {
    //   if (item.initClaims) {
    //     this.initilaseClaims();
    //   } else if (item.process) {
    //     this.reclamations.splice(item.index, 1);
    //     this.reclamationColor.fill('light');
    //     this.clickedIndex = -1;
    //   }
    // });
  }


  /*async initilaseClaims() {
    this.initClaims = true;
    let result = (await ClaimService.getClaims(this.http))
    if (result.status) {
      this.reclamationColor = [];
      this.reclamations = result.claims;
      //console.log("claim: "+this.reclamations);
      this.clickedIndex = -1;
      for(let i=0;i<this.reclamations.length;i++){
        if(this.reclamations[i].type ==1){
          console.log(this.reclamations[i]);

        }

      }
      console.log(this.reclamations.find(c => c.type ==1));


    }

    this.initClaims = false
  }*/

  filterclaim(query: string) {
    console.log("filteeer")
    if (!query) {
      this.filteredreclamations =this.reclamations;
    } else {
      console.log(" filtred "+this.filteredreclamations.length)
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
  getStatus(status:number):string{
    var st="Non traitée "
    if(status==1){ st ="En Cours"}else if(status==2){ st="traitée"}
    return st;
  }
  clickRec(claim) {
    this.reclamationColor.fill('light');
 
    this.clickedRec = claim;
    if(this.clickedRec.url){
    this.ClickedClaimUrl = this.clickedRec.url.toString().substring(
      this.clickedRec.url.indexOf(']') + 1,
      this.clickedRec.url.length,
    );
    }
    if(this.clickedRec.positionUser){
    this.ClickedClaimPosUrl= 
    'https://www.google.com/maps?q=' +
    this.clickedRec.positionUser.lat +
    ',' +
    this.clickedRec.positionUser.lon
    }
this.TagsClaim=[]
    for(let i=0;i<this.clickedRec.tags.length;i++){
      var include=this.clickedRec.tags![i].includes("-");
    console.log("inculde "+this.clickedRec.tags[i].includes("-"));
 
    if(include){
      var c =new ClaimTags();
     var t =this.clickedRec.tags[i].split("-");
     console.log("st "+t[2])
     c.nom=t[0];
     c.description=t[1];
     c.stars=t[2]=="null" ?6:Number(t[2]);
     c.color=t[3]=='null'?"#e0e0e0":Number(t[3])==1?"#7FFFD4":"#E27F7F";
     c.ordre=t[4];
     this.TagsClaim.push(c)
    }
    else{
      var c =new ClaimTags();
      c.nom=this.clickedRec.tags[i];
      c.description=undefined;
      c.stars=6;
      c.color="#e0e0e0";
      c.ordre=undefined;
      this.TagsClaim.push(c);
    }
    }
    ClaimArchService.setClaim(this.clickedRec);
    console.log("pos "+this.clickedRec.status)
  }



 async Archiver(){
  this.isloading=true;
  const result = (await ClaimArchService.DesArchiver(this.http,this.clickedRec)) as any;
console.log("st "+result.status)
try{
  if(result.status){
    this.isloading=false;
    this.clickedIndex=-1;
    await this.initilaseClaims()
    this.showAlert("success", "Les informations ont été modifiées avec succès");



  }else{
    this.isloading=false;
  }
}catch(e){
  this.isloading=false;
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






  async initilaseClaims() {
    this.initClaims = true;


    if (Constants.admin.rolesGroupe.indexOf(RolesId.moderateur)){
      this.isModerateur=true;




  const result = (await ClaimArchService.getAllClaimsArch(this.http));
  console.log("res "+result)
  this.ClaimBytype = (result.contributions ? Object.values(result.contributions) : []);

  this.reclamations = this.ClaimBytype;
  
  //console.log(this.ClaimBytype);
  
 
    this.typeExiste = true; // affiche les details
    this.reclamations.forEach((reclamation: ContributionsModel) => {
      if (reclamation.numero === "+22210000000" || reclamation.numero === "") {
        reclamation.numero = "Anonyme";
      }
    });
    this.reclamations.sort((a: ContributionsModel, b: ContributionsModel) => {
      const dateA = a.date || 0; // Use 0 as a fallback if date is undefined or null
      const dateB = b.date || 0; // Use 0 as a fallback if date is undefined or null
      return dateB - dateA;
    });

    this.filteredreclamations=this.reclamations;   
    this.initClaims = false;
    console.log("totaaal "+this.reclamations.length)

    }else{


    let administration=Constants.admin.administration;
    for(let i=0; i<administration.length ;i++){

    const result = (await ClaimArchService.getTypeClaims(this.http,administration[i]));
    console.log("res "+result)
    this.ClaimBytype = (result.contributions ? Object.values(result.contributions) : []).concat(this.ClaimBytype);
    }
    this.reclamations = this.ClaimBytype;
    
    //console.log(this.ClaimBytype);
    
   
      this.typeExiste = true; // affiche les details
      this.reclamations.forEach((reclamation: ContributionsModel) => {
        if (reclamation.numero === "+22210000000" || reclamation.numero === "") {
          reclamation.numero = "Anonyme";
        }
      });
      this.reclamations.sort((a: ContributionsModel, b: ContributionsModel) => {
        const dateA = a.date || 0; // Use 0 as a fallback if date is undefined or null
        const dateB = b.date || 0; // Use 0 as a fallback if date is undefined or null
        return dateB - dateA;
      });

      this.filteredreclamations=this.reclamations;

      this.initClaims = false;
      console.log("totaaal "+this.reclamations.length)
    
  }
  }



  async GetClaimsBynum(numero:String) {
    this.initClaims = true;
    this.reclamations=[];
    this.ClaimBytype=[];
    let administration=Constants.admin.administration;
    for(let i=0; i<administration.length ;i++){

    const result = (await ClaimArchService.getClaimsByNum(this.http,administration[i],"+222"+numero));
    console.log("res "+result)
    this.ClaimBytype = (result.contributions ? Object.values(result.contributions) : []).concat(this.ClaimBytype);
    }
    this.reclamations = this.ClaimBytype;
    
    //console.log(this.ClaimBytype);
    
   
     this.typeExiste = true; // affiche les details
      this.reclamations = this.ClaimBytype.reverse();
     
      this.initClaims = false;
      console.log("totaaal "+this.reclamations.length)
    

  }
  
  // getclaimbyType(index){
  //   this.listeType=[]
  //   this.reclamations=[]
  //   this.ValueCalim = this.claimsType[index];

  //   for(let i=0;i<this.ClaimBytype.length;i++){
  //     if(this.ClaimBytype[i].type==index)
  //     this.listeType.push(this.ClaimBytype[i])
  //   }
  //   //console.log(this.listeType.length);
  
  //   if (this.listeType.length == 0) {
  //     this.typeExiste = false; // affiche app-card du html vide
  //     } else {       
  //       this.typeExiste = true;
  //     }
  //   this.reclamations=this.listeType
  //   this.myFunction()
  
    
  // }
  /*async initilaseClaims() {
    this.initClaims = true;
    let result = (await ClaimService.getClaims(this.http))
    //console.log("hello : "+result.claims);

    if (result.status) {
      this.reclamationColor = [];
      this.reclamations = result.claims;
      //console.log(this.reclamations);

      this.clickedIndex = -1;
    }
    this.initClaims = false
  }*/


}
