import { Component, OnInit } from '@angular/core';

import { Sms } from 'src/Models/sms';

import { Service } from 'src/Services/Service';
import { ConsulterSMSService } from './ConsulterSMSService';
import { HttpClient } from '@angular/common/http';
import { Title } from '@angular/platform-browser';
import { Constants, RolesId } from 'src/Constants/Constants';



@Component({
  selector: 'app-consulter-sms',
  templateUrl: './consulter-sms.component.html',
  styleUrls: ['./consulter-sms.component.scss']
})


export class ConsulterSMSComponent implements OnInit {

  
  window = window;
  propertie: string = "";
  smsdata: string = "";
  
  smslink: string = "";
  smss: string = "";
  sms: Sms[] = [];
  smsDate: Sms[] = [];
  smsColor: string[] = [];
  exitsms=false;
  nexitsms=false;
  clickedSmsIndex = -1;
  clickedSms: Sms = new Sms();
  
  start: Date;
  end: Date;

  posts: any;
  initSms = false;
  public disablePage: number;
  public isDisabled: boolean;
  adminGotTheRole = false;
 
  justifyingImage;

  isSearching = false;

  constructor(
    private http?: HttpClient,
    private titleService?: Title,

  ) {
    if (Constants.admin.rolesGroupe.indexOf(RolesId.SMS_Consultation) !== -1) {
      this.adminGotTheRole = true;

    }
  }

 
  async ngOnInit() {
    this.titleService.setTitle("Consulter les SMS");
    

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

  showThirdDiv: boolean = true;
  
  async searchDateSMS(search) {
    try {
      this.smsDate = [];
      let time1 = Date.parse(this.start.toString());
      let time2 = Date.parse(this.end.toString());
      let resultsmsdate = await ConsulterSMSService.getSMSByDate(this.http, time1, time2, search);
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
      console.log(search);
      console.log(smsDate);
      console.log(time1);
      console.log(time2);
      
      
    } catch (e) {
      console.log("here is the error");
      console.log(e);
    }
  }

  hoverOnSms(smsIndex) {
    if (smsIndex !== this.clickedSmsIndex)
      this.smsColor[smsIndex] = "primary"
  }

  hoverOffSms(smsIndex) {
    if (smsIndex === this.clickedSmsIndex) {
      this.smsColor[smsIndex] = "primary"
    } else {
      this.smsColor[smsIndex] = "light"
    }
  }
  smsClicked(smsIndex) {
    if (this.clickedSmsIndex !== smsIndex) {
      this.clickedSms = this.sms[smsIndex]
      this.smsColor.fill('light');
      let message= this.clickedSms.msg;
      let datasms=message.split("lien: ");
      this.smslink=datasms[1];
      this.smsdata=datasms[0];
    
    
     //console.log("spliiit"+datasms[1]);
      this.clickedSmsIndex = smsIndex;
      this.smsColor[smsIndex] = "primary"

      
    }
  }
  smsClicked1(smsIndex) {
    if (this.clickedSmsIndex !== smsIndex) {
      this.clickedSms = this.smsDate[smsIndex]
      this.smsColor.fill('light');
      let message= this.clickedSms.msg;
      let datasms=message.split("lien: ");
      this.smslink=datasms[1];
      this.smsdata=datasms[0];
    
    
     //console.log("spliiit"+datasms[1]);
      this.clickedSmsIndex = smsIndex;
      this.smsColor[smsIndex] = "primary"

      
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
      this.smsColor.fill('light');
      this.clickedSmsIndex = -1;
      this.sms = [];
      this.isSearching = true;
      this.initSms = true;
      if (search.length<=8) {
      
        search="+222"+search;
      } else if(search.length==11){
        search="+"+search;

      }else {
        
       search=search

      }
      let res = await ConsulterSMSService.searchSMS(this.http, search);
      if (res.sms) {
        this.exitsms=true;
        this.nexitsms=false;
        
        let sms: Sms[] = Object.values(res.sms);
        this.sms = sms;
          for (let i = 0; i < sms.length; i++) {
            let time0 = this.sms[i].id
            let time1 = Number(time0.substring(0, time0.length - 11));
            const date = new Date(time1);
            this.sms[i].date = date.toLocaleString();
          }
          
        console.log("hiiiii");
        
        
       
        
        
      } else {
        
        this.exitsms=false;
        this.nexitsms=true;


      }
      this.initSms = false;
    }

  }
 
  async endSearch() {
    this.isSearching = false;
    this.exitsms=false;
    this.nexitsms=false;
    this.clickedSmsIndex =-1;
    this.smsColor.fill('light');
    //@ts-ignore
    (<HTMLElement>document.getElementById("m-search")).value = "";
  

  }


}
