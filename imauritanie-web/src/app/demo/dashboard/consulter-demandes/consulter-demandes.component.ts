import { Component, OnInit } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/database';
import { Demande } from 'src/Models/demande';
import { Title } from '@angular/platform-browser';
import { ConsulterDemandesServices } from './Consulter-Demandes.Service';
import { HttpClient } from '@angular/common/http';
import { Constants, RolesId } from 'src/Constants/Constants';

@Component({
  selector: 'app-consulter-demandes',
  templateUrl: './consulter-demandes.component.html',
  styleUrls: ['./consulter-demandes.component.scss']
})

export class ConsulterDemandesComponent implements OnInit {

  initializing = false;
  demandeType: string[] = ['Devenir Agréé', 'Vérification du compte', 'changer type Portefeuille'];
  clickedtype:string
  clickeddemande:string
  nsearch:string
  demandesColor: string[] = [];
  clickedIndex = -1;
  clickedDemandeIndex= -1;
  isSearching = false;
  initDemande =false;
  exitdemande =false;
  nexitdemande =false;
  clickedtypeindex=-1;
  demandes: Demande[] = [];
  listedemande:Demande[]=[]
  listedemandebytype:Demande[]=[]
  displayDemandes: Demande[] = [];
  DemandeBytype :Demande[] =[];
  propertie: any;
  cantrite=false;
  window = window;
  constructor(
    private titleService?: Title,
    private http?: HttpClient,
  ) { }

  async ngOnInit() {
    //this.hello()
    this.titleService.setTitle('Consulter les Demandes');
    // this.firebase.list("demandes").snapshotChanges().subscribe(async () => {
    //this.initializeDemandes();
    //this.getDemandeType(2)
    // ConsulterDemandesServices.getData().subscribe(item => {
    //   if (item.process) {
    //     this.demandes.splice(item.index, 1);
    //     this.displayDemandes.splice(item.index, 1);
    //     this.demandesColor.fill('light');
    //     this.clickedIndex = -1;
    //   }
    // });
    // })
  }
 
  /* =========================== type by demande ============= */

async initializeDemandes() {
  this.initializing=true
  let result=(await ConsulterDemandesServices.getTypeDemande(this.http))
  //console.log(result);
  this.listedemande = (result.TypeDmande ? Object.values(result.TypeDmande) : [])
  this.demandes=this.listedemande
  //console.log(this.demandes);
  this.initializing=false
  
  this.clickedIndex = -1;
  this.demandesColor = [];
  for (let i = 0; i < this.demandes.length; i++) {
    this.demandes[i] = this.createNewBlankDemande(this.demandes[i]);
    this.demandesColor[i] = 'light';
  }

}
async getDemandeType(typeDemande){
  //console.log(typeDemande);
  this.demandes=[]
  this.listedemandebytype=[]
  //console.log(this.demandes);
this.clickedtypeindex=typeDemande
  this.clickedtype=this.demandeType[typeDemande]
  for(let i=0;i<this.listedemande.length;i++){
    if(this.listedemande[i].typeDemande==typeDemande){
      this.listedemandebytype.push(this.listedemande[i])
    }
  }
  this.demandes=this.listedemandebytype
  //console.log(this.demandes);
  this.myFunction()
}

/* =========================== type by demande ============= */
 
  ngAfterViewInit() { }

  createNewBlankDemande(demande: Demande): Demande {
    let dem = new Demande();
    dem = demande;
    if (dem.parametreDemande.email) {
      dem.parametreDemande.email = '***************';
    }
    if (dem.parametreDemande.phoneNumber) {
      dem.parametreDemande.phoneNumber = '***************';
    }
    if (demande.status) {
      dem.traitedBy = '***************';
    }
    return dem;
  }


  async demClicked(demindex: number) {
    this.demandesColor.fill('light');
    this.demandesColor[demindex] = 'primary';
    this.clickedIndex = demindex;
    const clickedDisplayDemande = this.displayDemandes[demindex];
    const clickedDemande = this.demandes[demindex];
    
    //console.log(Constants.admin.rolesGroupe);
    //console.log(Constants.admin.rolesGroupe.indexOf(RolesId.Dem_Traitement));
    
    if(Constants.admin.rolesGroupe.indexOf(RolesId.Dem_Traitement)!=-1){
      this.cantrite=true
    }

    ConsulterDemandesServices.setDemande(clickedDemande, demindex,this.cantrite);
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

  hoverOn(demindex) {
    if (demindex !== this.clickedIndex) {
      this.demandesColor[demindex] = 'dark';
    }
  }

  hoverOff(demindex) {
    if (demindex === this.clickedIndex) {
      this.demandesColor[demindex] = 'primary';
    } else {
      this.demandesColor[demindex] = 'light';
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
  myFunction() {
    document.getElementById('myDropdown').classList.toggle('show');
  
  }
  async Search(search) {
    if (search !== '') {
      this.demandesColor.fill('light');
      this.clickedDemandeIndex = -1;
      this.demandes = [];
      this.isSearching = true;
      this.initDemande = true;
      if (search.length==8) {
      
        search="222"+search;
      } else {
        
       search=search

      }
      this.nsearch="+"+search;
      let res = await ConsulterDemandesServices.getUserIndicator(this.http, search);
      if (res.demandes) {
        this.exitdemande=true;
        
        this.nexitdemande=false;
        let demandes: Demande[] = Object.values(res.demandes);
        this.demandes = demandes;
      } else {
        this.exitdemande = false;
        this.nexitdemande = true;

      }
      this.initDemande = false;

    }
    

  }
  async endSearch() {
    this.isSearching = false;
    this.exitdemande = false;
    this.nexitdemande = false;
    this.clickedDemandeIndex = -1;
    this.demandesColor.fill('light');
    //@ts-ignore
    (<HTMLElement>document.getElementById("m-search")).value = "";
    
  }


}
