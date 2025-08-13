import { Component, OnInit, OnDestroy } from '@angular/core';
import { ChartDB } from '../../../fack-db/chart-data';
import { ApexChartService } from '../../../theme/shared/components/chart/apex-chart/apex-chart.service';
import { Constants, Dashboard, RolesId, URLS } from 'src/Constants/Constants';
import { Router } from '@angular/router';
import { IndexService } from '../index/IndexServices';
import { Location } from 'src/Models/Location';
import { MapServices } from '../map/MapServices';
import { MachineMapServices } from '../machineMap/machineMapServices';


import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BreadcrumbComponent } from 'src/app/theme/shared/components/breadcrumb/breadcrumb.component';
import { MapAgreeService } from '../map-agree/MapAgreeService';
import * as $ from 'jquery';
import { ContributionsModel } from 'src/Models/ContributionsModel';
import * as ApexCharts from 'apexcharts';
 
@Component({
  selector: 'app-dash-analytics',
  templateUrl: './dash-analytics.component.html',
  styleUrls: ['./dash-analytics.component.scss']
})
export class DashAnalyticsComponent implements OnInit, OnDestroy {
  chartDB: any = ChartDB;
  dailyVisitorAxis: any;



// imauritanie
 mycontributions: ContributionsModel[] = [];
 derniercontributions: ContributionsModel[] = [];
  contribution: ContributionsModel[] = [];
  contributionresolu : number = 0;
  contributionencours : number = 0;
  contributionenattente : number = 0;
  result: any;
  nbclaim:string="0";

  nbadmin:string="0";
  month1 : number = 0;
  month2 : number = 0;
  month3 : number = 0;
  month4 : number = 0;
  month5 : number = 0;
  month6 : number = 0;
  month7 : number = 0;
  month8 : number = 0;
  month9 : number = 0;
  month10 : number = 0;
  month11 : number = 0;
  month12 : number = 0;


  usersProgressBar: {
    type: string;
    value: number;
    description: string;
  }[]

  ticketProgressBar: {
    type: string;
    value: number;
    description: string;
  }[]

  totalUsers = 0;
  totalTicket = 0;
  topBarValues: {
    active_users: number,
    mn_trans_valide: number,
    mn_trans_bankily: number,
    mn_trans_selampay: number,
    mn_trans_masrivy: number,
    mn_trans_sedad: number,
    mn_trans_click:number,
    mn_trans_bimbank:number,
    mn_trans_amanty:number,


    mn_trans_bankily_daily: number,
    mn_trans_selampay_daily: number,
    mn_trans_masrivy_daily: number,
    mn_trans_sedad_daily: number,
    nb_validation_valide: number,
    nb_validation_invalide: number,
    nb_trans_daily: number,
    mn_trans_daily: number,
    

    bankily_last: number,
    jibaya_last_date: number,
    masrivy_last: number,

    bankily_last_quitance: number,
    jibaya_last_quitance: number,
    masrivy_last_quitance: number,

    nb_trans_valide: number,
    mn_trans_per_nb_trans: number,
    nb_trans_dem_agree: number,
    nb_trans_agree: number,
  }
  totalActions = 0;
  actionsCardValues: {
    nb_claims: number;
    nb_demandes: number;
    nb_transactions: number;
  }
  totalPayCompany = 0;

  totalAbonnement = 0;
  abonnementCardValues: {
    unique: number;
    quinze_jour: number;
    un_mois: number;
    deux_mois: number;
    trois_mois: number;
    quatre_mois: number;
    cinq_mois: number;
    six_mois: number;
    sept_mois: number;
    huit_mois: number;
    neuf_mois: number;
    un_an: number;
  }

  refreshTime;
  isUpdating = false;



  resultmapdetail=false;
  maxscreen=false;
  locations: Location[]=[];
  machines: Location[]=[];
  machineIndex: number = -1;
  displaymachines: Location[]=[];
  static dash : DashAnalyticsComponent
  time1
  time
  uniTicPourcentage;
  constructor(public apexEvent: ApexChartService, private route: Router, private http: HttpClient) {
    
  }

