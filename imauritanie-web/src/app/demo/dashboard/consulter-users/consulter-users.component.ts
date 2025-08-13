import { Component, OnInit } from '@angular/core';

import { User } from 'src/Models/User';
import { Demande } from 'src/Models/demande';
import { Transaction } from 'src/Models/transaction';
import { Notification } from 'src/Models/notification';
import { Justification } from 'src/Models/Justification';
import { Reclamation } from 'src/Models/reclamation';

import { Service } from 'src/Services/Service';
import { ConsulterUsersService } from './ConsulterUsersService';
import { ConsulterDemandesServices } from '../consulter-demandes/Consulter-Demandes.Service';
import { ConsulterTransactionsService } from '../consulter-transactions/ConsulterTransactionServices';
import { HttpClient } from '@angular/common/http';
import { ClaimService } from '../consulter-claims/ClaimsService';
import { Title } from '@angular/platform-browser';
import { ConsulterNotificationService } from '../consulter-notifications/ConsulterNotificationService';
import { Constants, RolesId } from 'src/Constants/Constants';
import { Uindic } from 'src/Models/uindic';
import { Uservice } from 'src/Models/uservice';
import * as firebase from 'firebase';
import { Paiement } from 'src/Models/paiement';
import { ConsulterPaiementService } from '../consulter-paiement/ConsulterPaiementService';
import { ConsulterTicketService } from '../consulter-ticket/ConsulterTicketService';
import { Qrcode } from 'src/Models/qrcode';
import { Ticket } from 'src/Models/ticket';
import { ConsulterSMSService } from '../consulter-sms/ConsulterSMSService';
import { Sms } from 'src/Models/sms';


@Component({
  selector: 'app-consulter-users',
  templateUrl: './consulter-users.component.html',
  styleUrls: ['./consulter-users.component.scss']
})


export class ConsulterUsersComponent implements OnInit {

  window = window;
  propertie: string = "";
  users: User[] = [];
  usersColor: string[] = [];
  exituser=false;
  nexituser=false;
  existeClaim=true;
  existeDemande=true;
  existeTrans=false;
  clickedUserIndex = -1;
  clickedUser: User = new User();
  clickedUindic: Uindic = new Uindic();
  uindic: Uindic[] = [];
  clickedUservice: Uservice = new Uservice();
  uservice: Uservice[] = [];
  clickedPaiment: Paiement = new Paiement();
  clickedticket: Qrcode = new Qrcode();
  ticketDate: Qrcode[] = [];
  destinataire:string = "";
  validite: string;
  StatusQr: string;
  smsDate: Sms[] = [];
  clickedSms: Sms = new Sms();

  smsdata: string = "";
  
  smslink: string = "";

  shortLink:string="";



  
  userLastDemandes: Demande[] = [];
  userLastDemandesDate: Demande[] = [];
  userLastTransactions: Transaction[] = []
  userLastTransactionsDate: Transaction[] = [];
  userLastNotifications: Notification[] = [];
  userLastNotificationsDate: Notification[] = [];
  userLastClaims: Reclamation[] = []
  userLastPaiment: Paiement[] = []

  userLastDisplayTransactions: Transaction[] = []
  userLastDisplayTransactionsDate: Transaction[] = []
  userLastDisplayNotifications: Notification[] = [];

  demandeType: string[] = ["Approuvé", "Identité", "Portefeuille", "Agréé proche", "Voucher", "Service"];
  operationType: string[] = ["Paiement ", "Demande de Paiement", "Réception de Paiement", "Réception de Demande de Paiement", "Service", "Transfert", "Consommation"];
  operationType1: string[] = ["Paiement ", "Demande de Paiement", "Réception de Paiement", "Réception de Demande de Paiement", "Service", "Transfert", "Consommation"];
  walletType: string[] = ["Without App", "Classique", "Pending Argent", "Argent", "Pending Or", "Or", "Pending Platinuim", "Platinuim"];
  claimsType: string[] = ["erreur de notification", "demande de paiment bloquée", "operation de paiement bloquée", "delai de la transaction", "echec agréé", "echec connection"
    , "impossible d'accéder aux informations personnelles", "echec de reçu message de verification", "echec operation de transaction"];
  claimsStatus = ["non traitée", "traitée"];
  notificationType = ["Information", "Opération", "Systéme", "Utilisateur"];
  posts: any;

