import { Component, OnInit } from '@angular/core';

import { Paiement } from 'src/Models/paiement';

import { Service } from 'src/Services/Service';
import { ConsulterPaiementEncrsService } from './ConsulterPaiementService';
import { HttpClient } from '@angular/common/http';
import { Title } from '@angular/platform-browser';
import { Constants, RolesId } from 'src/Constants/Constants';
import { NotificationB } from 'src/Models/NotifB';
import { NotificationM } from 'src/Models/NotifM';



@Component({
  selector: 'app-consulter-paiement',
  templateUrl: './consulter-paiement.component.html',
  styleUrls: ['./consulter-paiement.component.scss']
})


export class ConsulterPaiementEncrsComponent implements OnInit {

  
  window = window;
  propertie: string = "";
  paiementdata: string = "";
  etat: string = "";
  status: string = "";
  
  paiementlink: string = "";
  paiements: string = "";
  paiement: Paiement[] = [];
  paiementColor: string[] = [];
  exitpaiement=false;
  nexitpaiement=false;
  clickedloading=false;
  exitnotif=false;

  clickedPaiementIndex = -1;
  clickedPaiement: Paiement = new Paiement();

  claimsType = ['Bankily', 'Masrvi','Click'];
  indexCanal=0;
  start: Date;
  end: Date;
  

  posts: any;
  initPaiement = false;
  public disablePage: number;
  public isDisabled: boolean;
  adminGotTheRole = false;
 
  justifyingImage;

  isSearching = false;
  somme : number
  shortLink=""
notifp :NotificationB = new NotificationB()
notifm :NotificationM = new NotificationM()

notifst: string = "";



  constructor(
    private http?: HttpClient,
    private titleService?: Title,

  ) {
    if (Constants.admin.rolesGroupe.indexOf(RolesId.PAIEMENT_Consultation) !== -1) {
      this.adminGotTheRole = true;

    }
  }

 
  async ngOnInit() {
    this.titleService.setTitle("Consulter les Paiement");
    this.start = new Date();
    this.end = new Date();

    if (this.adminGotTheRole) {

      

    }

  }



  async GetPaiementBankily(){
    let res = await ConsulterPaiementEncrsService.GetPaiementBankily(this.http);
    console.log("ress"+JSON.stringify(res.paiement))
    if (res.paiement) {
      this.exitpaiement=true;
      this.nexitpaiement=false;

      let paiement: Paiement[] = Object.values(res.paiement);
      this.paiement = paiement;
      this.somme = this.paiement.length

      
    } else {
      
      this.exitpaiement=false;
      this.nexitpaiement=true;


    }
    this.initPaiement = false;
  }
  async GetPaimentMasrvi(){
    let res = await ConsulterPaiementEncrsService.GetPaiementMasrvi(this.http);
    console.log("ress"+JSON.stringify(res.paiement))
    if (res.paiement) {
      this.exitpaiement=true;
      this.nexitpaiement=false;
      let paiement: Paiement[] = Object.values(res.paiement);
      this.paiement = paiement;
      this.somme = this.paiement.length

      
    } else {
      
      this.exitpaiement=false;
      this.nexitpaiement=true;


    }
  }
 
  async GetPaimentClick(){
    let res = await ConsulterPaiementEncrsService.GetPaiementClick(this.http);
    console.log("ress"+JSON.stringify(res.paiement))
    if (res.paiement) {
      this.exitpaiement=true;
      this.nexitpaiement=false;
      let paiement: Paiement[] = Object.values(res.paiement);
      this.paiement = paiement;
      this.somme = this.paiement.length

      
    } else {
      
      this.exitpaiement=false;
      this.nexitpaiement=true;


    }
  }
 
//   function filterByTimestamp(paiements: Paiement[], startTimestamp: number, endTimestamp: number): Paiement[] {
//     return paiements.filter(p => p.created! >= startTimestamp && p.created! <= endTimestamp);
// }

