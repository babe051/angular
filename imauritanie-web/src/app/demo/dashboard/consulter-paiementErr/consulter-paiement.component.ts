import { Component, OnInit } from '@angular/core';

import { Paiement } from 'src/Models/paiement';

import { Service } from 'src/Services/Service';
import { HttpClient } from '@angular/common/http';
import { Title } from '@angular/platform-browser';
import { Constants, RolesId } from 'src/Constants/Constants';
import { NotificationB } from 'src/Models/NotifB';
import { NotificationM } from 'src/Models/NotifM';
import { ConsulterPaiementErrService } from './ConsulterPaiementService';
import { PaiementErrMa } from 'src/Models/PaimentErrMa';
import { CatchedPaimet } from 'src/Models/CatchedPaimet';



@Component({
  selector: 'app-consulter-paiementerr',
  templateUrl: './consulter-paiement.component.html',
  styleUrls: ['./consulter-paiement.component.scss']
})


export class ConsulterPaiementErrComponent implements OnInit {

  
  window = window;
  propertie: string = "";
  paiementdata: string = "";
  status: string = "";
  
  paiementlink: string = "";
  paiements: string = "";
  paiement: Paiement[] = [];
  catchedp:CatchedPaimet[]=[];
  
  paiementma: PaiementErrMa[] = [];
  
  paiementColor: string[] = [];
  exitpaiement=false;
  nexitpaiement=false;

  clickedPaiementIndex = -1;
  clickedPaiement: Paiement = new Paiement();
  clickedPaiementma: PaiementErrMa = new PaiementErrMa();

  catchedclickedPaiement: CatchedPaimet = new CatchedPaimet();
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
exitnotif=false;
description="";
clickedloading=false;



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
    let res = await ConsulterPaiementErrService.GetPaiementBankily(this.http);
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
    let res = await ConsulterPaiementErrService.GetPaiementMasrvi(this.http);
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
    let res = await ConsulterPaiementErrService.GetPaiementClick(this.http);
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
      this.initPaiement=true
     let time1 = Date.parse(this.start.toString());
     let time2 = Date.parse(this.end.toString());
     console.log("time 1"+time1)
     console.log("time 2"+time2)
     console.log("number "+search)
     if(this.indexCanal==0){
      let res = await ConsulterPaiementErrService.getPaiementBankilyByDate(this.http,time1,time2,search);
      if (res.paiement) {
        this.description="Ereur retourné par l'opérateur "
        console.log("lllll"+res.paiement.length)
        this.exitpaiement=true;
        this.nexitpaiement=false;
        let paiement: Paiement[] = Object.values(res.paiement);
        this.paiement = paiement;
        this.somme = this.paiement.length
        
      }  if(res.catchedPaiement){
        console.log("caaaatched")
        this.description="Format incorrect"

        let ctch: CatchedPaimet[] = Object.values(res.catchedPaiement);
this.catchedp=ctch;
for (let i = 0; i < this.catchedp.length; i++) {
  let description=this.catchedp[i].description

  description = description.replace(new RegExp("%22", 'g'), "\"")
  description = description.replace(new RegExp("%20", 'g')," ")
  description = description.replace(new RegExp("%5C", 'g'),"\\")
  description = description.replace(new RegExp("%0A", 'g'),"")
  description = description.replace(new RegExp("%7B", 'g'),"{")
  description = description.replace(new RegExp("%7D", 'g'),"}")
  description = description.replace(new RegExp("\"undefined\"", 'g'),"undefined")
  description = description.replace(new RegExp("\"null\"", 'g'),"null")
  description = description.replace("/?","")
  this.catchedp[i].description=description
}

 
        this.exitpaiement=true;
        this.nexitpaiement=false;
   
        this.somme = this.paiement.length+this.catchedp.length
      }else{
        
        this.exitpaiement=false;
        this.nexitpaiement=true;
  
  
      }
     }else if(this.indexCanal==1){
      let res = await ConsulterPaiementErrService.getPaiementMasrviByDate(this.http,time1,time2,search);
      if (res.paiement) {
        console.log("lllll"+res.paiement.length)
        this.exitpaiement=true;
        this.nexitpaiement=false;
        let paiement: PaiementErrMa[] = Object.values(res.paiement);
        this.paiementma = paiement;
        this.somme = this.paiementma.length

        
      } else {
        
        this.exitpaiement=false;
        this.nexitpaiement=true;
  
  
      }
     }else{
     
      let res = await ConsulterPaiementErrService.getPaiementClickByDate(this.http,time1,time2,search);
      if (res.paiement) {
        console.log("lllll"+res.paiement.length)
        this.exitpaiement=true;
        this.nexitpaiement=false;
        let paiement: PaiementErrMa[] = Object.values(res.paiement);
        this.paiementma = paiement;
        this.somme = this.paiementma.length

        
      } else {
        
        this.exitpaiement=false;
        this.nexitpaiement=true;
  
  
      }

     }

   
     this.initPaiement=false

     
     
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
      this.exitpaiement=true;
      this.nexitpaiement=false;
      this.somme=0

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
      // let res = await ConsulterPaiementErrService.GetPaiementBankily(this.http);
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
async getNotifPaiment(){
  this.exitnotif=false;
  let time1 = Date.parse(this.start.toString());
  let time2 = Date.parse(this.end.toString());
  if(this.indexCanal==0){


        let res = await ConsulterPaiementErrService.GetNotifbyIdTransBa(this.http,  time1,time2,this.clickedPaiement.idcom);
  console.log(" nnnn "+JSON.stringify(res.notif))
  if(res.notif){
    this.exitnotif=true;
  for (const key in res.notif) {
    if (res.notif.hasOwnProperty(key)) {
      // Access the value after the "id" field
      const valueAfterId = res.notif[key];
      console.log(valueAfterId);
      this.notifp=valueAfterId;
  
    }
  }
}
  }else if(this.indexCanal==1){

    let res = await ConsulterPaiementErrService.GetNotifbyIdTransMa(this.http,time1,time2,this.clickedPaiementma.idcom);
    console.log(" nnnn "+JSON.stringify(res.notif))
    if(res.notif){
      this.exitnotif=true;
    for (const key in res.notif) {
      if (res.notif.hasOwnProperty(key)) {
        // Access the value after the "id" field
        const valueAfterId = res.notif[key];
        this.notifm=valueAfterId;
    
      }
    }}
  }else if(this.indexCanal==2){

    let res = await ConsulterPaiementErrService.GetNotifbyIdTransCl(this.http, time1,time2,this.clickedPaiement.idcom);
    console.log(" nnnn "+JSON.stringify(res.notif))
    if(res.notif){
      this.exitnotif=true;
    for (const key in res.notif) {
      if (res.notif.hasOwnProperty(key)) {
        // Access the value after the "id" field
        const valueAfterId = res.notif[key];
        console.log(valueAfterId);
        this.notifm=valueAfterId;
    
      }
    }
  }
  }
}