  initTrans = false;
  initDems = false;
  initUsers = false;
  initClaims = false;
  initNotif = false;
  initPayment = false;
  initTickets = false;
  initSMS=false;
  public disablePage: number;
  public isDisabled: boolean;
  adminGotTheRole = false;
  adminCanSeeDemandes = false;
  adminCanSeeTransactions = false;
  adminCanSeeNotifications = false;
  adminCanSeeClaims = false;
  ConsultationAvencer=false;
  updatedchosen = [];
  justifyingImage;

  isSearching = false;

  value1: string;
  value2: string;
  start: Date;
  end: Date;
  etat: string = "";
  status: string = "";
  filteredTransactions: Transaction[] = []; 
  searchDate: string = ''; 

  clickedTicketIndex = -1;
  clickedticketQrcode: Qrcode = new Qrcode();
  ticketColor: string[] = [];
  ticket: Qrcode[] = [];
  initTicket = false;
  exitticket=false;
  nexitticket=false;




  constructor(
    private http?: HttpClient,
    private titleService?: Title,

  ) {
      if (Constants.admin.rolesGroupe.indexOf(RolesId.Users_Consultation) !== -1) {
        this.adminGotTheRole = true;
        if (Constants.admin.rolesGroupe.indexOf(RolesId.Trans_Consultation) !== -1) {
          this.adminCanSeeTransactions = true
        }
        if (Constants.admin.rolesGroupe.indexOf(RolesId.consulter_demandes) !== -1) {
          this.adminCanSeeDemandes = true;
        }
        if (Constants.admin.rolesGroupe.indexOf(RolesId.Notif_Consultation) !== -1) {
          this.adminCanSeeNotifications = true;
        }
        if (Constants.admin.rolesGroupe.indexOf(RolesId.Rec_Consultation) !== -1) {
          this.adminCanSeeClaims = true;
        }
        if (Constants.admin.rolesGroupe.indexOf(RolesId.Avence_Consultation) !== -1) {
          this.ConsultationAvencer = true;
          //document.getElementById("arrow-down").disabled = true;
        }

      }
    }


  async ngOnInit() {
    this.titleService.setTitle("Consulter Les Utilisateurs");
    this.start = new Date();
    this.end = new Date();
    
    if (this.adminGotTheRole) {

    }

  }
  onStartChange(event) {
    this.start = new Date(event.target.value);
  }

  onEndChange(event) {
    this.end = new Date(event.target.value);
  }

  hoverOnUsers(userIndex) {
    if (userIndex !== this.clickedUserIndex)
      this.usersColor[userIndex] = "primary"
  }

  hoverOffUsers(userIndex) {
    if (userIndex === this.clickedUserIndex) {
      this.usersColor[userIndex] = "primary"
    } else {
      this.usersColor[userIndex] = "light"
    }
  }

  async Search(search) {
    
    if (search !== '') {
      this.usersColor.fill('light');
      this.clickedUserIndex = -1;
      this.users = [];
     
      this.isSearching = true;
      this.initUsers = true;
      if (search.length==8) {
      
        search="+222"+search;
      } else if (search.length==11) {
        search="+"+search;

        
       
        
        
      }else{
        search=search
      }
      // console.log("Raaaaaaaaaaaaaaaaaaaaaaaaaaa3ini ya Fatimetou")
      // console.log(JSON.stringify(this.clickedUser))
      let res = await ConsulterUsersService.searchUsers(this.http, search);
   
      if (res.users) {
        this.exituser=true;
        this.nexituser=false;
        let users: User[] = Object.values(res.users);
       
        
        
        this.users = users;
        
        // console.log("wiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii")
        // console.log(this.uindic)
 
      } else {
       
        this.exituser = false;
        this.nexituser = true;

      }
      this.initUsers = false;

    }
    

  }