  async searchDatePaiment(search) {
    try {
      this.initPaiement=true;
     let time1 = Date.parse(this.start.toString());
     let time2 = Date.parse(this.end.toString());
     console.log("time 1"+time1)
     console.log("time 2"+time2)
     console.log("number "+search)
     let number =search.length==0?search:Number("222"+search)
     if(this.indexCanal==0){
      let res = await ConsulterPaiementEncrsService.getPaiementBankilyEncrsByDate(this.http,time1,time2,number);
      if (res.paiement) {
        console.log("lllll"+res.paiement.length)
        this.exitpaiement=true;
        this.nexitpaiement=false;
        let paiement: Paiement[] = Object.values(res.paiement);
        this.paiement = paiement;
        this.somme = this.paiement.length

        
      } else {
        
        this.exitpaiement=false;
        this.nexitpaiement=true;
  
  
      }
     }else if(this.indexCanal==1){
     
      let res = await ConsulterPaiementEncrsService.getPaiementMasrviEncrsByDate(this.http,time1,time2,number);
      if (res.paiement) {
        console.log("lllll"+res.paiement.length)
        this.exitpaiement=true;
        this.nexitpaiement=false;
        let paiement: Paiement[] = Object.values(res.paiement);
        this.paiement = paiement;
        this.somme = this.paiement.length
        
      } else {
        
        this.exitpaiement=false;
        this.nexitpaiement=true;
  

      }

     }else if(this.indexCanal==2){
      let res = await ConsulterPaiementEncrsService.getPaiementClickEncrsByDate(this.http,time1,time2,number);
      if (res.paiement) {
        console.log("lllll"+res.paiement.length)

        this.exitpaiement=true;
        this.nexitpaiement=false;
        let paiement: Paiement[] = Object.values(res.paiement);
        this.paiement = paiement;
        this.somme = this.paiement.length

        
      } else {
        
        this.exitpaiement=false;
        this.nexitpaiement=true;
  
  
      }

     }
     this.initPaiement=false;

   

     
     
   } catch (e) {
     console.log("here is the error");
     console.log(e);
   }
 }


  async getPaymentBytype(index) {
    document.getElementById('myDropdown').classList.toggle('show');
   console.log("indeeeex"+index);
      this.paiementColor.fill('light');
      this.clickedPaiementIndex = -1;
      this.paiement = [];
      this.isSearching = true;
      this.initPaiement = true;
      this.exitpaiement=true;
      this.nexitpaiement=false;
      this.somme=0;
      this.shortLink=""
      if(index==0){
        // this.GetPaiementBankily();
        this.indexCanal=0;
      }else if(index==1){
      // this.GetPaimentMasrvi();
      this.indexCanal=1;

      }else if(index==2){
      // this.GetPaimentClick();
      this.indexCanal=2;

      }
      // let res = await ConsulterPaiementEncrsService.GetPaiementBankily(this.http);
      // console.log("ress"+JSON.stringify(res.paiement))
      // if (res.paiement) {
      //   this.exitpaiement=true;
      //   this.nexitpaiement=false;

      //   let paiement: Paiement[] = Object.values(res.paiement);
      //   this.paiement = paiement;
        
      // } else {
        
      //   this.exitpaiement=false;
      //   this.nexitpaiement=true;


      // }
    this.initPaiement = false;
    

  }