  async paiementClicked(paiementIndex) {
    this.clickedloading=true;
    this.catchedclickedPaiement=new CatchedPaimet();
    console.log("paaaim clicked" +this.indexCanal )
    if (this.clickedPaiementIndex !== paiementIndex) {
      if(this.indexCanal==0){

      this.clickedPaiement = this.paiement[paiementIndex]
      console.log("clllllll "+this.clickedPaiement.created)
      if (this.clickedPaiement.status==0) {
        this.status="OK";
      }else if(this.clickedPaiement.status == 1){
        this.status="Ereur"
      }
      
      }else if(this.indexCanal==1 || this.indexCanal==2){

        this.clickedPaiementma = this.paiementma[paiementIndex]
        if (this.clickedPaiement.status==0) {
          this.status="OK";
        }else if(this.clickedPaiement.status == 1){
          this.status="Ereur"
        }
      }
      this.paiementColor.fill('light');
      this.clickedPaiementIndex = paiementIndex;
      this.paiementColor[paiementIndex] = "primary"
await this.getNotifPaiment();
      // let result = await ConsulterPaiementErrService.GetShortlinkbyIdTrans(this.http, this.clickedPaiement.idT.slice(0, -1) + "3");
      // console.log("reeeeeeees "+result.shortLink)
      // this.shortLink=result.shortLink
   

      
      

      
    }
    this.clickedloading=false;
  }


  async paiementCatchClicked(paiementIndex) {
    console.log("paaaim clicked" +this.indexCanal )
    if (this.clickedPaiementIndex !== paiementIndex) {
this.clickedPaiement=new Paiement()
      this.catchedclickedPaiement = this.catchedp[paiementIndex]
      console.log("clllllll "+this.clickedPaiement.created)
    
      
      
      
      this.paiementColor.fill('light');
      this.clickedPaiementIndex = paiementIndex;
      this.paiementColor[paiementIndex] = "primary"
    
   

      
      

      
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
      let res = await ConsulterPaiementErrService.searchPaiement(this.http, search);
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