  async refreshTable(){
    for(let element of  this.updatedchosen.keys())
    {
      let result = await ConsulterUsersService.updateUserServicechosen(this.http, this.clickedUser.id, this.updatedchosen[element], element);
    }

    this.updatedchosen = []
    location.reload();
     
  }
  async enableSwitch(serviceIndex){
    try {
      this.updatedchosen[serviceIndex] = 2
      this.clickedUservice.chosen = 2;
      var btn = document.getElementById("myBtn");
      if (btn.style.display === "none") {
        btn.style.display = "block";   
      }
      } catch (error) {
        console.log("heeeeeeeeeeeeeeeeeeeeeeeeeere is the enable error")
        console.log(error)
      }
  }
  async disableSwitch(serviceIndex){
    try {
    this.updatedchosen[serviceIndex] = 0
    this.clickedUservice.chosen = 0;
    var btn = document.getElementById("myBtn");
      if (btn.style.display === "none") {
        btn.style.display = "block";   
      }
    } catch (error) {
      console.log("heeeeeeeeeeeeeeeeeeeeeeeeeere is the disable error")
      console.log(error)
    }
  };
showThirdDiv: boolean = true;

async searchDateTransaction() {
  try {
    this.userLastTransactionsDate = [];
    this.userLastDisplayTransactionsDate = [];
    let time1 = Date.parse(this.start.toString());
    let time2 = Date.parse(this.end.toString());
    let resulttransdate = await ConsulterUsersService.getTransactionsByDate(this.http, this.clickedUser.id, time1, time2);
    let userLastTransactionsDate = resulttransdate.transactions;
    let userLastDisplayTransactionsDate = resulttransdate.transactions;
    this.userLastTransactionsDate = userLastTransactionsDate ? Object.values(userLastTransactionsDate) : [];
    this.userLastDisplayTransactionsDate = userLastTransactionsDate ? Object.values(userLastTransactionsDate) : [];
    this.showThirdDiv = false;
  } catch (e) {
    console.log("here is the error");
    console.log(e);
  }
}

async searchDateDemande() {
  try {
    this.userLastDemandesDate = [];
    // this.userLastDisplayTransactionsDate = [];
    let time1 = Date.parse(this.start.toString());
    let time2 = Date.parse(this.end.toString());
    let resultdemandedate = await ConsulterUsersService.getDemandesByDate(this.http, this.clickedUser.id, time1, time2);
    let userLastDemandesDate = resultdemandedate.demandes;
    // let userLastDisplayTransactionsDate = resultdemandedate.transactions;
    this.userLastDemandesDate = userLastDemandesDate ? Object.values(userLastDemandesDate) : [];
    // this.userLastDisplayTransactionsDate = userLastDemandesDate ? Object.values(userLastDemandesDate) : [];
    this.showThirdDiv = false;
  } catch (e) {
    console.log("here is the error");
    console.log(e);
  }
}

async searchDateNotification() {
  try {
    this.userLastNotificationsDate = [];
    // this.userLastDisplayTransactionsDate = [];
    let time1 = Date.parse(this.start.toString());
    let time2 = Date.parse(this.end.toString());
    let resultnotificationdate = await ConsulterUsersService.getNotificationsByDate(this.http, this.clickedUser.id, time1, time2);
    let userLastNotificationsDate = resultnotificationdate.notifications;
    // let userLastDisplayTransactionsDate = resultdemandedate.transactions;
    this.userLastNotificationsDate = userLastNotificationsDate ? Object.values(userLastNotificationsDate) : [];
    // this.userLastDisplayTransactionsDate = userLastDemandesDate ? Object.values(userLastDemandesDate) : [];
    this.showThirdDiv = false;
    console.log("les notiiiiiiiiiiiiiiiiiifications")
    console.log(userLastNotificationsDate)
  } catch (e) {
    console.log("here is the error");
    console.log(e);
  }
}

