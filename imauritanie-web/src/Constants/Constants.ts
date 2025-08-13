import { Administrateur } from 'src/Models/Administrateur';





export class Constants {

    static authAdmin;
    static admin: Administrateur;
    static route: string;
    static imgsrc: string;
    static readonly imageStorageRef = '/Admins/images/';
    static redirect = false;
    static dashbord;
}

export class UpdateType {
    static MODIFICATION = 1;
    static PROFILE = 2;
  }

  
export class Dashboard {
    static DASH_TOP_BAR_PATH = 'top_bar';
    static DASH_TOP_BAR_ACTIVE_USERS_PATH = 'active_users';
    static DASH_TOP_BAR_MN_TRANS_BANK_PATH = 'mn_trans_bankily';
    static DASH_TOP_BAR_MN_TRANS_MASR_PATH = 'mn_trans_masrivy';
    static DASH_TOP_BAR_MN_TRANS_SDD_PATH = 'mn_trans_sedad';
    static DASH_TOP_BAR_MN_TRANS_SELAMPAY_PATH = 'mn_trans_selampay';
    static DASH_TOP_BAR_NB_TRANS_VALIDE_PATH = 'nb_trans_valide';


    static DASH_TOP_BAR_MN_TRANS_VALIDE_PATH = 'mn_trans_valide';
    static DASH_TOP_BAR_NB_TRANS_AGREE_PATH = 'nb_trans_agree';
    static DASH_TOP_BAR_NB_TRANS_DEM_AGREE_PATH = 'nb_trans_dem_agree';
    static DASH_TOP_BAR_DAILY = 'daily_ticket';
    static DASH_ALL_TICK_PATH = 'ticket';
    static DASH_ACH_TICK= 'nbre_tick_ache';
    static DASH_CONS_TICK= 'nbre_tick_cons';
    static LAST_DATA = 'last_data';
    static DASH_DAILY_TRANSACTION_PATH = 'daily_trans';

    static DASH_ALL_USERS_PATH = 'all_users';
    static DASH_ALL_USERS_NB_ADMINS = 'nb_admins';
    static DASH_ALL_USERS_NB_USERS = 'nb_users';
    static DASH_ALL_USERS_NB_CERTIFIED = 'nb_agrees';

    static DASH_ACTIONS_PATH = 'actions';
    static DASH_ABN_PATH = 'abonnement';
    static DASH_ACTIONS_NB_TRANSACTONS = 'nb_transactions';
    static DASH_ACTIONS_NB_DEMANDES = 'nb_demandes';
    static DASH_ACTIONS_NB_CLAIM = 'nb_claims';
}


export class DemandeType {
    static DEMANDE_APPROVED = 0;
    static DEMANDE_IDENTITY = 1;
    static DEMANDE_TYPE_PORTFEUILLE = 2;
    static DEMANDE_AGREE_PROCHE = 3;
}


export class DemandeTraited {
    static DEMANDE_ACCEPTED = 1;
    static DEMANDE_REJECTED = 2;
}

export class URLS {
    static serverPath = 'https://us-central1-payselam.cloudfunctions.net';
    static serverPath2 = 'https://us-central1-sp200200006032.cloudfunctions.net';
    static serverPAth3 = 'https://us-central1-selampay001.cloudfunctions.net';
    
    static GET_ADMINREC='https://us-central1-srim0app.cloudfunctions.net/getAdminRec?';
    static GET_ADMINRECARCH_BY_NUM='https://us-central1-srim0app.cloudfunctions.net/getAdminRecArchByNumber?';
    static getAdminByUID = 'https://us-central1-srim0app.cloudfunctions.net/getAdminByUID';

    static updateAdminProfile = 'https://us-central1-srim0app.cloudfunctions.net/updateAdminProfile';
    static UPDATE_CLAIM='https://us-central1-srim0app.cloudfunctions.net/UpdateContribution?';
    static UPDATE_CM='https://us-central1-srim0app.cloudfunctions.net/UpdateCo?';

    static GET_ADMINREC_BY_NUM='https://us-central1-srim0app.cloudfunctions.net/getAdminRecByNumber?';

