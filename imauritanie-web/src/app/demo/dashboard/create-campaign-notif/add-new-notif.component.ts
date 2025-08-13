import { Component, OnInit } from '@angular/core';
import { RolesGroupe } from 'src/Models/RolesGroupe';
import { AngularFireAuth } from '@angular/fire/auth';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Administrateur } from 'src/Models/Administrateur';
import { Constants, RolesId } from 'src/Constants/Constants';
import { CreateNotifService } from './Add-New-Notif-Service';
import { HttpClient } from '@angular/common/http';
import { Role } from 'src/Models/Role';
import { RoleService } from '../roles/RoleService';
import { Service } from 'src/Services/Service';
import { Justification } from 'src/Models/Justification';
import { Administrations } from 'src/Models/Administrations';
import { Observable } from 'rxjs';
import { AngularFireStorage } from '@angular/fire/storage';

@Component({
  selector: 'app-create-notif',
  templateUrl: './add-new-notif.component.html',
  styleUrls: ['./add-new-notif.component.scss']
})
export class CreateNotifComponent implements OnInit {
  type = "";
  alertText = "";
  adminToAdd: Administrateur;
  adminRoles: string[] = []
  AddForm: FormGroup;
  isQrcode = true;
  NumberOrAll=false;
  
  isSubmitted = false;

  adminGotTheRole = false
  adminCanSeeRoles = false;
  administrations: Administrations[] = [];
  selectedFile: File | null;
  file: File | null;
  imageUrl: Observable<string | undefined>;

  selectedFileUrl: string | ArrayBuffer | null = null;
  selectedAdmin: Administrations; // Store the selected admin object here
  isImage: boolean = false;
  isText: boolean = false;

  options = [
    
  ];
  listofSelectedAdmin: string[] = [];

    // Add more options as needed
    selectedOption: string = ''; // This variable will hold the selected option value

    haveRoleTopic=false;


  constructor(
    private AUTH?: AngularFireAuth,
    private formBuilder?: FormBuilder,
    private http?: HttpClient,
    private storage?: AngularFireStorage,
  ) {
   
  }
  ngOnInit() {
    this.AddForm = this.formBuilder.group({
      messagear: ['',],
      messagefr: [''],
      titre: [''],
      phoneNumber: [''],
      selectedOption:['']
    });
    this.initializeAdministration();
    if(Constants.admin.rolesGroupe.indexOf(RolesId.send_topic)!=-1){
      this.haveRoleTopic=true;
    }
  
  }
  ngAfterViewInit() {

  }

  isNumberOrAll(){
    this.NumberOrAll=!this.NumberOrAll
  }
 
  async initializeAdministration() {
    let adminid: string[] = Constants.admin.administration as string[];
    console.log("myadminnn " + adminid+" "+Constants.admin.rolesGroupe.indexOf(RolesId.send_topic));
  
    
    const result: { administration?: Record<string, Administrations> } = await CreateNotifService.getAllAdministration(this.http);
    console.log("res " + result);
  
    if(adminid.toString()!="all"){
    this.administrations = result.administration 
      ? Object.values(result.administration).filter(admin => adminid.includes(admin.id || '')) 
      : [];
  }else{
    console.log("hereee")
    this.administrations = result.administration 
    ? Object.values(result.administration)
    : [];
  }
    this.options = this.administrations.map(admin => ({
      value: admin.id,
      label: admin.nomfr,
    }));
  }

  onNotificationTypeChange(type: string): void {
    if (type === 'qrcode') {
      this.isQrcode = !this.isQrcode;
      if (this.isQrcode) {
        this.isImage = false;
        this.isText = false;
      }
    } else if (type === 'image') {
      this.isImage = !this.isImage;
      if (this.isImage) {
        this.isQrcode = false;
        this.isText = false;
      }
    } else if (type === 'text') {
      this.isText = !this.isText;
      if (this.isText) {
        this.isQrcode = false;
        this.isImage = false;
      }
    }
  }
 
  private previewFile() {
    const reader = new FileReader();

    reader.onload = (e: any) => {
      this.selectedFileUrl = e.target.result;
    };

    reader.readAsDataURL(this.selectedFile as Blob);
  }

  showAlert(type: string, text: string) {
    this.type = type;
    this.alertText = text;
    if ((<HTMLInputElement>document.getElementById("alert")))
      (<HTMLInputElement>document.getElementById("alert")).hidden = false;
  }


  resetPage() {
    this.AddForm.reset();
    this.isSubmitted = false;
    RoleService.resetPage();
    this.isQrcode = false
  }