  async initializeTransactions() {
    
    this.initTrans = true
    if (this.clickedUserIndex != -1) {
      this.userLastTransactions = [];
      
      this.userLastDisplayTransactions = [];
      let result = await ConsulterUsersService.getTransactionsByUserId(this.http, this.clickedUser.id)
      let userLastTransactions = result.transactions;
      
      let userLastDisplayTransactions = result.displayTransactions;
      console.log("traaaaaaaaaaaaaaaaaaaaaaaaaaaaaaansaction de la dernière heure");
      console.log(userLastTransactions);
     
      
      
      userLastTransactions = (userLastTransactions ? Object.values(userLastTransactions) : [])
      
      if(userLastTransactions.length !=0){
        this.existeTrans=true
        

      }else{this.existeTrans=false}
      userLastDisplayTransactions = (userLastDisplayTransactions ? Object.values(userLastDisplayTransactions) : [])
      let i = 0;
      while (i < userLastTransactions.length) {
        this.userLastTransactions[this.userLastTransactions.length] = userLastTransactions[userLastTransactions.length - i - 1];
        this.userLastDisplayTransactions[this.userLastDisplayTransactions.length] = userLastDisplayTransactions[userLastDisplayTransactions.length - i - 1]
        i++;
      }
    }
    this.initTrans = false
  }
  
 
  async userClicked(userIndex) {
    try{
    if (this.clickedUserIndex !== userIndex) {
      this.clickedUser = this.users[userIndex];
      let search = this.clickedUser.id
      // Start indicators of users
      this.uindic = [];
      let res1 = await ConsulterUsersService.getUserIndicator(this.http, search);
      if(res1.indicateurs != null){
       let indicateur: Uindic[] = Object.values(res1.indicateurs);
       this.uindic = indicateur;
       this.clickedUindic = this.uindic[0];
      }
      // End indicators of users
      //--------------------------
      // Start services of users
      try{
      this.uservice = [];
      let res2 = await ConsulterUsersService.getUserService(this.http, search);
      let service: Uservice[] = Object.values(res2.services);
      this.uservice = service;
      for (let i = 0; i < this.uservice.length; i++) {
        this.clickedUservice = this.uservice[i];
      }
      // this.clickedUservice = this.uservice[userIndex];
        

    }catch(e){
      console.log('lmouchkiiiiiiiiiiiiiiiiiiiiiiiiiile houn')
      console.log(e)
    }
      // End services of users
     
      this.usersColor.fill('light');
      this.clickedUserIndex = userIndex;
      this.usersColor[userIndex] = "primary"
      this.initializeDemandes();
     
        this.initializeTransactions()
    //  this.initializePayments()
       this.initialiazeClaims()
       this.initializeNotifications()
    }
  }catch(e){
    console.log('heeeeeeeeeeeeeeeeeeeeere 1')
    console.log(e)
  }
  }

  async initialiazeClaims() {
    console.log("useeeer  "+this.clickedUser.id)
    this.initClaims = true
    if (this.clickedUserIndex != -1) {
      this.userLastClaims = [];
      let result = await ConsulterUsersService.getClaimsByUserId(this.http, this.clickedUser.id);
      this.userLastClaims = (result.claims ? Object.values(result.claims) : [])
      //console.log(this.userLastClaims.length)
      if(this.userLastClaims.length !=0){
        this.existeClaim=true
      

      }else{this.existeClaim=false}

    }
    this.initClaims = false
  }



  async initializePayments() {
    this.initPayment = true
    if (this.clickedUserIndex != -1) {
      this.userLastPaiment = [];
      let time1 = Date.parse(this.start.toString());
      let time2 = Date.parse(this.end.toString());
      let result = await ConsulterUsersService.getPaiementUserByDate(this.http, this.clickedUser.id,time1,time2);
      const userLastPaimentba = result.paiementba ? Object.values(result.paiementba) : [];
      const userLastPaimentma = result.paiementma ? Object.values(result.paiementma) : [];
      const userLastPaimentclick = result.paiementclick ? Object.values(result.paiementclick) : [];

      this.userLastPaiment = userLastPaimentba.concat(userLastPaimentma, userLastPaimentclick);


      console.log("leeeeen " +this.userLastPaiment.length)
      if(this.userLastPaiment.length !=0){
        this.existeClaim=true
      }else{
        this.existeClaim=false
      }
    }
    this.initPayment = false
  }

