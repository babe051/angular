import { Component, OnInit } from '@angular/core';
import { Demande } from 'src/Models/demande';
import { ConsulterDemandesServices } from '../Consulter-Demandes.Service';
import { Justification } from 'src/Models/Justification';
import { MapServices } from '../../map/MapServices';
import { Service } from 'src/Services/Service';
import { HttpClient } from '@angular/common/http';
import { DemandeTraited, Constants, RolesId } from 'src/Constants/Constants';
import { Agree } from 'src/Models/Agree';
import { MapAgreeService } from '../../map-agree/MapAgreeService';

@Component({
  selector: 'app-details-demande',
  templateUrl: './details-demande.component.html',
  styleUrls: ['./details-demande.component.scss']
})
export class DetailsDemandeComponent implements OnInit {
  url = "https://firebasestorage.googleapis.com/v0/b/webadmin-20dc7.appspot.com/o/Agrees%2Fimages%2Fd16fbd07-c0af-4931-90d7-52b7a5786d34.jpg?alt=media&token=05819b98-19a5-49c9-a80c-7fdc9c2e8ba3"
  urlCin = "https://firebasestorage.googleapis.com/v0/b/selampayproto.appspot.com/o/Admins%2Fcin.png?alt=media&token=eaa2dde2-6a43-4c81-bb1c-bfcb180385d2"
  window = window;
  demandeTypeSelected: boolean[] = [false, false, false];
  clickedDemande: Demande = new Demande();
  isDisabled= false;
  icon1Url= "assets/images/markers/blue.png";

  propertie
  clickedIndex = -1;
  cantraite=false
  walletType: string[] = ["Without App", "Classique", "Pending Argent", "Argent", "Pending Or", "Or", "Pending Platinuim", "Platinuim"];
  justifyingImage;

  adminCanTraitDemande = false;
  constructor(private http?: HttpClient) {
    if (Constants.admin.rolesGroupe.indexOf(RolesId.Dem_Traitement) !== -1) {
      this.adminCanTraitDemande = true;
      //this.disableButton()
      this.isDisabled=true
    }
   // this.isDisabled=false
  }