  getStatuts(st){
   if(st==0)return "Ok"
   else return "Ereur"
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
  hoverOnPaiement(paiementIndex) {
    if (paiementIndex !== this.clickedPaiementIndex)
      this.paiementColor[paiementIndex] = "primary"
  }

  hoverOffPaiement(paiementIndex) {
    if (paiementIndex === this.clickedPaiementIndex) {
      this.paiementColor[paiementIndex] = "primary"
    } else {
      this.paiementColor[paiementIndex] = "light"
    }
  }
// async getNotifPaiment(){
//   const date = new Date(this.clickedPaiement.created);
//   this.exitnotif=false;
//   date.setHours(0, 0, 0, 0);
//   console.log("time "+date.getTime().toString())
//   if(this.indexCanal==0){
//         let res = await ConsulterPaiementEncrsService.GetNotifbyIdTransBa(this.http,  date.getTime().toString(),this.clickedPaiement.ref);
//   console.log(" nnnn "+JSON.stringify(res.notif))
//   if(res.nnotif){
//     this.exitnotif=true;
//   for (const key in res.notif) {
//     if (res.notif.hasOwnProperty(key)) {
//       // Access the value after the "id" field
//       const valueAfterId = res.notif[key];
//       console.log(valueAfterId);
//       this.notifp=valueAfterId;
  
//     }
//   }
// }
//   }else if(this.indexCanal==1){
//     let res = await ConsulterPaiementEncrsService.GetNotifbyIdTransMa(this.http, date.getTime().toString(),this.clickedPaiement.idcom);
//     console.log(" nnnn "+JSON.stringify(res.notif))
//     if(res.nnotif){
//       this.exitnotif=true;
//     for (const key in res.notif) {
//       if (res.notif.hasOwnProperty(key)) {
//         // Access the value after the "id" field
//         const valueAfterId = res.notif[key];
//         console.log(valueAfterId);
//         this.notifm=valueAfterId;
    
//       }
//     }
//   }
//   }else if(this.indexCanal==2){
//     let res = await ConsulterPaiementEncrsService.GetNotifbyIdTransMa(this.http, date.getTime().toString(),this.clickedPaiement.idcom);
//     console.log(" nnnn "+JSON.stringify(res.notif))
//     if(res.nnotif){
//       this.exitnotif=true;
//     for (const key in res.notif) {
//       if (res.notif.hasOwnProperty(key)) {
//         // Access the value after the "id" field
//         const valueAfterId = res.notif[key];
//         console.log(valueAfterId);
//         this.notifm=valueAfterId;
    
//       }
//     }
//   }
//   }
// }

  async paiementClicked(paiementIndex) {
    if (this.clickedPaiementIndex !== paiementIndex) {
      this.clickedloading=true;
      this.clickedPaiement = this.paiement[paiementIndex]
      this.clickedPaiementIndex = paiementIndex;

      this.paiementColor.fill('light');

// await this.getNotifPaiment();
      // let result = await ConsulterPaiementEncrsService.GetShortlinkbyIdTrans(this.http, this.clickedPaiement.idT.slice(0, -1) + "3");
      // console.log("reeeeeeees "+result.shortLink)
      // this.shortLink=result.shortLink
      this.paiementColor[paiementIndex] = "primary"

      if (this.clickedPaiement.status==0) {
        this.status="OK";
        this.etat="En attente, source inconnue";
      }else if(this.clickedPaiement.status == 1){
        this.status="OK"
        this.etat="Sauvegardé"
      }
      else if(this.clickedPaiement.status==2) {
        this.status="Annulé"
        this.etat="Non récupéré";
      }

      this.clickedloading=false;

    }
  }





  
  

  ngAfterViewInit() { }

  timestampToDate(timestamp) {
    let date = new Date(timestamp);
    return this.valueOf(date.getDate()) + "/" + this.valueOf(date.getMonth().valueOf() + 1) + "/" + date.getFullYear() + " - " + this.valueOf(date.getHours()) + ":" + this.valueOf(date.getMinutes()) + ":" + this.valueOf(date.getSeconds());
  }

  valueOf(i: number): string {
    if (i < 10) {
      return "0" + i
    }
    return i.toString();
  }

    async Search(search) {
    if (search !== '') {
      this.paiementColor.fill('light');
      this.clickedPaiementIndex = -1;
      this.paiement = [];
      this.isSearching = true;
      this.initPaiement = true;
      if (search.length==8) {
      
        search="222"+search;
      } else {
        
       search=search

      }
      let res = await ConsulterPaiementEncrsService.searchPaiement(this.http, search);
      if (res.paiement) {
        this.exitpaiement=true;
        this.nexitpaiement=false;

        let paiement: Paiement[] = Object.values(res.paiement);
        this.paiement = paiement;
        
      } else {
        
        this.exitpaiement=false;
        this.nexitpaiement=true;


      }
      this.initPaiement = false;
    }

  }

  async endSearch() {
    this.isSearching = false;
    this.exitpaiement=false;
    this.nexitpaiement=false;
    this.clickedPaiementIndex=-1;

    this.paiementColor.fill('light');
    //@ts-ignore
    (<HTMLElement>document.getElementById("m-search")).value = "";
    (<HTMLElement>document.getElementById("no-search")).setAttribute("hidden", "true");
  

  }


}
