import { Component, OnInit } from '@angular/core';

import { AngularFireDatabase } from '@angular/fire/database';
import { Title } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { MapAgreeService } from './MapAgreeService';
import { Agree } from 'src/Models/Agree';
import { Location } from 'src/Models/Location';

import { MapServices } from '../map/MapServices';
import { Constants, RolesId } from 'src/Constants/Constants';


@Component({
  selector: 'app-map-agree',
  templateUrl: './mapAgree.component.html',
  styleUrls: ['./mapAgree.component.scss']
})

export class MapAgreeComponent implements OnInit {

  window = window
  agrees: Agree[] = [];
  locations: Location[]=[];
  displayAgrees: Agree[] = [];
  displayLocations: Location[]=[];
  clickedIndex: number = -1;
  nexitlocation = false;
  exitlocation = true;
  icon1Url = "assets/images/markers/blue.png";
  icon0Url = "assets/images/markers/depart.png";
  iconNUrl = "assets/images/markers/point.png";
  adminGotTheRole = false;

  isSearching = false;

  initLocation = false;
  constructor(
    private http?: HttpClient,
    private titleService?: Title,
  ) {
    if (Constants.admin.rolesGroupe.indexOf(RolesId.consulter_agree) !== -1) {
      this.adminGotTheRole = true;
    }
  }
  
  async ngOnInit() {
    this.titleService.setTitle("Consulter les Machines");
    //  this.initializeAgrees()
    
    MapAgreeService.get().subscribe(item => {
      if (item.agreeClicked) {
        this.agreeClick(item.index, item.marker);
      } else if (item.fermerAgreeDetails) {
        this.fermerAgreeDetails();
        this.resize()
      }
    })
  }


  agreeClick(index, marker) {
    //let clickedAgree = this.displayAgrees[index];
    console.log("aaaaaaaaaaaaaaaaa index "+index);
    
    let clickedLocation = this.locations[index]; // mettre ce ligne au lieu de ligne 54 pour que agreeClick fonctionne (moetez)
    setTimeout(() => { MapAgreeService.setAgree(this.locations[index]); }, 200);
    // console.log("hhhhhhhhhhhhhhh "+ clickedLocation.lat);
    console.log("aaaaaaaaaaaaaaaaaa "+this.timestampToDate(clickedLocation.time));

    this.clickedIndex = index;
    MapServices.setNewView(
      [
        clickedLocation.lat,
        clickedLocation.lon,
      ],
      18,
      marker
    )
    this.resize();
  }

  fermerAgreeDetails() {
    this.clickedIndex = -1;
  }
  
  async initializeAgrees() {
    this.initLocation = true;
    this.locations = []
    await MapAgreeService.getLocation(this.http).then((result) => {
      //console.log("aaaaaaaaaaaaaa "+result.locations);

      let locations: Location[] = result.locations;
      let displayLocations: Location[] = result.displayLocations;
      this.locations = (locations ? Object.values(locations) : []);
      //console.log("aaaaaaaaaaaaaa "+this.locations[0]);

      displayLocations = (displayLocations ? Object.values(displayLocations) : [])
      for (let i = 0; i < this.locations.length; i++) {
        //this.displayAgrees[i] = this.createNewBlankAgree(displayAgrees[i]);// mettre se ligne en commentaire pour que la les marckeur s'affiche 
        //console.log("aaaaaaaaaaaaaa "+this.locations[i].lat);

        MapServices.addMarker(
          [            
            this.locations[i].lat,
            this.locations[i].lon,
          ],
          [            
            0
          ],
          this.locations[i].id,
          false,
          i,
          0,
          this.iconNUrl
        )
      }
    });
    this.initLocation = false;
  }

  // createNewBlankAgree(agree: Agree) {
  //   agree.phoneNumber = "***************";
  //   return agree;
  // }
  ngAfterViewInit() {
    this.resize()
  }