    static getAdmins = 'https://us-central1-srim0app.cloudfunctions.net/getAdmins';
    static getAllRec = 'https://us-central1-srim0app.cloudfunctions.net/getAllRec';
    static getAllRecArch= 'https://us-central1-srim0app.cloudfunctions.net/getAllRecArch';
    static getAlladminstartion = 'https://us-central1-srim0app.cloudfunctions.net/getadmin';
    static getAllcategories='https://us-central1-srim0app.cloudfunctions.net/getcategorie';
    static getAllTags='https://us-central1-srim0app.cloudfunctions.net/gettags';
    static getcategoriebyid='https://us-central1-srim0app.cloudfunctions.net/getcategoriebyid';
    static gettagsbyid='https://us-central1-srim0app.cloudfunctions.net/gettagsbyid';

    static getAllRoles = 'https://us-central1-srim0app.cloudfunctions.net//getAllRoles';
    static createNewAdmin = 'https://us-central1-srim0app.cloudfunctions.net/createNewAdmin';
    static ArchiverClaim = 'https://us-central1-srim0app.cloudfunctions.net/ArchiverClaim';
    static DesArchiverClaim='https://us-central1-srim0app.cloudfunctions.net/DesArchiverClaim';
    static AddNewAdministrations='https://us-central1-srim0app.cloudfunctions.net/AddNewAdministrations'
    static AddnewCategorie='https://us-central1-srim0app.cloudfunctions.net/AddNewCategorie'
    static AddNewTags='https://us-central1-srim0app.cloudfunctions.net/AddNewTags'
    static ModifyAdministartion='https://us-central1-srim0app.cloudfunctions.net/ModifyAdministartion'
    static sendNotification='https://us-central1-srim0app.cloudfunctions.net/sendNotification'
    static ModifyTags='https://us-central1-srim0app.cloudfunctions.net/ModifyTags'
    static ModifyCategorie='https://us-central1-srim0app.cloudfunctions.net/ModifyCategorie'


    static getDemandes = URLS.serverPath + '/getDemandes';
    static sendJustification = URLS.serverPath + '/sendJustification';
    static confirmeDemande = URLS.serverPath + '/confirmeDemande';
    static rejectDemande = URLS.serverPath + '/rejectDemande';
    static getTransactionsByUserId = URLS.serverPath + '/getTransactionsByUserId';
    static getTransactionsByDate = URLS.serverPath + '/getTransactionsByDate'
    static getDemandesByDate = URLS.serverPath + '/getDemandesByDate'
    static getNotificationsByDate = URLS.serverPath + '/getNotificationsByDate'
    static getDemandesByUserId = URLS.serverPath + '/getDemandesByUserId';
    static getUsers = URLS.serverPath + '/getUsers';
    static getAgrees = URLS.serverPath + '/getAgrees';
    static getLocation = URLS.serverPath + '/getLocation';  
    static getLocationById = URLS.serverPath + '/getLocationById';  
   