  ngOnInit() {
    this.initDashbord()
   
    // this.time = setInterval(() => {
    //   this.refresh(this);
    //   BreadcrumbComponent.bread.startTime()
    // }, 60000)

  }
  

  async getMyRec() {
    this.result=[];

   
    let administration=Constants.admin.administration;
    console.log("admiiin"+administration[0].toString());

   this.mycontributions=[];
    this.contributionresolu=0;
    this.contributionencours=0;
    this.contributionenattente=0;
    if (Constants.admin.rolesGroupe.indexOf(RolesId.moderateur)!=-1){

    
        let url=URLS.getAllRec;
        this.result= (await this.http.get(url).toPromise());
     
        this.mycontributions=this.result.contributions.reverse();
 
  
      for(let i=0;i<this.mycontributions.length;i++){
      
        // var markericon='';
        // var satisfication=isNaN(Number(this.mycontributions[i].satisfaction))?0:Number(this.mycontributions[i].satisfaction);
        // // if(satisfication<2){
          
        // //   markericon='assets/img/marker-not.png'
        // // }else if(satisfication>2 && satisfication<4){
        // //   markericon='assets/img/marker-good.png'
        // // }else{
        // //   markericon='assets/img/marker-ok.png'
        // // }
  
         
       
       
  
  
  
        switch(this.mycontributions[i].status) { 
          case 0: { 
            ++this.contributionenattente;
             break; 
          } 
          case 1: { 
            ++this.contributionencours;
             break; 
          } 
          case 2: { 
            ++this.contributionresolu;
            break; 
         } 
          default: { 
             //statements; 
             break; 
          } 
       } 
      }

    }else{
    for(let i=0; i<administration.length ;i++){
      let url=URLS.GET_ADMINREC+administration[i];
      this.result= (await this.http.get(url).toPromise());
   
      this.mycontributions=this.result.contributions.reverse().concat(this.mycontributions);
    }

    for(let i=0;i<this.mycontributions.length;i++){
    
      // var markericon='';
      // var satisfication=isNaN(Number(this.mycontributions[i].satisfaction))?0:Number(this.mycontributions[i].satisfaction);
      // // if(satisfication<2){
        
      // //   markericon='assets/img/marker-not.png'
      // // }else if(satisfication>2 && satisfication<4){
      // //   markericon='assets/img/marker-good.png'
      // // }else{
      // //   markericon='assets/img/marker-ok.png'
      // // }

       
     
     



      switch(this.mycontributions[i].status) { 
        case 0: { 
          ++this.contributionenattente;
           break; 
        } 
        case 1: { 
          ++this.contributionencours;
           break; 
        } 
        case 2: { 
          ++this.contributionresolu;
          break; 
       } 
        default: { 
           //statements; 
           break; 
        } 
     } 
    }
      
    }
 


  
    this.derniercontributions=this.mycontributions.slice(0, 5)
    console.log("dataaaa"+this.mycontributions[1].Adminnom);
    this.nbclaim=this.mycontributions.length.toString();
    this.nbadmin=administration.length.toString();
    // this.myclaim=this.mycontributions;



    this.initChartData();


   

 

  }




  refresh(thisComponent) {
    thisComponent.update();
  }
  // maximizeChart(){
  //   ChartDB.dailyTransactions.chart.height=350;
  //   this.initDailyTransactions;
  //   DashAnalyticsComponent.dash=this

  //   this.apexEvent.eventChangeSeriesData();


  // }

 

  initDashbord() {
    this.getMyRec()


    DashAnalyticsComponent.dash=this
  }

  async update() {
    // this.isUpdating = true;
    // let result = await IndexService.getDashboard(this.http);
    // Constants.dashbord = result.status ? result.dash : null;

    // this.initDashbord()
    // setTimeout(() => {
    //   this.apexEvent.eventChangeSeriesData();
    // }, 200);
    // this.isUpdating = false;
  }
// maximizer(){
//   document.getElementById("body").hidden = true
//   var map = document.getElementById("map");
//   map.parentNode.removeChild(map)
//   this.maxscreen = true
//   document.location.reload()
//   document.getElementById("mapmax").hidden = false

//   // const el = document.createElement
//   // document.getElementById("mapmax").hidden = false


// }
  ngOnDestroy() {
    if (this.time) {
      clearInterval(this.time) 
    }

  }
  // basculer() {
  //   if (this.showMap=false) {
  //     this.showMap=true
  //     this.refresh(this);
  //   } else {
  //     this.showMap=false
  //     this.refresh(this);