  async initializeTickets() {
    this.initTickets = true
    if (this.clickedUserIndex != -1) {
      this.userLastPaiment = [];
      let time1 = Date.parse(this.start.toString());
      let time2 = Date.parse(this.end.toString());
      console.log("phone number "+this.clickedUser.phoneNumber.substring(4))
      let result = await ConsulterTicketService.getTicketByDate(this.http, time1,time2,this.clickedUser.phoneNumber.substring(4));
      const userLastPaimentba = result.paiementba ? Object.values(result.paiementba) : [];
      const userLastPaimentma = result.paiementma ? Object.values(result.paiementma) : [];
      const userLastPaimentclick = result.paiementclick ? Object.values(result.paiementclick) : [];

      this.userLastPaiment = userLastPaimentba.concat(userLastPaimentma, userLastPaimentclick);


      console.log("leeeeen " +this.userLastPaiment.length)
      if(this.userLastPaiment.length !=0){
        this.existeClaim=true
      }else{
        this.existeClaim=false
      }
    }
    this.initTickets = false
  }




  
  async searchDateTicket() {
    try {
     this.ticketDate = [];
     let time1 = Date.parse(this.start.toString());
     let time2 = Date.parse(this.end.toString());
   

     let resultticketdate = await ConsulterTicketService.getTicketByDate(this.http, time1, time2, this.clickedUser.phoneNumber.substring(4));
     let ticketDate = resultticketdate.ticket;
     this.ticketDate = ticketDate ? Object.values(ticketDate) : [];

     for (let i = 0; i < this.ticketDate.length; i++) {        
       let time00 = this.ticketDate[i].created
       const date = new Date(time00);
       this.ticketDate[i].date1 = date.toLocaleString();   
     }
  
     this.showThirdDiv = false;
     console.log(this.ticketDate.length);
     console.log("iiiiiiiiiiiiiiiiii");
     console.log(ticketDate);
     console.log(time1);
     console.log(time2);
     
     
   } catch (e) {
     console.log("here is the error");
     console.log(e);
   }
 }
  phoneNumberIsService(phoneNumber: string) {
    if (phoneNumber)
      return Number.parseInt(phoneNumber.substr(4, phoneNumber.length)).toString().length >= 8;
    return false;
  }


  showTransDetails(index: number) {
    ConsulterTransactionsService.setTransaction(this.userLastTransactions[index], this.userLastDisplayTransactions[index]);
  }


  async showPaymntDetails(index: number) {
    console.log("pay")
    this.clickedPaiment=this.userLastPaiment[index];
    let result = await ConsulterUsersService.GetShortlinkbyIdTrans(this.http, this.clickedPaiment.idT.slice(0, -1) + "3");
console.log("reeeeeeees "+result.shortLink)
this.shortLink=result.shortLink
    if (this.clickedPaiment.status==0) {
      this.status="OK";
      this.etat="En attente, source inconnue";
    }else if(this.clickedPaiment.status == 1){
      this.status="OK"
      this.etat="Sauvegardé"
    }
    else if(this.clickedPaiment.status==2) {
      this.status="Annulé"
      this.etat="Non récupéré";
    }
  }


  showTicketDetails(index: number) {
    this.clickedticket=this.ticketDate[index];
    console.log("clicked ticket "+this.clickedticket.idTrans)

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
    
    
  }
  showTransDetails1(index: number) {
    try {
      ConsulterTransactionsService.setTransaction(this.userLastTransactionsDate[index], this.userLastDisplayTransactionsDate[index]);
    } catch (error) {
      console.log("here is the transactions details display error")
      console.log(error)
    }
    
  }

  showClaimDetails(index: number) {
    ClaimService.setClaim(this.userLastClaims[index]);
  }

  async initializeDemandes() {
    this.initDems = true
    if (this.clickedUserIndex != -1) {
      this.userLastDemandes = [];
      let result = (await ConsulterUsersService.getDemandesByUserId(this.http, this.clickedUser.id))
      this.userLastDemandes = result.demandes
      console.log("les demandes ********************");
      console.log(this.userLastDemandes);
      if(this.userLastDemandes.length !=0){
        this.existeDemande=true
      }else{this.existeDemande=false}
    }
    this.initDems = false
  }


  showDemandeDetails(index: number) {
    if (this.userLastDemandes[index].typeDemande == 1 || this.userLastDemandes[index].typeDemande == 2 || this.userLastDemandes[index].typeDemande == 0) {
      // DemandeDetails.show()
      ConsulterDemandesServices.setDemande(this.userLastDemandes[index], index,true)
    }
  }

  showDemandeDetails1(index: number) {
    console.log("detail demande clickeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeed");
    if (this.userLastDemandesDate[index].typeDemande == 1 || this.userLastDemandesDate[index].typeDemande == 2 || this.userLastDemandesDate[index].typeDemande == 0) {
      // DemandeDetails.show()
      ConsulterDemandesServices.setDemande(this.userLastDemandesDate[index], index,true)
    }
  }