    static getClaims = URLS.serverPath + '/getClaims';
    static gettypecalaim = URLS.serverPath + '/getTypeClaims';
    static gettypeDemande = URLS.serverPath + "/getDemandesByType"
    static searchDemandeByNum = URLS.serverPath2 + "/searchDemandeByNum"
    static getUserIndicator = URLS.serverPAth3 + "/getUserIndicator"
    static getUserService = URLS.serverPath2 + "/getUserService"
    static updateUserServicechosen = URLS.serverPath + "/updateUserServicechosen"
    static getMachineLocation = URLS.serverPath + '/getMachineLocation';
    static getMachineActive = URLS.serverPath + '/getMachineActive';
    static getLastLocation = URLS.serverPath + '/getLastLocation';
    static confirmeClaim = URLS.serverPath + '/confirmeClaim';
    static getClaimsByUserId = URLS.serverPath + '/getClaimsByUserId';
    static getNotificationsByUserId = URLS.serverPath + '/getNotificationsByUserId';
    static getTraces = URLS.serverPath + '/getTraces';
    static getTracesByAdminId = URLS.serverPath + '/getTracesByAdminId';
    static getDashbord = URLS.serverPath + '/getDashboard';
    static searchCertified = URLS.serverPath + '/searchCertified';
    static searchUsers = URLS.serverPath + '/searchUsers';
    static searchQrcode = URLS.serverPath + '/searchQrcode';
    static getTicketByDate = URLS.serverPath + '/getTicketByDate'
    static getQrByIdTrans = URLS.serverPath + '/searchQrcodebyidTrans';
    static searchSMS = URLS.serverPath2 + '/searchSMS';
    static getSMSByDate = URLS.serverPath2 + '/getSMSByDate'
    static searchPaiement = URLS.serverPath + '/searchPaiement';
    static searchVignette = URLS.serverPath + '/searchVignette';
    static searchTicketByAcheteur = URLS.serverPath + '/searchTicketByAcheteur';
    static getHiddenData = URLS.serverPath + '/getHiddenData';
    static GetPaiementBankily=URLS.serverPath+'/GetPaiementBankily';
    static GetPaiementBankilyErr=URLS.serverPath+'/GetPaiementBankilyErr';
    static GetPaiementMasrvi=URLS.serverPath+'/GetPaiementMasrvi';
    static GetPaiementMasrviErr=URLS.serverPath+'/GetPaiementMasrviErr';
    static GetPaiementClickErr=URLS.serverPath+'/GetPaiementClickErr'
    static GetPaiementClick=URLS.serverPath+'/GetPaiementClick';
    static getPaiementBankilyByDate=URLS.serverPath+'/getPaiementBankilyByDate';
    static getPaiementBankilyErrByDate=URLS.serverPath+'/getPaiementBankilyErrByDate';
    static getPaiementUserByDate = URLS.serverPath + '/getPaiementUserByDate';
    static GetShortlinkbyIdTrans=URLS.serverPath+'/GetShortlinkbyIdTrans';
    static GetNotifbyIdTransBa=URLS.serverPath+'/GetNotifbyIdTransBa';
    static GetNotifbyIdTransMa=URLS.serverPath+'/GetNotifbyIdTransMa';
    static GetNotifbyIdTransCl=URLS.serverPath+'/GetNotifbyIdTransCl'
    static searchPaiementErr=URLS.serverPath+'/searchPaiementErr'
    static getPaiementMasrviErrByDate=URLS.serverPath+'/getPaiementMasrviErrByDate'
    static getPaiementClickErrByDate=URLS.serverPath+'/getPaiementClickErrByDate'
    static getPaiementMasrviByDate=URLS.serverPath+'/getPaiementMasrviByDate'
    static getPaiementClickByDate=URLS.serverPath+'/getPaiementClickByDate'
    static getPaiementBankilyEncrsByDate=URLS.serverPath+'/getPaiementBankilyEncrsByDate'
    static getPaiementMasrviEncrsByDate=URLS.serverPath+'/getPaiementMasrviEncrsByDate'
    static getPaiementClickEncrsByDate=URLS.serverPath+'/getPaiementClickEncrsByDate'

}

export class RolesId {
    static moderateur = 'moderateur';
    static send_topic = 'Send-topic';
    static profile_admin = 'profile-admin';
    static add_admin = 'add-admin';
    static admin_Consultation = 'admin-Consultation';
    static block_unblock_admin = 'block-unblock-admin';
    static consulter_agree = 'consulter-agree';
    static Edit_Admin_Roles = 'Edit-Admin-Roles';
    static consulter_demandes = 'consulter-demandes';
    static Notif_Consultation = 'Notif-Consultation';
    static Rec_Consultation = 'Admins-Consultation';
    static Administrations_Consultation = 'consulter-claims';
    static Affect_Role_To_Admin = 'Affect-Role-To-Admin';
    static Trans_Consultation = 'Trans-Consultation';
    static Users_Consultation = 'consulter-users';
    static QrCodes_Consultation = 'consulter-qrcode';
    static SMS_Consultation = 'consulter-sms';
    static PAIEMENT_Consultation = 'consulter-paiement';

    static Tickets_Consultation = 'consulter-ticket';
    static Dashbord_Manager = 'Dashbord-Manager';
    static Dashbord_Traceability = 'Dashbord-Traceability';
    static Dem_Traitement = 'Dem-Traitement';
    static Rec_Traitement = 'Rec-Traitement';
    static Make_Admin_Master = 'Make-Admin-Master';
    static Avence_Consultation= 'Avence-Consultation';
    static Add_Administration='Add-Administration';
    static Administration_Traitement='Administration-Traitement';
    static Desarchivage_claim='Desarchivage-claim';
    static Admins_Consultation='Admins-Consultation';
    static RecArchiv_Consultation='Admins_Consultation';
    static Create_Notif='Campaign-Notifications';

}

export class Database {
    static admins_database = 'admins';
    static demandes_database = 'demandes';
    static transactions_database = 'transactions';
    static claims_database = 'claims';
    static users_database = 'users';
    static qrcodes_database = 'qrcodes';
    static sms_database = 'sms';
    static vignette_database = 'vignette';


    static admins_ref = 'admin';
    static demandes_ref = 'demandes';
    static transactions_ref = 'transactions';
    static claims_ref = 'claims';
    static users_ref = 'users';
}
