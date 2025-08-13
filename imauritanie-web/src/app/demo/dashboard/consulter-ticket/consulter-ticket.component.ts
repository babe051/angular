import { Component, OnInit } from '@angular/core';

import { Ticket } from 'src/Models/ticket';
import { Sms } from 'src/Models/sms';
import { Qrcode } from 'src/Models/qrcode';




import { ConsulterTicketService } from './ConsulterTicketService';
import { HttpClient } from '@angular/common/http';

import { Title } from '@angular/platform-browser';
import { Constants, RolesId } from 'src/Constants/Constants';


@Component({
  selector: 'app-consulter-ticket',
  templateUrl: './consulter-ticket.component.html',
  styleUrls: ['./consulter-ticket.component.scss']
})


export class ConsulterTicketComponent implements OnInit {

  window = window;
  propertie: string = "";
  ticket: Qrcode[] = [];
  ticketDate: Qrcode[] = [];
  ticketColor: string[] = [];
  exitticket=false;
  nexitticket=false;

  
  clickedTicketIndex = -1;
  clickedticket: Qrcode = new Qrcode();
  clickedticketQrcode: Qrcode = new Qrcode();

  

 

  initTrans = false;
  initDems = false;
  initTicket = false;
  initQrcode = false;
  existeQrcode = true;
  DataDec: Qrcode= new Qrcode();
  existeSms = true;
  position: number;
  ticketLastQrcode: Qrcode[] = []
  ticketLastSms: Sms[] = []
  phoneNumber: string;
  mnt: string[] = [];
  mat: string;
  StatusQr: string;
  validite: string;
  Numbersearch: string;
  smsdata: string = "";
  destinataire:string = "";
  start: Date;
  end: Date;
  smslink: string = "";
  numero: string = "";
  search: string = "";
  Status: string = "";
  initSms = false;
  public disablePage: number;
  public isDisabled: boolean;
  adminGotTheRole = false;
  adminCanSeeQrCodes = false;
  adminCanSeeSMS = false;
  ConsultationAvencer=false;
  somme : number
  justifyingImage;

  isSearching = false;

  constructor(
    private http?: HttpClient,
    private titleService?: Title,

  ) {
        if (Constants.admin.rolesGroupe.indexOf(RolesId.Tickets_Consultation) !== -1) {
          this.adminGotTheRole = true;
          
        if (Constants.admin.rolesGroupe.indexOf(RolesId.QrCodes_Consultation) !== -1) {
          this.adminCanSeeQrCodes = true
        }
        if (Constants.admin.rolesGroupe.indexOf(RolesId.SMS_Consultation) !== -1) {
          this.adminCanSeeSMS = true;
        }
        }
    }


  async ngOnInit() {
    this.titleService.setTitle("Consulter Les Tikets");
    

    this.start = new Date();
    this.end = new Date();

    if (this.adminGotTheRole) {
      //this.initializeUsers()

      

    }

  }

  onStartChange(event) {
    this.start = new Date(event.target.value);
  }

  onEndChange(event) {
    this.end = new Date(event.target.value);
  }


  hoverOntickets(ticketIndex) {
    if (ticketIndex !== this.clickedTicketIndex)
      this.ticketColor[ticketIndex] = "primary"
  }
  

  hoverOfftickets(ticketIndex) {
    if (ticketIndex === this.clickedTicketIndex) {
      this.ticketColor[ticketIndex] = "primary"
    } else {
      this.ticketColor[ticketIndex] = "light"
    }
  }

  async ticketClicked(ticketIndex) {
    if (this.clickedTicketIndex !== ticketIndex) {
      this.clickedticket = this.ticket[ticketIndex] 
      
      this.ticketColor.fill('light');
      this.clickedTicketIndex = ticketIndex;
      this.ticketColor[ticketIndex] = "primary"
      this.ticketLastQrcode = [];

      if (this.clickedticket.destinataire.length==11) {
        this.destinataire="+"+this.clickedticket.destinataire;
      }else {
        this.destinataire=this.clickedticket.destinataire;
      }

      if (this.clickedticket.validite==9999) {
        this.validite="illimité";
      }else if(this.clickedticket.validite <= 0){ 
        this.validite="Expiré"
      }
      else {
        this.validite=""+this.clickedticket.validite;
      }


      if (this.clickedticket.montant==5) {
        this.StatusQr="Unitaire";
      }else if(this.clickedticket.montant == 50){
        this.StatusQr="Pack 15 jour"
      }else if(this.clickedticket.montant == 100){
        this.StatusQr="Pack 1 mois"
      }else if(this.clickedticket.montant == 200){
        this.StatusQr="Pack 2 mois"
      }
      else if(this.clickedticket.montant == 300){
        this.StatusQr="Pack 3 mois"
      }else if(this.clickedticket.montant == 400){
        this.StatusQr="Pack 4 mois"
      }else if(this.clickedticket.montant == 500){
        this.StatusQr="Pack 5 mois"
      }else if(this.clickedticket.montant == 600){
        this.StatusQr="Pack 6 mois"
      }else if(this.clickedticket.montant == 700){
        this.StatusQr="Pack 7 mois"
      }else if(this.clickedticket.montant == 800){
        this.StatusQr="Pack 8 mois"
      }else if(this.clickedticket.montant == 900){
        this.StatusQr="Pack 9 mois"
      } 
      else if(this.clickedticket.montant == 1000){
        this.StatusQr="Pack 1 ans"
      }
      else {
        this.StatusQr="Indeterminé"
      }
       
      this.initialiazeSms()
      
      
      

    }
  }
 
  
  async initialiazeSms() {
    this.initSms = true
    if (this.clickedTicketIndex != -1) {
      this.ticketLastSms = [];
      if (this.clickedticket.hasOwnProperty('destinataire') && (this.Numbersearch != this.clickedticket.acheteur)) {
        if(this.clickedticket.destinataire.length <= 8){
          this.numero= "+222"+this.clickedticket.destinataire
        }else if(this.clickedticket.destinataire.length == 11){
          this.numero= "+"+this.clickedticket.destinataire
        }else{
          this.numero= this.clickedticket.destinataire 
        }
         
      } else {
        
          this.numero= this.clickedticket.acheteur;
        
      }
      let result = await ConsulterTicketService.searchSMS(this.http, this.numero);
      this.ticketLastSms = (result.sms ? Object.values(result.sms) : [])
      
      if(this.ticketLastSms.length !=0){
        this.existeSms=true
        for (let sms of this.ticketLastSms) {
          let message= sms.msg;
          let datasms=message.split("lien: ");
          this.smslink=datasms[1];
          this.smsdata=datasms[0];
    
          
        }
        
      }else{this.existeSms=false}

    }
    this.existeSms = false
  }
  

 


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






  