  showNotifDetails(notifIndex) {
    ConsulterNotificationService.setNotification(this.userLastNotifications[notifIndex])
  }

  showNotifDetails1(notifIndex) {
    ConsulterNotificationService.setNotification(this.userLastNotificationsDate[notifIndex])
  } 

  async initializeNotifications() {
    this.userLastNotifications = []
    if (this.clickedUserIndex != -1) {
      this.initNotif = true;
      let result = await ConsulterUsersService.getNotificationsByUserId(this.http, this.clickedUser.id);
      if (result.status) {
        this.userLastNotifications = result.notifications ? Object.values(result.notifications) : []
      }
    }
    this.initNotif = false;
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

  justifying(propertie: string, justificationModal, justification, justifyingImage) {
    if ((<string>justifyingImage.src).indexOf("showInfo.png") !== -1) {
      justification.value = "";
      justificationModal.show()
      this.propertie = propertie;
      this.justifyingImage = justifyingImage;
    }

  }
  async justify(justificationModal, justify) {
    if (justify.value !== "") {
      justificationModal.hide();
      let justification: Justification = new Justification();
      justification.ipAdresse = await Service.getIPAddress(this.http);
      justification.description = justify.value;
      justification.interface = "Les Utilisateurs"
      justification.fromCollection = "users"
      justification.description = "Voir une donnée cachée"
      justification.justification = justify.value;
      justification.type = "Justification";
      justification.object.id = this.users[this.clickedUserIndex].id;
      justification.object.attribute = this.propertie;
      this.justifyingImage.src = "assets/images/loading.gif";
      Service.sendJustification(this.http, justification).then(async result => {
        if (result.status) {
          // this.clickedUser[this.propertie] = this.users[this.clickedUserIndex][this.propertie]
          // this.justifyingImage.remove();
          let res = await Service.getHiddenData(this.http, {
            database: "users", 
            ref: "users",
            children: [this.clickedUser.id],
            value: this.propertie
          })
          if (res.status) {
            this.users[this.clickedUserIndex][this.propertie] = res.data
            this.justifyingImage.remove();
          } else {
            this.justifyingImage.src = "assets/images/showInfo.png";
          }

        }
      }).catch(() => {
        this.justifyingImage.src = "assets/images/showInfo.png";
      })

    }
  }

 

  async endSearch() {
    this.isSearching = false;
    this.exituser=false;
    this.nexituser=false;
    this.clickedUserIndex=-1;
    this.usersColor.fill('light');
    //@ts-ignore
    (<HTMLElement>document.getElementById("m-search")).value = "";
    (<HTMLElement>document.getElementById("no-search")).setAttribute("hidden", "true");
    //(<HTMLElement>document.getElementById("listeUser")).setAttribute("hidden", "true"); // Moetez : Pour que la liste des user soit aussi vide lorsque il y'a aucune user dans la barre de recherche

    //await this.initializeUsers();

  }
  MoreNotif(){
    alert("hello")
    console.log("arrow is cliiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiicked")
  }


  smsClicked(smsIndex) {
   
      this.clickedSms = this.smsDate[smsIndex]
      let message= this.clickedSms.msg;
      let datasms=message.split("lien: ");
      this.smslink=datasms[1];
      this.smsdata=datasms[0];
     

      
    }
  

  async searchDateSMS() {
    try {
      this.initSMS=true;
      this.smsDate = [];
      let time1 = Date.parse(this.start.toString());
      let time2 = Date.parse(this.end.toString());
      let resultsmsdate = await ConsulterSMSService.getSMSByDate(this.http, time1, time2, this.clickedUser.phoneNumber.substring(4));
      let smsDate = resultsmsdate.sms;
      this.smsDate = smsDate ? Object.values(smsDate) : [];

      for (let i = 0; i < this.smsDate.length; i++) {        
        let time00 = this.smsDate[i].id
        let time11 = Number(time00.substring(0, time00.length - 11));
        const date = new Date(time11);
        this.smsDate[i].date = date.toLocaleString();
        
      }
      this.showThirdDiv = false;
      console.log(this.smsDate.length);
      console.log("iiiiiiiiiiii");
      console.log(smsDate);
      console.log(time1);
      console.log(time2);
      this.initSMS=false;

      
    } catch (e) {
      console.log("here is the error");
      console.log(e);
    }
  }
 


}