  resize() {
    setTimeout(() => { MapServices.resize() }, 400);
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
  myFunction() {
    document.getElementById("myDropdown").classList.toggle("show");
  }
  filterFunctionAdministration() {
    var input,output, filter, ul, li, a, i,administrations,j;
    input = document.getElementById("newsearch");
    filter = input.value.toUpperCase();
    let div = document.getElementById("myDropdown");
    i = div.getElementsByTagName("dt");
    for (j = 0; j < i.length; j++) {
      let txtValue = i[j].textContent || i[j].innerText;
      
      if (txtValue.toUpperCase().indexOf(filter) > -1) {
        i[j].style.display = "";
      } else {
        i[j].style.display = "none";
      }
    }
  }
  


  async search(search) {
    if (search !== "") {
      this.initLocation = true;
      this.isSearching = true;
      this.exitlocation = false;

      MapServices.removeAllMarkers();
      MapAgreeService.closeAgreeDetails();
      if (search.length==8) {
      
        search="222"+search;
      } else {
        
       search=search

      }
      
      let startAt = 1654159051047; 
      let endAt = 1654162135858;
      let res = await MapAgreeService.getLocationById(this.http, search, startAt, endAt);
      if (res.locations) {
        this.exitlocation = true;
        this.nexitlocation = false;
        let locations: Location[] = Object.values(res.locations);
        let displayLocations: Location[] = Object.values(res.displayLocations)
        this.locations = locations;
        this.displayLocations = displayLocations;
        for (let i = 0; i < this.locations.length-1; i++) {
         let phone="+"+ parseInt((this.locations[i].id.substring(8)), 36);
          let datep=this.timestampToDate(this.locations[i].time)        
          let id = "Id: "+ phone +"<br/>Date: "+datep
         let cordinatelat=0
         let cordinatelon=0
         let hour=0
         if (i!=0) {
          let t = Number.parseInt(this.locations[i].time)-Number.parseInt(this.locations[i-1].time);
          hour = t/3600000

            cordinatelat=this.locations[i-1].lat
            cordinatelon=this.locations[i-1].lon
          }else{
            let t = Number.parseInt(this.locations[i].time)-Number.parseInt(this.locations[i].time);
            hour = t/3600000

            cordinatelat=this.locations[i].lat
            cordinatelon=this.locations[i].lon
          }
          
        
        
          MapServices.addMarker(
            [
              this.locations[i].lat,
              this.locations[i].lon,
            ],
            [
              cordinatelat,
              cordinatelon,
            ],
            id, 
            true,
            i,
            hour,
            this.iconNUrl
          )
          
         
        }
        //l'ajout du dernier
        let phoneN="+"+ parseInt((this.locations[this.locations.length-1].id.substring(8)), 36);
        let datepN=this.timestampToDate(this.locations[this.locations.length-1].time)

        let t = Number.parseInt(this.locations[this.locations.length-1].time)-Number.parseInt(this.locations[this.locations.length-2].time);
        let hour = t/3600000
        
        let idN = "ID: "+ phoneN +"<br/>Date: "+datepN
        
        
        MapServices.addMarker(
          [
            this.locations[this.locations.length-1].lat,
            this.locations[this.locations.length-1].lon,
          ],
          [
            this.locations[this.locations.length-2].lat,
            this.locations[this.locations.length-2].lon,
          ],
          idN, 
          true,
          this.locations.length-1,
          hour,
          this.icon1Url
        )
        //fin..
        
        
      } else {

        this.nexitlocation = true;
        
      }
      this.initLocation = false;
    }
  }

  async endSearch() {
    this.isSearching = false;
    this.nexitlocation = false;
    this.exitlocation = true;

    //@ts-ignore
    (<HTMLElement>document.getElementById("m-search")).value = "";
    MapServices.removeAllMarkers();
    MapAgreeService.closeAgreeDetails();
  }

}