  //   }
      
  // }
  
  timetodate(timestamp){

  
    var date = new Date(timestamp);
    return date.getDate() + "/" + date.getMonth() + 1 + "/" + date.getFullYear()
  }
  timestampToDate(timestamp) {
    let date = new Date(timestamp);
    return date.getDate() + "/" + (date.getMonth() + 1) + "/" + date.getFullYear() + " - " + date.getHours() + ":" + date.getMinutes() + ":" + date.getSeconds();
  }


  


  

 getdate(){
  (new Date()).getTime() / 1000
  var date = new Date();
  date.setHours(0);
  date.setMinutes(0);
  date.setSeconds(0);


  

}
timestampToMonth(timestamp: any) {
  let date = new Date(timestamp);
  let currentYear = new Date().getFullYear();

  if (date.getFullYear() === currentYear) {
    return date.getMonth() + 1;
  } else {
    return null; // or any other value that indicates the timestamp is not in the current year
  }
}

initChartData(){
  for(let i=0; i<this.mycontributions.length-1 ;i++){
    switch ( this.timestampToMonth(this.mycontributions[i].date)) {
      case 1:
        ++this.month1;

          break;
      case 2:
        ++this.month2;
  
          break;
      case 3:
        ++this.month3;
       
          break;
      case 4:
        ++this.month4;
          break;
      case 5:
        ++this.month5;
          break;
      case 6:
        ++this.month6;
         
          break;
      case 7:
        ++this.month7;

          break;
          case 8:
            ++this.month8;
    
            break;
            case 9:
              ++this.month9;
      
              break;
              case 10:
                ++this.month10;
              
                break;
                case 11:
                  ++this.month11;
              
                  break;
                  case 12:
                    ++this.month12;
                  
                    break;
      default:
          console.log("eroor!");
          break;
  }
  }

  var lineChart = new ApexCharts(document.querySelector("#AlineChart"), {
    series: [{
      name: "Contributions",
      data: [this.month1, this.month2, this.month3,this.month4, this.month5, this.month6, this.month7,
         this.month8, this.month9,this.month10,this.month11,this.month12]
    }],
    chart: {
      height: 350,
      type: 'line',
      zoom: {
        enabled: false
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'straight'
    },
    grid: {
      row: {
        colors: ['#f3f3f3', 'transparent'], // takes an array which will be repeated on columns
        opacity: 0.5
      },
    },
    xaxis: {
      categories: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jui', 'Jui', 'Aoû', 'Sep','Oct','Nov','Déc'],
    }
  }).render();


  var lineChart1 = new ApexCharts(document.querySelector("#doughnutChart"), {
 
    series: [this.contributionresolu, this.contributionencours, this.contributionenattente],
    chart: {
    type: "donut",
    height: 397,
 
    },
    labels: ["Contributions résolues", "Contributions en cours", "Contributions en attentes"],
    legend: {
      position: "bottom"
    }
  }).render();


}

initTopBar() {
  if (Constants.dashbord && Constants.dashbord[Dashboard.DASH_TOP_BAR_PATH]&& Constants.dashbord[Dashboard.DASH_TOP_BAR_DAILY]&& Constants.dashbord[Dashboard.LAST_DATA]) {
    let topBarValues = Constants.dashbord[Dashboard.DASH_TOP_BAR_PATH];
    let topBardailyValues = Constants.dashbord[Dashboard.DASH_TOP_BAR_DAILY];
    let dailydata = Constants.dashbord[Dashboard.LAST_DATA];

    var today = new Date();
    today = new Date(today.setHours(0,0,0,0));
    

    const toTimestamp = (strDate) => {  
      const dt = new Date(strDate).getTime();  
      return dt;  
    }  
    
    
    this.topBarValues.active_users = topBarValues.active_users
    this.topBarValues.mn_trans_valide = topBarValues.mn_trans_valide
    this.topBarValues.nb_trans_valide = topBarValues.nb_trans_valide
    this.topBarValues.mn_trans_selampay = topBarValues.mn_trans_selampay
    this.topBarValues.mn_trans_bankily = topBarValues.mn_trans_bankily
    this.topBarValues.mn_trans_masrivy = topBarValues.mn_trans_masrivy
    this.topBarValues.mn_trans_click=topBarValues.mn_trans_click
    
    this.topBarValues.mn_trans_amanty=topBarValues.mn_trans_amanty

    this.topBarValues.mn_trans_bimbank=topBarValues.mn_trans_bimbank
    
    console.log("kkk"+topBarValues.mn_trans_click)
    if (topBarValues.mn_trans_sedad) {
      this.topBarValues.mn_trans_sedad = topBarValues.mn_trans_sedad

    }else{
      this.topBarValues.mn_trans_sedad = 0

    }
    this.totalPayCompany=topBarValues.mn_trans_sedad + topBarValues.mn_trans_masrivy +topBarValues.mn_trans_bankily+topBarValues.mn_trans_click+topBarValues.mn_trans_amanty+topBarValues.bimbank

    
    if((topBardailyValues[toTimestamp(today)] != null) || (topBardailyValues[toTimestamp(today)] != undefined)){
      this.topBarValues.mn_trans_selampay_daily = topBardailyValues[toTimestamp(today)].mn_trans_selampay
      this.topBarValues.mn_trans_bankily_daily = topBardailyValues[toTimestamp(today)].mn_trans_bankily
      this.topBarValues.mn_trans_masrivy_daily = topBardailyValues[toTimestamp(today)].mn_trans_masrivy
      if(topBardailyValues[toTimestamp(today)].mn_trans_sedad){
        this.topBarValues.mn_trans_sedad_daily = topBardailyValues[toTimestamp(today)].mn_trans_sedad

      }else{
        this.topBarValues.mn_trans_sedad_daily = 0

      }
      this.topBarValues.nb_trans_daily = topBardailyValues[toTimestamp(today)].nb_trans_valide
      if(topBardailyValues[toTimestamp(today)].nb_validation_valide){
        this.topBarValues.nb_validation_valide = topBardailyValues[toTimestamp(today)].nb_validation_valide

      }else{ 
        this.topBarValues.nb_validation_valide = 0

      }
      if(topBardailyValues[toTimestamp(today)].nb_validation_invalide){
        this.topBarValues.nb_validation_invalide = topBardailyValues[toTimestamp(today)].nb_validation_invalide

      }else{
        this.topBarValues.nb_validation_invalide = 0

      }
      this.topBarValues.mn_trans_daily = topBardailyValues[toTimestamp(today)].mn_trans_valide
    } else{
      this.topBarValues.mn_trans_selampay_daily = 0
      this.topBarValues.mn_trans_bankily_daily = 0
      this.topBarValues.mn_trans_masrivy_daily = 0
      this.topBarValues.mn_trans_sedad_daily = 0
      this.topBarValues.nb_validation_valide = 0
      this.topBarValues.nb_validation_invalide = 0
      this.topBarValues.nb_trans_daily = 0
      this.topBarValues.mn_trans_daily = 0
    }

    
    

   
  }
}


 

  initDailyTransactions() {
    if (Constants.dashbord && Constants.dashbord[Dashboard.DASH_DAILY_TRANSACTION_PATH]) {
      let TransPerDay: { value: number, value1: number }[] = Object.values(Constants.dashbord[Dashboard.DASH_DAILY_TRANSACTION_PATH])
      let times = Object.keys(Constants.dashbord[Dashboard.DASH_DAILY_TRANSACTION_PATH]);
      let data=[];
      let data1=[];
      for (let i = 0; i < TransPerDay.length; i++) {
        if((Number.parseInt(times[i]) >= (new Date().setMinutes(0,0,0)-604800000)) && (TransPerDay[i].value1 != undefined)){
          data[i] = [Number.parseInt(times[i]), TransPerDay[i].value];
          data1[i] = [Number.parseInt(times[i]), TransPerDay[i].value1];
          
        }else if((Number.parseInt(times[i]) >= (new Date().setMinutes(0,0,0)-604800000)) && TransPerDay[i].value1 == undefined){
          data[i] = [Number.parseInt(times[i]), TransPerDay[i].value];
          data1[i] = [Number.parseInt(times[i]), 0];
          
        }else {
          data[i] = [Number.parseInt(times[i]), null];
          data1[i] = [Number.parseInt(times[i]), null];
          
        }
        



      
        }
        data = data.filter(function (i) {
          return i[1] != null;
        });
        data1 = data1.filter(function (i) {
          return i[1] != null;
        });
        if(data[data.length-1][0]<new Date().setMinutes(0,0,0)){
          data.push([new Date().setMinutes(0,0,0), 0])


        }
        
        if(data[0][0]>(new Date().setMinutes(0,0,0)-604800000)){

          data.unshift([(new Date().setMinutes(0,0,0)-604800000), 0])


        }
        if(data1[data1.length-1][0]<new Date().setMinutes(0,0,0)){
          data1.push([new Date().setMinutes(0,0,0), 0])

        }

        if(data1[0][0]>(new Date().setMinutes(0,0,0)-604800000)){
          data1.unshift([(new Date().setMinutes(0,0,0)-604800000), 0])


        }
        ChartDB.dailyTransactions.series[0].data = data
         
          
        ChartDB.dailyTransactions.series[1].data = data1

        
        
      
    }
  }

  initUsersCard() {
    if (Constants.dashbord && Constants.dashbord[Dashboard.DASH_ALL_USERS_PATH]) {
      this.usersProgressBar = [
        {
          type: 'success',
          value: Constants.dashbord[Dashboard.DASH_ALL_USERS_PATH][Dashboard.DASH_ALL_USERS_NB_ADMINS] ? Constants.dashbord[Dashboard.DASH_ALL_USERS_PATH][Dashboard.DASH_ALL_USERS_NB_ADMINS] : 0,
          description: "Administrateurs"
        },
        {
          type: 'warning',
          value: Constants.dashbord[Dashboard.DASH_ALL_USERS_PATH][Dashboard.DASH_ALL_USERS_NB_USERS] ? Constants.dashbord[Dashboard.DASH_ALL_USERS_PATH][Dashboard.DASH_ALL_USERS_NB_USERS] : 0,
          description: "Utilisateurs de SalemPay"
        },
        {
          type: 'primary',
          value: Constants.dashbord[Dashboard.DASH_ALL_USERS_PATH][Dashboard.DASH_ALL_USERS_NB_CERTIFIED] ? Constants.dashbord[Dashboard.DASH_ALL_USERS_PATH][Dashboard.DASH_ALL_USERS_NB_CERTIFIED] : 0,
          description: "Agréés"
        },
      ];
      this.totalUsers = 0;
      for (let i = 0; i < this.usersProgressBar.length; i++) {
        this.totalUsers += this.usersProgressBar[i].value
      }
    }

  }
  
  
  initTicketCard() {
    if (Constants.dashbord && Constants.dashbord[Dashboard.DASH_ALL_TICK_PATH]) {
      this.ticketProgressBar = [
        {
          type: 'success',
          value: Constants.dashbord[Dashboard.DASH_ALL_TICK_PATH][Dashboard.DASH_ACH_TICK] ? Constants.dashbord[Dashboard.DASH_ALL_TICK_PATH][Dashboard.DASH_ACH_TICK] : 0,
          description: "Achetés "
        },
        {
          type: 'warning',
          value: Constants.dashbord[Dashboard.DASH_ALL_TICK_PATH][Dashboard.DASH_CONS_TICK] ? Constants.dashbord[Dashboard.DASH_ALL_TICK_PATH][Dashboard.DASH_CONS_TICK] : 0,
          description: "Validés"
        },
         
      ];
      this.totalTicket = 0;
      for (let i = 0; i < this.ticketProgressBar.length; i++) {
        this.totalTicket += this.ticketProgressBar[i].value
      }
    }

  }
  DASH_ALL_ABN_PATH
  

}