  ngOnInit() {

    ConsulterDemandesServices.getData().subscribe(item => {
      if (item.demande) {
        this.clickedDemande = item.demande;
        this.demandeTypeSelected.fill(false)
        this.demandeTypeSelected[this.clickedDemande.typeDemande] = true;
        this.clickedIndex = item.index;
        this.cantraite=item.cantraite
        if(this.cantraite){
          //this.disableButton()
          //this.hello()
          
        }
      }

    })
  //this.disableButton()
  }
  hello(){alert(this.cantraite)}
 
disableButton(){
 
const x=(document.getElementById("confirm") as HTMLButtonElement)
const x1=(document.getElementById("reject") as HTMLButtonElement)

x.style.visibility='hidden'
//x.disabled=true
//x1.disabled=true
}
  async consultAgree(MapsAndPhoto) {
    MapsAndPhoto.show();
    
    let justification: Justification = new Justification();
    justification.ipAdresse = await Service.getIPAddress(this.http);
    justification.description = "Cliquer sur le boutton pour voir la position et la photo de l'agréé";
    justification.interface = "Détails de la Demande"
    justification.type = "Trace";
    justification.object.id = this.clickedDemande.id;
    justification.object.idUser = this.clickedDemande.idUser;
    MapServices.addMarker(
      [
        this.clickedDemande.parametreDemande.ag_latitude,
        this.clickedDemande.parametreDemande.ag_longitude
      ],
      [
        0
      ],
      this.clickedDemande.id,
      true,
      -1,
      0,
      this.icon1Url
    );
    let clickedAgree: Agree = new Agree()
    let clickedDisplayAgree: Agree = new Agree()
    clickedAgree.id = this.clickedDemande.parametreDemande.id
    clickedAgree.activity = this.clickedDemande.parametreDemande.activity
    clickedAgree.phoneNumber = this.clickedDemande.parametreDemande.phoneNumber;
    clickedAgree.updated = this.clickedDemande.parametreDemande.updated;
    clickedDisplayAgree.phoneNumber = "***************"
    setTimeout(() => { MapAgreeService.setAgree(clickedAgree) }, 200);
    setTimeout(() => { MapServices.resize() }, 200);
    Service.sendJustification(this.http, justification);

  }
  removeAllMarkers() {
    MapServices.removeAllMarkers()
  }
  focusOnMarker() {
    MapServices.focusMarker()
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
      this.justifyingImage.src = "assets/images/loading.gif";
      let justification: Justification = new Justification();
      justification.ipAdresse = await Service.getIPAddress(this.http);
      justification.type = "Justification";
      justification.description = justify.value;
      justification.interface = "Détails de la Demande"
      justification.fromCollection = "demandes";
      justification.description = "Voir une donnée cachée"
      justification.justification = justify.value;
      justification.object.id = this.clickedDemande.id;
      justification.object.idUser = this.clickedDemande.idUser;
      justification.object.attribute = this.propertie;
      Service.sendJustification(this.http, justification).then(async result => {
        if (result.status) {
          let children = [];
          if (this.propertie !== "traitedBy") {
            children = [this.clickedDemande.idUser, this.clickedDemande.id, "parametreDemande"]
          } else {
            children = [this.clickedDemande.idUser, this.clickedDemande.id]
          }
          let res = await Service.getHiddenData(this.http, {
            database: "demandes",
            ref: "demandes",
            children: children,
            value: this.propertie
          })
          if (res.status) {
            if (this.propertie !== "traitedBy") {
              this.clickedDemande.parametreDemande[this.propertie] = res.data
            } else {
              this.clickedDemande[this.propertie] = res.data
            }
            this.justifyingImage.remove();
          } else {
            this.justifyingImage.src = "assets/images/showInfo.png";
          }
        } else {
          this.justifyingImage.src = "assets/images/showInfo.png";
        }
      }).catch(() => {
        this.justifyingImage.src = "assets/images/showInfo.png";
      })

    }
  }


  async confirmeDemande() {
    ConsulterDemandesServices.processDemande(this.clickedIndex);
    this.clickedIndex = -1;
    let updatedTime = new Date().getTime();
    let idUser = this.clickedDemande.idUser;
    let idDemande = this.clickedDemande.id;
    let dataUser = {}
    let dataDemande = {}
    if (this.demandeTypeSelected[0]) {

      dataUser = {
        approved: 2,
        updated: updatedTime
      }
    } else if (this.demandeTypeSelected[1]) {

      dataUser = {
        approved: 1,
        updated: updatedTime
      }
    } else if (this.demandeTypeSelected[2]) {

      dataUser = {
        wallet: {
          type: this.clickedDemande.parametreDemande.type + 1
        },
        updated: updatedTime
      }
    }

    dataDemande = {
      status: DemandeTraited.DEMANDE_ACCEPTED,
      traitedBy: Constants.admin.id,
      updated: updatedTime,
      traitedTime: updatedTime,
    }

    this.demandeTypeSelected.fill(false);
    await ConsulterDemandesServices.confirmeDemande(this.http, idUser, dataUser, idDemande, dataDemande)
    let justification: Justification = new Justification();
    justification.ipAdresse = await Service.getIPAddress(this.http);
    justification.type = "Trace";
    justification.description = "Accépter une demande";
    justification.interface = "Détails de la Demande"
    justification.object.id = this.clickedDemande.id;
    justification.object.idUser = this.clickedDemande.idUser;
    this.clickedDemande = new Demande();
    await Service.sendJustification(this.http, justification);
    alert("Demande acceptée");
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

  async rejectDemande(raison) {
    let updatedTime = new Date().getTime();
    let idUser = this.clickedDemande.idUser;
    let idDemande = this.clickedDemande.id;
    let dataDemande = {
      status: DemandeTraited.DEMANDE_REJECTED,
      traitedBy: Constants.admin.id,
      updated: updatedTime,
      raison: raison,
      traitedTime: updatedTime,
    }
    this.demandeTypeSelected.fill(false);
    await ConsulterDemandesServices.rejectDemande(this.http, idUser, idDemande, dataDemande);
    let justification: Justification = new Justification();
    justification.ipAdresse = await Service.getIPAddress(this.http);
    justification.type = "Trace";
    justification.description = "Rejeter une demande";
    justification.justification = raison;
    justification.interface = "Détails de la Demande"
    justification.object.id = this.clickedDemande.id;
    justification.object.idUser = this.clickedDemande.idUser;
    this.clickedDemande = new Demande();
    await Service.sendJustification(this.http, justification);
  }

  async justifyRefusing(justificationRefuseModal, refuseJustification) {
    if (refuseJustification.value !== "") {
      ConsulterDemandesServices.processDemande(this.clickedIndex);
      justificationRefuseModal.hide();
      this.clickedIndex = -1;
      await this.rejectDemande(refuseJustification.value);
      alert("Demande refusée");
    }
  }

  async consultPhoto() {
    let justification: Justification = new Justification();
    justification.ipAdresse = await Service.getIPAddress(this.http);
    justification.description = "Cliquer sur le boutton pour voir la photo de vérification";
    justification.interface = "Détails de la Demande"
    justification.type = "Trace";
    justification.object.id = this.clickedDemande.id;
    justification.object.idUser = this.clickedDemande.idUser;
    Service.sendJustification(this.http, justification);
  }

}