  onFileSelected(event: any) {
    this.file = event.target.files[0];


    if (this.file) {
      this.selectedFile = this.file;
      this.previewFile();
    }



   
  }
  uploadImage(file: File): Promise<string> {
    const filePath = `images/${Date.now()}_${file.name}`;
    const storageRef = this.storage.ref(filePath);
    const uploadTask = storageRef.put(file);

    return new Promise((resolve, reject) => {
      uploadTask.then((snapshot) => {
        snapshot.ref.getDownloadURL().then((downloadURL) => {
          resolve(downloadURL);
        });
      }).catch((error) => {
        reject(error);
      });
    });
  }

  MakeQrcode(){
    
    let str = {
      "c": this.selectedAdmin.categorie,
      "s": this.selectedAdmin.id,
      "a": this.selectedAdmin.frnomapp,
      "v": 1,
      "h": 123456889098
    };

    console.log("qrcode "+JSON.stringify(str))
    const result = this.objectToBase64String(str);
    return result;
  
  }
  objectToBase64String(obj) {
    // Step 1: Convert the JavaScript object to a JSON string
    const jsonString = JSON.stringify(obj);
  

    // Step 2: Encode the JSON string to Base64
    const encodedString = encodeURIComponent(jsonString);
    console.log("qrcode str " + JSON.stringify(encodedString));
    const base64String = btoa(unescape(encodedString));
  
    return base64String;
}
  async SendNotif() {
    try{
    
      if(this.isQrcode) {
        this.SendQrnotif();
      }else if(this.isImage){
        this.SendImgnotif()
      }else{
this.SendTextnotif()
      }

   
  
  }catch(e){
    console.log("erooor "+JSON.stringify(e))
  }
  }

  async SendQrnotif(){
    this.isSubmitted = true;
    this.showAlert("info", "Envoi de la notification . . .");
    let data=''
    let adminid: string[] = Constants.admin.administration as string[];

    this.selectedAdmin = this.administrations.find(admin => admin.id === this.AddForm.value.selectedOption);
     data=this.MakeQrcode()
     let result = await CreateNotifService.SendNotifications(this.http, 
      this.AddForm.value.messagear, 
      this.AddForm.value.messagefr, 
      this.NumberOrAll? 
      adminid.toString()=="all"
      ?"imauritanie":
      this.administrations
      :this.AddForm.value.phoneNumber, 
      this.AddForm.value.titre, 
      true,
      data
      );
      //@ts-ignore
     if (result.status) {

      this.showAlert("success", "Notification envoyée");
      this.resetPage();
    } else {
      //@ts-ignore
      this.showAlert("danger", "Notificartion n'a pas été envoyée");
    }
    this.isSubmitted = false;

  }
  async SendImgnotif(){
    this.isSubmitted = true;
    this.showAlert("info", "Envoie  de la notification . . .");
    let adminid: string[] = Constants.admin.administration as string[];

    if(this.selectedFile){
    
      await this.uploadImage(this.selectedFile)
      .then(async (downloadURL: string) => {
        console.log('Image uploaded. Download URL:', downloadURL);
       
        let result = await CreateNotifService.SendNotifications(this.http, 
          this.AddForm.value.messagear, 
          this.AddForm.value.messagefr, 
          this.NumberOrAll? 
      adminid.toString()=="all"
      ?"imauritanie":
      this.administrations
      :this.AddForm.value.phoneNumber,  
          this.AddForm.value.titre, 
          false,
          downloadURL
          );
          //@ts-ignore
         if (result.status) {

          this.showAlert("success", "Notification envoyée");
          // this.resetPage();
        } else {
          //@ts-ignore
          this.showAlert("danger", "Notificartion n'a pas été envoyée");
        }
        this.isSubmitted = false;
        })
      .catch((error: any) => {
        console.error('Error uploading image:', error);
       
    
        this.showAlert("danger", "Une ereur est survenue");
      });


    }else{
      this.showAlert("danger", "Sélectionner une image");

    }
  }



  async SendTextnotif(){
    this.isSubmitted = true;
    this.showAlert("info", "Envoi de la notification . . .");
    let data='text'
    let adminid: string[] = Constants.admin.administration as string[];

    
     let result = await CreateNotifService.SendNotifications(this.http, 
      this.AddForm.value.messagear, 
      this.AddForm.value.messagefr, 
      this.NumberOrAll? 
      adminid.toString()=="all"
      ?"imauritanie":
      this.administrations
      :this.AddForm.value.phoneNumber, 
      this.AddForm.value.titre, 
      false,
      data
      );
      //@ts-ignore
     if (result.status) {

      this.showAlert("success", "Notification envoyée");
      this.resetPage();
    } else {
      //@ts-ignore
      this.showAlert("danger", "Notificartion n'a pas été envoyée");
    }
    this.isSubmitted = false;

  }

  
  }

 