  ngAfterViewInit() { }

  
  showThirdDiv: boolean = true;
  
  async searchDateTicket(search) {
     try {
      this.ticketDate = [];
      let time1 = Date.parse(this.start.toString());
      let time2 = Date.parse(this.end.toString());
    

      let resultticketdate = await ConsulterTicketService.getTicketByDate(this.http, time1, time2, search);
      let ticketDate = resultticketdate.ticket;
      this.ticketDate = ticketDate ? Object.values(ticketDate) : [];

      for (let i = 0; i < this.ticketDate.length; i++) {        
        let time00 = this.ticketDate[i].created
        const date = new Date(time00);
        this.ticketDate[i].date1 = date.toLocaleString();   
      }
      this.somme = this.ticketDate.length
      var som = document.getElementById("som");
      if (som.style.display === "none") {
        som.style.display = "block";   
      }
      this.showThirdDiv = false;
      console.log(this.ticketDate.length);
      console.log("iiiiiiiiiiiiiiiiii");
      console.log(search);
      console.log(ticketDate);
      console.log(time1);
      console.log(time2);
      
      
    } catch (e) {
      console.log("here is the error");
      console.log(e);
    }
  }

  async ticketClicked1(ticketIndex) {
    if (this.clickedTicketIndex !== ticketIndex) {
      this.clickedticket = this.ticketDate[ticketIndex] 
      
      this.ticketColor.fill('light');
      this.clickedTicketIndex = ticketIndex;
      this.ticketColor[ticketIndex] = "primary"
      this.ticketLastQrcode = [];

      if (this.clickedticket.destinataire.length==11) {
        this.destinataire="+"+this.clickedticket.destinataire;
      }else {
        this.destinataire=this.clickedticket.destinataire;
      }

      if (this.clickedticket.validite==9999) {
        this.validite="illimité";
      }else if(this.clickedticket.validite <= 0){ 
        this.validite="Expiré"
      }
      else {
        this.validite=""+this.clickedticket.validite;
      }


      if (this.clickedticket.montant==5) {
        this.StatusQr="Unitaire";
      }else if(this.clickedticket.montant == 50){
        this.StatusQr="Pack 15 jour"
      }else if(this.clickedticket.montant == 100){
        this.StatusQr="Pack 1 mois"
      }else if(this.clickedticket.montant == 200){
        this.StatusQr="Pack 2 mois"
      }
      else if(this.clickedticket.montant == 300){
        this.StatusQr="Pack 3 mois"
      }else if(this.clickedticket.montant == 400){
        this.StatusQr="Pack 4 mois"
      }else if(this.clickedticket.montant == 500){
        this.StatusQr="Pack 5 mois"
      }else if(this.clickedticket.montant == 600){
        this.StatusQr="Pack 6 mois"
      }else if(this.clickedticket.montant == 700){
        this.StatusQr="Pack 7 mois"
      }else if(this.clickedticket.montant == 800){
        this.StatusQr="Pack 8 mois"
      }else if(this.clickedticket.montant == 900){
        this.StatusQr="Pack 9 mois"
      } 
      else if(this.clickedticket.montant == 1000){
        this.StatusQr="Pack 1 ans"
      }
      else {
        this.StatusQr="Indeterminé"
      }
       
      this.initialiazeSms()
      
      
      

    }
  }

  async Search(search) {
    if (search !== '') {
      this.ticketColor.fill('light');
      this.clickedTicketIndex = -1;
      this.ticket = [];
      this.isSearching = true;
      this.initTicket = true;
      let Nsearch;
      if(search.length <= 8){
        Nsearch= "+222"+search;
      }else if(search.length == 11){
        Nsearch= "+"+search;
      }else{
        Nsearch= search;
      }
      this.Numbersearch = Nsearch;

      
      let result = await ConsulterTicketService.searchQrcode(this.http, Nsearch);
      
        if (result.qrcodes) {
          this.exitticket=true;
          this.nexitticket=false;
  
          let ticket: Qrcode[] = Object.values(result.qrcodes);
          this.ticket = ticket;
          
          for (let i = 0; i < this.ticket.length; i++) {        
            let time00 = this.ticket[i].created
            const date = new Date(time00);
            this.ticket[i].date = date.toLocaleString();
            
          }
   
        } else {
          this.exitticket=false;
          this.nexitticket=true;
  
  
        }
      this.initTicket = false;
    }

  }

  async endSearch() {
    this.isSearching = false;
    this.exitticket=false;
    this.nexitticket=false;
    this.clickedTicketIndex=-1;
    this.ticketColor.fill('light');
    //@ts-ignore
    (<HTMLElement>document.getElementById("m-search")).value = "";
    
  }
  
}
