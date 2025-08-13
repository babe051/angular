import { Component, OnInit } from '@angular/core';
import { Agree } from 'src/Models/Agree';
import { Location } from 'src/Models/Location';
import { MapAgreeService } from '../MapAgreeService';
import { Justification } from 'src/Models/Justification';
import { Service } from 'src/Services/Service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-agree-details',
  templateUrl: './agree-details.component.html',
  styleUrls: ['./agree-details.component.scss']
})
export class AgreeDetailsComponent implements OnInit {
  url = "https://firebasestorage.googleapis.com/v0/b/webadmin-20dc7.appspot.com/o/Agrees%2Fimages%2Fd16fbd07-c0af-4931-90d7-52b7a5786d34.jpg?alt=media&token=05819b98-19a5-49c9-a80c-7fdc9c2e8ba3"
  window = window;
  icon1Url = "assets/images/markers/blue.png";
  icon0Url = "assets/images/markers/depart.png";
  iconNUrl = "assets/images/markers/point.png";
  clickedDisplayAgree: Agree = new Agree();
  clickedLocation: Location = new Location();
  phonenumber:number;
  propertie;
  justifyingImage;
  detailsCanBeClosed = false;
  constructor(
    private http: HttpClient,
  ) { }

  ngOnInit() {
    //console.log("Numéro Téléphone d'un agree   : "+  MapAgreeService.get().subscribe(item => {}));
    MapAgreeService.get().subscribe(item => {
      //console.log("hhhhhhhhhhhhhhhhhhhh ooooooo : "+  item.clickedLocation);
      if (item.clickedLocation) {

        //this.clickedDisplayAgree = item.clickedDisplayAgree;
        this.clickedLocation = item.clickedLocation;
        this.phonenumber=parseInt((this.clickedLocation.id.substring(8)), 36);

        //console.log("Numéro Téléphone d'un agree   : "+  this.clickedDisplayAgree.id);
        //console.log("Numéro Téléphone d'un agree   : "+  this.clickedLocation.id);
        // console.log("Numéro Téléphone d'un agree   : "+  this.clickedDisplayAgree.phoneNumber);
      }
      if (item.inMapAgreeComponent) {
        this.detailsCanBeClosed = item.inMapAgreeComponent;
      }


    })
    // this.phonenumber=parseInt((this.clickedLocation.id.substring(8)), 36);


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
      justification.interface = "Les Agréés"
      justification.fromCollection = "agrees"
      justification.description = "Voir une donnée cachée"
      justification.justification = justify.value;
      justification.object.attribute = this.propertie;
      justification.object.id = this.clickedDisplayAgree.id;
      justification.type = "Justification";
      this.justifyingImage.src = "assets/images/loading.gif";
      Service.sendJustification(this.http, justification).then(result => {
        if (result.status) {
          this.clickedDisplayAgree[this.propertie] = this.clickedLocation[this.propertie]
          this.justifyingImage.remove();
        }

      }).catch(() => {
        this.justifyingImage.src = "assets/images/showInfo.png";
      })

    }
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

  fermerAgreeDetails() {
    MapAgreeService.closeAgreeDetails();
  }

}
