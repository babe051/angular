(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["consulter-users-consulter-users-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-users/consulter-users.component.html":
/*!*********************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-users/consulter-users.component.html ***!
  \*********************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div *ngIf=\"!adminGotTheRole\" class=\"col-sm-12\">\n    <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\">\n        <h3>Vous ne posséde pas la permission de consulter les utilisateurs!<br> Veuillez contacter votre administrateur pour cette permission</h3>\n    </app-alert>\n</div>\n\n<div *ngIf=\"adminGotTheRole\" class=\"row\" style=\"margin-left: -15px;\">\n    <div class=\"col-sm-12 m-b-15\">\n        <div id=\"main-search\" class=\"main-search open\">\n            <div class=\"input-group\">\n                <input type=\"text\" id=\"m-search\" class=\"form-control\" #searchInput placeholder=\"Chercher un utilisateur par son numéro de téléphone\" autocomplete=\"off\" onkeydown = \"if (event.keyCode == 13)\n                document.getElementById('click-search').click()\">\n                <!-- (keyup)=\"verifyingSearch($event)\"  -->\n                <span id=\"click-search\" class=\"input-group-append search-btn btn btn-primary feather icon-search input-group-text\" (click)=\"Search(searchInput.value)\">\n                </span>\n                <span class=\"input-group-append search-btn btn btn-primary feather icon-cancel input-group-text\" [hidden]=\"!isSearching\" (click)=\"endSearch()\">\n                    <span aria-hidden=\"true\">×</span>\n                </span>\n            </div>\n        </div>\n        <div *ngIf=\"nexituser\">\n            <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\" id=\"no-search\">\n                <h6>Aucune résultat trouvée</h6>\n            </app-alert>\n        </div>\n\n\n\n    </div>\n    <div *ngIf=\"isSearching && !exituser && !nexituser\" class=\"col-md-12\" style=\"margin-top: 50px;display: flex;justify-content: center;\">\n        <div class=\"spinner-border\" role=\"status\" >\n            <span class=\"sr-only\">Loading...</span>\n        </div>            \n    \n    </div>\n    <div class=\"col-md-4\" *ngIf=\"exituser\">\n        <app-card [options]=\"false\" cardTitle=\"Liste des Utilisateurs\">\n\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-350)+'px'\" [style.min-height]=\"(window.innerHeight-350)+'px'\">\n                <div class=\"text-center\" *ngIf=\"initUsers\">\n                    <div class=\"spinner-border\" role=\"status\">\n                        <span class=\"sr-only\">Loading...</span>\n                    </div>\n                </div>\n                <ng-container *ngFor=\"let user of users;let userIndex=index\">\n                    <!-- <ng-container *ngIf=\"phoneNumberIsService(user.phoneNumber)\"> -->\n                    <app-alert style=\"cursor: pointer;\" [type]=\"usersColor[userIndex]\" (mouseenter)=\"hoverOnUsers(userIndex)\" (mouseleave)=\"hoverOffUsers(userIndex)\" (click)=\"userClicked(userIndex)\">\n                        <div class=\"row\" id=\"listeUser\">\n                            <i class=\"col-md-12\"> {{user.phoneNumber}}</i>\n                        </div>\n                    </app-alert>\n                    <!-- </ng-container> -->\n                </ng-container>\n            </perfect-scrollbar>\n        </app-card>\n    </div>\n    <div class=\"col-md-8\" *ngIf=\"clickedUserIndex!==-1\">\n        <app-card [options]=\"false\" cardTitle=\"Détails de l'Utilisateur\">\n            <div [style.max-height]=\"(window.innerHeight-350)+'px'\" [style.min-height]=\"(window.innerHeight-350)+'px'\">\n                <div id=\"loading\">\n                    <!-- <ngb-progressbar [value]=\"100\" [striped]=\"true\" [animated]=\"true\" *ngIf=\"initDems || initTrans\">\n                    </ngb-progressbar> -->\n                </div>\n                <ngb-tabset >\n                    <ngb-tab title=\"Informations\">\n                        <ng-template ngbTabContent>\n\n                            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                                <div class=\"row\" style=\"width: 100%\">\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Id User</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUser.id}}</i></app-alert>\n                                    </div>\n                                   \n                                </div>\n                                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedUser.fullName\">\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Nom et Prénom</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUser.fullName}}</i></app-alert>\n                                    </div>\n                                    <!-- <div class=\"col-md-2\">\n                                    <app-alert type=\"light\"><img src=\"assets/images/showInfo.png\"\n                                            (click)=\"justifying('idUser',justificationModal,justification)\">\n                                    </app-alert>\n                                </div> -->\n                                </div>\n\n                                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedUser.phoneNumber\">\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Numéro de Téléphone</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUser.phoneNumber}}</i></app-alert>\n                                    </div>\n                                    <!-- <div class=\"col-md-2\">\n                                        <app-alert type=\"light\"><img #justificationImg [src]=\"'assets/images/showInfo.png'\" (click)=\"justifying('phoneNumber',justificationModal,justification,justificationImg)\">\n                                        </app-alert>\n                                    </div> -->\n                                </div>\n\n\n                                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedUser.balance\">\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Solde</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUser.balance}}</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-2\">\n                                        <app-alert type=\"light\"><img src=\"assets/images/showInfo.png\" #justificationImg (click)=\"justifying('balance',justificationModal,justification,justificationImg)\">\n                                        </app-alert>\n                                    </div>\n                                </div>\n\n                                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedUser.email\">\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Email</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUser.email}}</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-2\">\n                                        <app-alert type=\"light\"><img src=\"assets/images/showInfo.png\" #justificationImg (click)=\"justifying('email',justificationModal,justification,justificationImg)\">\n                                        </app-alert>\n                                    </div>\n                                </div>\n                                <div class=\"row\" style=\"width: 100%\">\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Vérifié</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\">\n                                            <i>{{clickedUser.approved == 1 || clickedUser.approved == 2 ? 'OUI' : 'NON' }}</i>\n                                        </app-alert>\n                                    </div>\n                                    <!-- <div class=\"col-md-2\">\n                                    <app-alert type=\"light\"><img src=\"assets/images/showInfo.png\"\n                                            (click)=\"justifying('idUser',justificationModal,justification)\">\n                                    </app-alert>\n                                </div> -->\n                                </div>\n                                <div class=\"row\" style=\"width: 100%\">\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Agréé</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUser.approved == 2 ? 'OUI' : 'NON' }}</i>\n                                        </app-alert>\n                                    </div>\n                                    <!-- <div class=\"col-md-2\">\n                                    <app-alert type=\"light\"><img src=\"assets/images/showInfo.png\"\n                                            (click)=\"justifying('idUser',justificationModal,justification)\">\n                                    </app-alert>\n                                </div> -->\n                                </div>\n                                <div class=\"row\" style=\"width: 100%\">\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Statut</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUser.status}}</i>\n                                        </app-alert>\n                                    </div>\n                                    <!-- <div class=\"col-md-2\">\n                                    <app-alert type=\"light\"><img src=\"assets/images/showInfo.png\"\n                                            (click)=\"justifying('idUser',justificationModal,justification)\">\n                                    </app-alert>\n                                </div> -->\n                                </div>\n\n                                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedUser.wallet\">\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Type Portfeuille</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{walletType[clickedUser.wallet.type]}}</i>\n                                        </app-alert>\n                                    </div>\n                                    <!-- <div class=\"col-md-2\">\n                                    <app-alert type=\"light\"><img src=\"assets/images/showInfo.png\"\n                                            (click)=\"justifying('idUser',justificationModal,justification)\">\n                                    </app-alert>\n                                </div> -->\n                                </div>\n\n                            </perfect-scrollbar>\n                        </ng-template>\n                    </ngb-tab>\n                    <ngb-tab title=\"Portfeuille\">\n                        <ng-template ngbTabContent>\n                            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\" *ngIf=\"clickedUser.wallet\">\n                                <div class=\"row\" style=\"width: 100%\">\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i></i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>En Cours</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>Limit</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>Totals</i></app-alert>\n                                    </div>\n                                </div>\n                                <div class=\"row\" style=\"width: 100%\">\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>Opération</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>{{this.clickedUser.wallet.operation}}</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>{{this.clickedUser.wallet.operationLimit}}</i>\n                                        </app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>{{this.clickedUser.wallet.operations}}</i>\n                                        </app-alert>\n                                    </div>\n\n                                </div>\n                                <div class=\"row\" style=\"width: 100%\">\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>Période</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>{{this.clickedUser.wallet.period}}</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>{{this.clickedUser.wallet.periodLimit}}</i>\n                                        </app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>{{this.clickedUser.wallet.periods}}</i></app-alert>\n                                    </div>\n\n                                </div>\n                                <div class=\"row\" style=\"width: 100%\">\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>Transfert</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>{{this.clickedUser.wallet.transfer}}</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>{{this.clickedUser.wallet.transferLimit}}</i>\n                                        </app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>{{this.clickedUser.wallet.transfers}}</i></app-alert>\n                                    </div>\n\n                                </div>\n                                <div class=\"row\" style=\"width: 100%\">\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>Retrait</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>{{this.clickedUser.wallet.withdrawal}}</i>\n                                        </app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>{{this.clickedUser.wallet.withdrawalLimit}}</i>\n                                        </app-alert>\n                                    </div>\n                                    <div class=\"col-md-3\">\n                                        <app-alert type=\"light\"><i>{{this.clickedUser.wallet.withdrawals}}</i>\n                                        </app-alert>\n                                    </div>\n                                </div>\n\n                            </perfect-scrollbar>\n                        </ng-template>\n                    </ngb-tab>\n                    <ngb-tab title=\"Demandes\" *ngIf=\"adminCanSeeDemandes\">\n                        <ng-template ngbTabContent>\n                            <div class=\"col-sm-12\" *ngIf=\"initDems\">\n                                <div class=\"text-center\">\n                                    <div class=\"spinner-border\" role=\"status\">\n                                        <span class=\"sr-only\">Loading...</span>\n                                    </div>\n                                </div>\n                            </div>\n                            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                                     <div class=\"divsearch\">\n                                            <div class=\"search-bar\">\n                                                     <input type=\"datetime-local\" [(ngModel)]=\"start\" placeholder=\"Start Date\" (ngChange)=\"onStartChange($event)\">\n                                                     <input type=\"datetime-local\" [(ngModel)]=\"end\" placeholder=\"End Date\" (ngChange)=\"onEndChange($event)\">\n                                                     <button (click)=\"searchDateDemande()\">Search</button>\n                                             </div>\n                                     </div>\n                                <div class=\"alert-border m-t-5\" *ngFor=\"let demande1 of userLastDemandesDate;let demindex=index\">\n                                    <app-alert style=\"cursor: pointer;margin-top: 10px;\" [type]=\"'light'\" (click)=\"showDemandeDetails1(demindex);DemandeDetails.show()\">\n                                        <div class=\"row\">\n                                            <i class=\"col-md-6 text-left\">\n                                                <img [src]=\" demande1.status ? (demande1.status==1 ? 'assets/images/IconAccept.png' : 'assets/images/IconRefused.png') : 'assets/images/IconInProgress.png'\"\n                                                    [title]=\"demande1.status ? (demande1.status==1 ? 'Acceptée' : 'Refusée') : 'En Cours'\">\n                                                {{demandeType[demande1.typeDemande]}}\n                                            </i>\n                                            <i class=\"col-md-6 text-right\"> {{timestampToDate(demande1.created)}}</i>\n                                        </div>\n                                    </app-alert>\n                                </div>\n\n                                  <div *ngIf=\"showThirdDiv\">\n                                <ng-container *ngIf=\"userLastDemandes  && userLastDemandes.length > 0; else elseBlock\">\n                                <div class=\"alert-border m-t-5\" *ngFor=\"let demande of userLastDemandes;let demindex=index\">\n                                    <app-alert style=\"cursor: pointer;margin-top: 10px;\" [type]=\"'light'\" (click)=\"showDemandeDetails(demindex);DemandeDetails.show()\">\n                                        <div class=\"row\">\n                                            <i class=\"col-md-6 text-left\">\n                                                <img [src]=\" demande.status ? (demande.status==1 ? 'assets/images/IconAccept.png' : 'assets/images/IconRefused.png') : 'assets/images/IconInProgress.png'\"\n                                                    [title]=\"demande.status ? (demande.status==1 ? 'Acceptée' : 'Refusée') : 'En Cours'\">\n                                                {{demandeType[demande.typeDemande]}}\n                                            </i>\n                                            <i class=\"col-md-6 text-right\"> {{timestampToDate(demande.created)}}</i>\n                                        </div>\n                                    </app-alert>\n                                </div>\n                                </ng-container> \n                                 <ng-template #elseBlock>\n                                    <div  style=\"text-align: center;\">\n                                     <p>Aucune demande n'a été effectuée au cours de la dernière heure.</p>\n                                     </div>  \n                                    </ng-template>\n                                    </div>\n                            </perfect-scrollbar>\n                        </ng-template>\n                    </ngb-tab>\n                    <ngb-tab title=\"Transactions\" *ngIf=\"adminCanSeeTransactions\">\n                        <ng-template ngbTabContent>\n                            <!-- <ngb-progressbar [value]=\"100\" [striped]=\"true\" [animated]=\"true\" *ngIf=\"initTrans\">\n                            </ngb-progressbar> -->\n                            <div class=\"col-sm-12\" *ngIf=\"initTrans\">\n                                <div class=\"text-center\">\n                                    <div class=\"spinner-border\" role=\"status\">\n                                        <span class=\"sr-only\">Loading...</span>\n                                    </div>\n                                </div>\n                            </div>\n                           \n\n                            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                                <div class=\"divsearch\">\n                                    <div class=\"search-bar\">\n                                      <input type=\"datetime-local\" [(ngModel)]=\"start\" placeholder=\"Start Date\" (ngChange)=\"onStartChange($event)\">\n                                      <input type=\"datetime-local\" [(ngModel)]=\"end\" placeholder=\"End Date\" (ngChange)=\"onEndChange($event)\">\n                                      <button (click)=\"searchDateTransaction()\">Search</button>\n                                    </div>\n                                  </div>\n                                  \n                                  \n                                  <div class=\"alert-border m-t-5\" *ngFor=\"let transaction1 of userLastTransactionsDate; let tranIndex=index\">\n                                    <app-alert style=\"cursor: pointer;margin-top: 10px;\" [type]=\"'light'\" (click)=\"showTransDetails1(tranIndex);TransactionDetails.show()\">\n                                      <i class=\"col-md-6\">{{operationType1[transaction1.operationType -1]}}</i>\n                                      <i class=\"col-md-6 text-right\">{{ timestampToDate(transaction1.created) }}</i>\n                                    </app-alert>\n                                  </div>\n                                  \n                                  <div *ngIf=\"showThirdDiv\">\n                                    <ng-container *ngIf=\"!userLastTransactions; else elseBlock\">\n                                    <div class=\"alert-border m-t-5\" *ngFor=\"let transaction of userLastTransactions; let tranIndex=index\">\n                                      <app-alert style=\"cursor: pointer;margin-top: 10px;\" [type]=\"'light'\" (click)=\"showTransDetails(tranIndex);TransactionDetails.show()\">\n                                             <i class=\"col-md-6\">{{operationType[transaction.operationType -1]}}</i>\n                                          <i class=\"col-md-6 text-right\"> {{timestampToDate(transaction.created)}}</i>\n                                      </app-alert>\n                                    </div>\n                                            </ng-container>\n                                                      <ng-template #elseBlock>\n                                                          <div  style=\"text-align: center;\">\n                                                                <p>Aucune transaction n'a été effectuée au cours de la dernière heure.</p>\n                                                          </div>  \n                                                       </ng-template>\n                                  </div>\n                                \n                            </perfect-scrollbar>\n                        </ng-template>\n                    </ngb-tab>\n                    <ngb-tab title=\"Notifications\" *ngIf=\"adminCanSeeNotifications\">\n                        <ng-template ngbTabContent>\n                            <!-- <ngb-progressbar [value]=\"100\" [striped]=\"true\" [animated]=\"true\" *ngIf=\"initNotif\">\n                            </ngb-progressbar> -->\n                            <div class=\"col-sm-12\" *ngIf=\"initNotif\">\n                                <div class=\"text-center\">\n                                    <div class=\"spinner-border\" role=\"status\">\n                                        <span class=\"sr-only\">Loading...</span>\n                                    </div>\n                                </div>\n                            </div>\n                            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                                <div class=\"divsearch\">\n                                    <div class=\"search-bar\">\n                                      <input type=\"datetime-local\" [(ngModel)]=\"start\" placeholder=\"Start Date\" (ngChange)=\"onStartChange($event)\">\n                                      <input type=\"datetime-local\" [(ngModel)]=\"end\" placeholder=\"End Date\" (ngChange)=\"onEndChange($event)\">\n                                      <button (click)=\"searchDateNotification()\">Search</button>\n                                    </div>\n                                  </div>\n                                  <div class=\"alert-border m-t-5\" *ngFor=\"let notification1 of userLastNotificationsDate;let notifIndex=index\">\n                                    <app-alert style=\"cursor: pointer;margin-top: 10px;\" [type]=\"'light'\" (click)=\"showNotifDetails1(notifIndex);NotifDetails.show()\">\n                                        <div class=\"row\">\n                                            <i class=\"col-md-6\"> {{notificationType[notification1.type -1]}}</i>\n                                            <i class=\"col-md-6 text-right\">\n                                                {{timestampToDate(notification1.created)}}</i>\n                                        </div>\n                                    </app-alert>\n                                </div>\n\n                                  <div *ngIf=\"showThirdDiv\">\n                                <ng-container *ngIf=\"userLastNotifications  && userLastNotifications.length > 0; else elseBlock\">\n                                <div class=\"alert-border m-t-5\" *ngFor=\"let notification of userLastNotifications;let notifIndex=index\">\n                                    <app-alert style=\"cursor: pointer;margin-top: 10px;\" [type]=\"'light'\" (click)=\"showNotifDetails(notifIndex);NotifDetails.show()\">\n                                        <div class=\"row\">\n                                            <i class=\"col-md-6\"> {{notificationType[notification.type -1]}}</i>\n                                            <i class=\"col-md-6 text-right\">\n                                                {{timestampToDate(notification.created)}}</i>\n                                        </div>\n                                    </app-alert>\n                                </div>\n                            </ng-container>\n                            <ng-template #elseBlock>\n                                <div  style=\"text-align: center;\">\n                                 <p>Aucune notification n'a été effectuée au cours de la dernière heure.</p>\n                                 </div>  \n                                </ng-template>\n                                </div>\n                            </perfect-scrollbar>\n\n                        </ng-template>\n                    </ngb-tab>\n                    <ngb-tab title=\"Réclamations\" *ngIf=\"adminCanSeeClaims\">\n                        <ng-template ngbTabContent>\n                            <!-- <ngb-progressbar [value]=\"100\" [striped]=\"true\" [animated]=\"true\" *ngIf=\"initClaims\">\n                            </ngb-progressbar> -->\n                            <div class=\"col-sm-12\" *ngIf=\"initClaims\">\n                                <div class=\"text-center\">\n                                    <div class=\"spinner-border\" role=\"status\">\n                                        <span class=\"sr-only\">Loading...</span>\n                                    </div>\n                                </div>\n                            </div>\n                            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                                <div class=\"alert-border m-t-5\" *ngFor=\"let claim of userLastClaims;let claimIndex=index\">\n\n                                    <app-alert style=\"cursor: pointer;margin-top: 10px;\" [type]=\"'light'\" (click)=\"showClaimDetails(claimIndex);ClaimDetails.show()\">\n                                        <div class=\"row\">\n                                            <i class=\"col-md-6\"> {{claimsType[claim.type]}}</i>\n                                            <i class=\"col-md-6 text-right\"> {{timestampToDate(claim.created)}}</i>\n                                        </div>\n                                    </app-alert>\n                                    <a id=\"arrow-down\" *ngIf=\"!existeClaim\">\n                                        <i (click)=\"MoreNotif()\" class=\"fa fa-angle-down\"></i>\n                                    </a>\n\n                                </div>\n\n                            </perfect-scrollbar>\n\n                        </ng-template>\n                    </ngb-tab>\n                    <!-- ismail -->\n                    <ngb-tab title=\"Indicateurs\">\n                        <ng-template ngbTabContent>\n\n                            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                                <div class=\"row\" style=\"width: 100%\">\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Id</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUindic.idUser}}</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Temps d'impréssion</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUindic.lastImpTime}}</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Dépassement du seuil hors-ligne</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUindic.nbTrOffUpperLimit}}</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Date</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUindic.time}}</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Version installée</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUindic.version}}</i></app-alert>\n                                    </div>\n                                   \n                                </div>              \n                            </perfect-scrollbar>\n                        </ng-template>\n                    </ngb-tab>\n                    <ngb-tab title=\"Services\">\n                        <ng-template ngbTabContent>\n\n                            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                                <div class=\"row\" style=\"width: 100%\">\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Id</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUindic.idUser}}</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Temps d'impréssion</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUindic.lastImpTime}}</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Dépassement du seuil hors-ligne</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUindic.nbTrOffUpperLimit}}</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Date</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUindic.time}}</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>Version installée</i></app-alert>\n                                    </div>\n                                    <div class=\"col-md-5\">\n                                        <app-alert type=\"light\"><i>{{clickedUindic.version}}</i></app-alert>\n                                    </div>\n                                   \n                                </div>              \n                            </perfect-scrollbar>\n                        </ng-template>\n                    </ngb-tab>\n\n                    <ngb-tab title=\"Paiment\" >\n                        <ng-template ngbTabContent>\n                            <!-- <ngb-progressbar [value]=\"100\" [striped]=\"true\" [animated]=\"true\" *ngIf=\"initTrans\">\n                            </ngb-progressbar> -->\n                            <div class=\"col-sm-12\" *ngIf=\"initPayment\">\n                                <div class=\"text-center\">\n                                    <div class=\"spinner-border\" role=\"status\">\n                                        <span class=\"sr-only\">Loading...</span>\n                                    </div>\n                                </div>\n                            </div>\n                           \n\n                            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                                <!-- <div class=\"divsearch\">\n                                    <div class=\"search-bar\">\n                                      <input type=\"datetime-local\" [(ngModel)]=\"start\" placeholder=\"Start Date\" (ngChange)=\"onStartChange($event)\">\n                                      <input type=\"datetime-local\" [(ngModel)]=\"end\" placeholder=\"End Date\" (ngChange)=\"onEndChange($event)\">\n                                      <button (click)=\"searchDateTransaction()\">Search</button>\n                                    </div>\n                                  </div> -->\n                                  <br>\n                                  <div class=\"search-bar\" *ngIf=\"!initPayment\">\n                                      <input type=\"datetime-local\"  [(ngModel)]=\"start\" placeholder=\"Start Date\" (ngChange)=\"onStartChange($event)\">\n                                  \n                                      <input type=\"datetime-local\" [(ngModel)]=\"end\" placeholder=\"End Date\" (ngChange)=\"onEndChange($event)\">\n                                  \n                                      <button class=\"search-button\" (click)=\"initializePayments()\">Search</button>\n                                <br>\n                                    \n                                  </div>\n                                  \n                                  <div class=\"alert-border m-t-5\" *ngFor=\"let paiment of userLastPaiment; let tranIndex=index\">\n                                    <app-alert style=\"cursor: pointer;margin-top: 10px;\" [type]=\"'light'\" (click)=\"showPaymntDetails(tranIndex);PaimentDetails.show()\">\n                                      <i class=\"col-md-6\">{{paiment.payeur}}</i>\n                                      <i class=\"col-md-6 text-right\">-{{paiment.canal}}</i>\n                                    </app-alert>\n                                  </div>\n                                  \n                                  <div >\n                               \n                                                      <ng-template *ngIf=\"!userLastPaiment\">\n                                                          <div  style=\"text-align: center;\">\n                                                                <p>Aucune transaction n'a été effectuée au cours de la dernière heure.</p>\n                                                          </div>  \n                                                       </ng-template>\n                                  </div>\n                                \n                            </perfect-scrollbar>\n                        </ng-template>\n                    </ngb-tab>\n\n                    <ngb-tab title=\"Tickets\" >\n                        <ng-template ngbTabContent>\n                            <!-- <ngb-progressbar [value]=\"100\" [striped]=\"true\" [animated]=\"true\" *ngIf=\"initTrans\">\n                            </ngb-progressbar> -->\n                            <div class=\"col-sm-12\" *ngIf=\"initTickets\">\n                                <div class=\"text-center\">\n                                    <div class=\"spinner-border\" role=\"status\">\n                                        <span class=\"sr-only\">Loading...</span>\n                                    </div>\n                                </div>\n                            </div>\n                           \n\n                            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                                <!-- <div class=\"divsearch\">\n                                    <div class=\"search-bar\">\n                                      <input type=\"datetime-local\" [(ngModel)]=\"start\" placeholder=\"Start Date\" (ngChange)=\"onStartChange($event)\">\n                                      <input type=\"datetime-local\" [(ngModel)]=\"end\" placeholder=\"End Date\" (ngChange)=\"onEndChange($event)\">\n                                      <button (click)=\"searchDateTransaction()\">Search</button>\n                                    </div>\n                                  </div> -->\n                                  <br>\n                                  <div class=\"search-bar\" *ngIf=\"!initTickets\">\n                                      <input type=\"datetime-local\"  [(ngModel)]=\"start\" placeholder=\"Start Date\" (ngChange)=\"onStartChange($event)\">\n                                  \n                                      <input type=\"datetime-local\" [(ngModel)]=\"end\" placeholder=\"End Date\" (ngChange)=\"onEndChange($event)\">\n                                  \n                                      <button class=\"search-button\" (click)=\"searchDateTicket()\">Search</button>\n                                <br>\n                                    \n                                  </div>\n                                  \n                                  <div class=\"alert-border m-t-5\" *ngFor=\"let ticket1 of ticketDate;let ticketIndex=index\">\n                                    <app-alert style=\"cursor: pointer;margin-top: 10px;\" [type]=\"'light'\" (click)=\"showTicketDetails(ticketIndex);TicketDetails.show()\" >\n                                      <i class=\"col-md-6\">{{ticket1.date1}}</i>\n                                      <i class=\"col-md-6 text-right\"></i>\n                                    </app-alert>\n                                  </div>\n                                  \n                                  <div >\n                               \n                                                      <ng-template *ngIf=\"!ticketDate\">\n                                                          <div  style=\"text-align: center;\">\n                                                                <p>Aucune transaction n'a été effectuée au cours de la dernière heure.</p>\n                                                          </div>  \n                                                       </ng-template>\n                                  </div>\n                                \n                            </perfect-scrollbar>\n                        </ng-template>\n                    </ngb-tab>\n\n\n\n                    <ngb-tab title=\"Sms\" >\n                        <ng-template ngbTabContent>\n                            <!-- <ngb-progressbar [value]=\"100\" [striped]=\"true\" [animated]=\"true\" *ngIf=\"initTrans\">\n                            </ngb-progressbar> -->\n                            <div class=\"col-sm-12\" *ngIf=\"initSMS\">\n                                <div class=\"text-center\">\n                                    <div class=\"spinner-border\" role=\"status\">\n                                        <span class=\"sr-only\">Loading...</span>\n                                    </div>\n                                </div>\n                            </div>\n                           \n\n                            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                                <!-- <div class=\"divsearch\">\n                                    <div class=\"search-bar\">\n                                      <input type=\"datetime-local\" [(ngModel)]=\"start\" placeholder=\"Start Date\" (ngChange)=\"onStartChange($event)\">\n                                      <input type=\"datetime-local\" [(ngModel)]=\"end\" placeholder=\"End Date\" (ngChange)=\"onEndChange($event)\">\n                                      <button (click)=\"searchDateTransaction()\">Search</button>\n                                    </div>\n                                  </div> -->\n                                  <br>\n                                  <div class=\"search-bar\" *ngIf=\"!initSMS\">\n                                      <input type=\"datetime-local\"  [(ngModel)]=\"start\" placeholder=\"Start Date\" (ngChange)=\"onStartChange($event)\">\n                                  \n                                      <input type=\"datetime-local\" [(ngModel)]=\"end\" placeholder=\"End Date\" (ngChange)=\"onEndChange($event)\">\n                                  \n                                      <button class=\"search-button\" (click)=\"searchDateSMS()\">Search</button>\n                                <br>\n                                    \n                                  </div>\n                                  \n                                  <div class=\"alert-border m-t-5\" *ngFor=\"let sms1 of smsDate; let smsIndex=index\">\n                                    <app-alert style=\"cursor: pointer;margin-top: 10px;\" [type]=\"'light'\" (click)=\"smsClicked(smsIndex);SmsDetails.show()\" >\n                                      <i class=\"col-md-6\">{{sms1.date}}</i>\n                                      <i class=\"col-md-6 text-right\"></i>\n                                    </app-alert>\n                                  </div>\n                                  \n                                  <div >\n                               \n                                                      <ng-template *ngIf=\"!initSMS\">\n                                                          <div  style=\"text-align: center;\">\n                                                                <p>Aucune Message n'a été effectuée au cours de la dernière heure.</p>\n                                                          </div>  \n                                                       </ng-template>\n                                  </div>\n                                \n                            </perfect-scrollbar>\n                        </ng-template>\n                    </ngb-tab>\n\n\n\n                \n\n\n                </ngb-tabset>\n            </div>\n        </app-card>\n    </div>\n</div>\n\n<app-ui-modal #justificationModal [containerClick]=\"false\">\n    <div class=\"app-modal-header\">\n        <h5 class=\"modal-title\">Justification pour voir la donnée cachée </h5>\n        <button type=\"button\" class=\"close basic-close\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" aria-label=\"Close\" (click)=\"justificationModal.hide()\"><span aria-hidden=\"true\">&times;</span></button>\n    </div>\n    <div class=\"app-modal-body\">\n        <div class=\"col-md-12\">\n            <input type=\"text\" class=\"form-control\" #justification placeholder=\"Justification\">\n        </div>\n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" (click)=\"justificationModal.hide();justification.value=''\">Fermer</button>\n        <button type=\"button\" class=\"btn btn-primary\" (click)=\"justify(justificationModal,justification)\">Justify</button>\n    </div>\n</app-ui-modal>\n<!-- les transactions -->\n<app-ui-modal #TransactionDetails [dialogClass]=\"'modal-xl'\" [containerClick]=\"false\">\n    <div class=\"app-modal-body\">\n        <app-consulter-transactions></app-consulter-transactions>\n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" (click)=\"TransactionDetails.hide()\">Fermer</button>\n    </div>\n</app-ui-modal>\n\n<!-- les paiment -->\n<app-ui-modal #PaimentDetails [dialogClass]=\"'modal-xl'\" [containerClick]=\"false\">\n    <div class=\"app-modal-body\">\n        <app-card [options]=\"false\" cardTitle=\"Paiment Details\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n           \n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiment.idcom\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Id de l'operation</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedPaiment.idcom}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiment.idT\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Id transaction</i></app-alert>\n                    </div>\n                    \n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\" ><i >{{clickedPaiment.idT}}</i></app-alert>\n                    </div>\n\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiment.idT\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>shortLink</i></app-alert>\n                    </div>\n                    \n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\" ><i >{{shortLink}}</i></app-alert>\n                    </div>\n\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiment.canal\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Le canal</i></app-alert>\n                    </div>\n                    \n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\" ><i >{{clickedPaiment.canal}}</i></app-alert>\n                    </div>\n\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiment.montant\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Le montant</i></app-alert>\n                    </div>\n                    \n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\" ><i >{{clickedPaiment.montant}}</i></app-alert>\n                    </div>\n\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiment.created\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>La date de création</i></app-alert>\n                    </div>\n                    \n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\" ><i >{{timestampToDate(clickedPaiment.created)}}</i></app-alert>\n                    </div>\n\n                    \n                </div>\n                \n                \n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiment.ref\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>La reférence</i></app-alert>\n                    </div>\n                    \n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\" ><i >{{clickedPaiment.ref}}</i></app-alert>\n                    </div>\n\n                    \n                </div>\n         \n        \n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"status\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Le status du paiement</i></app-alert>\n                    </div>\n                    \n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\" ><i >{{status}}</i></app-alert>\n                    </div>\n\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"etat\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>L'état du paiement</i></app-alert>\n                    </div>\n                    \n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\" ><i >{{etat}}</i></app-alert>\n                    </div>\n\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiment.timeSms\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>La date de réception du message</i></app-alert>\n                    </div>\n                    \n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\" ><i >{{timestampToDate(clickedPaiment.timeSms)}}</i></app-alert>\n                    </div>\n\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiment.updated\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>La date de la synchronisation</i></app-alert>\n                    </div>\n                    \n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\" ><i >{{timestampToDate(clickedPaiment.updated)}}</i></app-alert>\n                    </div>\n\n                    \n                </div>\n                \n\n                \n            </perfect-scrollbar>\n        </app-card>\n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" (click)=\"PaimentDetails.hide()\">Fermer</button>\n    </div>\n</app-ui-modal>\n\n\n<!-- les tickets -->\n<app-ui-modal #TicketDetails [dialogClass]=\"'modal-xl'\" [containerClick]=\"false\">\n    <div class=\"app-modal-body\">\n        <app-card [options]=\"false\" cardTitle=\"Ticket Details\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                \n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.idTrans\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>id Transaction ticket</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedticket.idTrans}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.idTransMasrvi\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>id Transaction Masrvi</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedticket.idTransMasrvi}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.idTransBankily\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>id Transaction Bankily</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedticket.idTransBankily}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.created\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Date du création</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{timestampToDate(clickedticket.created)}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.destinataire\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Benéficiaire</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{destinataire}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.acheteur\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Acheteur</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedticket.acheteur}}</i></app-alert>\n                    </div>\n                    \n                </div>\n\n                \n                \n                \n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.montant\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Montant</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedticket.montant}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                \n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"StatusQr\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Type du ticket</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{StatusQr}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"validite\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Nombre de validité restant</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{validite}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.shortLink\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>lien vers le QrCode </i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><a href=\"{{clickedticket.shortLink}}\" target=\"_blank\">cliquer ici</a></app-alert>\n                    </div>\n                    \n                </div>\n                \n\n                \n\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.updated\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Date du dernier mise à jour</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{timestampToDate(clickedticket.updated)}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.created\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Date d'expiration </i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{timestampToDate(clickedticket.date_exp)}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                \n\n                \n                \n\n            \n          \n          \n           \n\n            \n        </perfect-scrollbar>\n        </app-card>\n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" (click)=\"TicketDetails.hide()\">Fermer</button>\n    </div>\n</app-ui-modal>\n\n\n\n<!-- les sms -->\n<app-ui-modal #SmsDetails [dialogClass]=\"'modal-xl'\" [containerClick]=\"false\">\n    <div class=\"app-modal-body\">\n        <app-card [options]=\"false\" cardTitle=\"Ticket Details\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedSms.destinataire\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Destinateur </i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedSms.destinataire}}</i></app-alert>\n                    </div>\n                  \n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedSms.id\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Id</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedSms.id}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedSms.msg\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Le message</i></app-alert>\n                    </div>\n                    \n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\" ><i >{{smsdata}}</i>\n                            \n                            <a href=\"{{smslink}}\" target=\"_blank\">lien</a>\n                        </app-alert>\n                    </div>\n\n                    \n                </div>\n                \n\n                \n            </perfect-scrollbar>\n        </app-card>\n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" (click)=\"SmsDetails.hide()\">Fermer</button>\n    </div>\n</app-ui-modal>\n\n\n<app-ui-modal #ClaimDetails [dialogClass]=\"'modal-xl'\" [containerClick]=\"false\">\n    <div class=\"app-modal-body\">\n        <app-claim-details></app-claim-details>\n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" (click)=\"ClaimDetails.hide()\">Fermer</button>\n    </div>\n</app-ui-modal>\n\n<app-ui-modal #NotifDetails [dialogClass]=\"'modal-xl'\" [containerClick]=\"false\">\n    <div class=\"app-modal-body\">\n        <app-consulter-notifications></app-consulter-notifications>\n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" (click)=\"NotifDetails.hide()\">Fermer</button>\n    </div>\n</app-ui-modal>\n<!-- Les details des demandes -->\n<app-ui-modal #DemandeDetails [dialogClass]=\"'modal-xl'\" [containerClick]=\"false\">\n    <div class=\"app-modal-body\">\n        <app-details-demande></app-details-demande>\n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" (click)=\"DemandeDetails.hide()\">Fermer</button>\n\n    </div>\n</app-ui-modal>\n<!--\n<div class=\"col-sm-12\">\n    <app-card cardTitle=\"Disabled Pagination\" [options]=\"false\">\n        <ngb-pagination [collectionSize]=\"50\" [(page)]=\"disablePage\" [disabled]='isDisabled'></ngb-pagination>\n        <button class=\"btn btn-sm btn-outline-primary\" (click)=\"this.isDisabled = !this.isDisabled\">{{this.isDisabled === false ? 'Disable' : 'Enable'}}</button>\n    </app-card>\n</div>\n-->");

/***/ }),

/***/ "./src/Models/User.ts":
/*!****************************!*\
  !*** ./src/Models/User.ts ***!
  \****************************/
/*! exports provided: User */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "User", function() { return User; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _language__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./language */ "./src/Models/language.ts");
/* harmony import */ var _wallet__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./wallet */ "./src/Models/wallet.ts");



var User = /** @class */ (function () {
    function User() {
        this.approved = 0;
        this.status = 0;
        this.balance = "0";
        this.currentLanguage = _language__WEBPACK_IMPORTED_MODULE_1__["Language"].French;
        this.wallet = new _wallet__WEBPACK_IMPORTED_MODULE_2__["Wallet"]();
    }
    return User;
}());



/***/ }),

/***/ "./src/Models/language.ts":
/*!********************************!*\
  !*** ./src/Models/language.ts ***!
  \********************************/
/*! exports provided: Language */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Language", function() { return Language; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");

var Language;
(function (Language) {
    Language["French"] = "fr";
    Language["English"] = "en";
    Language["Arabic"] = "ar";
})(Language || (Language = {}));


/***/ }),

/***/ "./src/Models/uindic.ts":
/*!******************************!*\
  !*** ./src/Models/uindic.ts ***!
  \******************************/
/*! exports provided: Uindic */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Uindic", function() { return Uindic; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");

var Uindic = /** @class */ (function () {
    function Uindic() {
    }
    return Uindic;
}());



/***/ }),

/***/ "./src/Models/uservice.ts":
/*!********************************!*\
  !*** ./src/Models/uservice.ts ***!
  \********************************/
/*! exports provided: Uservice */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Uservice", function() { return Uservice; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");

var Uservice = /** @class */ (function () {
    function Uservice() {
    }
    return Uservice;
}());



/***/ }),

/***/ "./src/Models/wallet.ts":
/*!******************************!*\
  !*** ./src/Models/wallet.ts ***!
  \******************************/
/*! exports provided: Wallet */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Wallet", function() { return Wallet; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");

var Wallet = /** @class */ (function () {
    function Wallet() {
        this.operationLimit = 1;
        this.periodLimit = 1;
        this.transferLimit = 1;
        this.withdrawalLimit = 1;
        this.operation = 1;
        this.period = 1;
        this.transfer = 1;
        this.withdrawal = 1;
        this.operations = 1;
        this.periods = 1;
        this.transfers = 1;
        this.withdrawals = 1;
    }
    return Wallet;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-users/ConsulterUsersService.ts":
/*!*************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-users/ConsulterUsersService.ts ***!
  \*************************************************************************/
/*! exports provided: ConsulterUsersService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterUsersService", function() { return ConsulterUsersService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");



var ConsulterUsersService = /** @class */ (function () {
    function ConsulterUsersService() {
    }
    ConsulterUsersService.getTransactionsByUserId = function (http, idUser) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { idUser: idUser };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getTransactionsByUserId, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterUsersService.getTransactionsByDate = function (http, idUser, starttime, endtime) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { idUser: idUser, starttime: starttime, endtime: endtime };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getTransactionsByDate, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterUsersService.getDemandesByDate = function (http, idUser, starttime, endtime) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { idUser: idUser, starttime: starttime, endtime: endtime };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getDemandesByDate, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterUsersService.getNotificationsByDate = function (http, idUser, starttime, endtime) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { idUser: idUser, starttime: starttime, endtime: endtime };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getNotificationsByDate, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterUsersService.getDemandesByUserId = function (http, idUser) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { idUser: idUser };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getDemandesByUserId, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterUsersService.getClaimsByUserId = function (http, idUser) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { idUser: idUser };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getClaimsByUserId, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterUsersService.getNotificationsByUserId = function (http, idUser) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { idUser: idUser };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getNotificationsByUserId, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterUsersService.GetShortlinkbyIdTrans = function (http, idTrans) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { idTrans: idTrans };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].GetShortlinkbyIdTrans, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterUsersService.searchUsers = function (http, search) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].searchUsers, { search: search }, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterUsersService.getUserIndicator = function (http, search) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, url, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        console.log("getUserIndicator search iiiiiiiiiiiiiiiiiiiiiiiiiiiiii" + search);
                        url = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getUserIndicator + '?id=' + search;
                        return [4 /*yield*/, http.get(url).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterUsersService.getUserService = function (http, search) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, url, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        console.log("getUserService search iiiiiiiiiiiiiiiiiiiiiiiiiiiiii" + search);
                        url = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getUserService + '?id=' + search;
                        return [4 /*yield*/, http.get(url).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterUsersService.updateUserServicechosen = function (http, idUser, newchosen, serviceIndex) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { idUser: idUser, newchosen: newchosen, serviceIndex: serviceIndex };
                        console.log(newchosen);
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].updateUserServicechosen, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterUsersService.getPaiementUserByDate = function (http, idUser, starttime, endtime) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { idUser: idUser, starttime: starttime, endtime: endtime };
                        console.log("idUser " + idUser);
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getPaiementUserByDate, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    return ConsulterUsersService;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-users/consulter-users-routing.module.ts":
/*!**********************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-users/consulter-users-routing.module.ts ***!
  \**********************************************************************************/
/*! exports provided: ConsulterUsersRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterUsersRoutingModule", function() { return ConsulterUsersRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _consulter_users_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./consulter-users.component */ "./src/app/demo/dashboard/consulter-users/consulter-users.component.ts");




var routes = [
    {
        path: '',
        component: _consulter_users_component__WEBPACK_IMPORTED_MODULE_3__["ConsulterUsersComponent"]
    }
];
var ConsulterUsersRoutingModule = /** @class */ (function () {
    function ConsulterUsersRoutingModule() {
    }
    ConsulterUsersRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], ConsulterUsersRoutingModule);
    return ConsulterUsersRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-users/consulter-users.component.scss":
/*!*******************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-users/consulter-users.component.scss ***!
  \*******************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("i {\n  color: black;\n  font-style: normal;\n  font-weight: bold;\n}\n\n.app-alert.alert {\n  color: black;\n}\n\nimg {\n  width: 25px;\n  cursor: pointer;\n}\n\n.row {\n  margin: 0px;\n}\n\n.alert-border {\n  border: solid lightgrey 1px;\n  border-radius: 10px;\n  padding: 2px;\n}\n\n.card.ng-star-inserted {\n  margin-bottom: 0px;\n}\n\n#arrow-down i {\n  left: 50%;\n  bottom: 20px;\n  font-size: 32px;\n  width: 32px;\n  height: 32px;\n  text-align: center;\n  margin-left: -16px;\n  /* animation */\n  position: relative;\n  -webkit-animation-name: downicon;\n          animation-name: downicon;\n  -webkit-animation-duration: 4s;\n          animation-duration: 4s;\n  -webkit-animation-iteration-count: infinite;\n          animation-iteration-count: infinite;\n  /* end animation */\n}\n\n#arrow-down i:hover,\n#arrow-down i:focus {\n  color: green;\n}\n\n@-webkit-keyframes downicon {\n  0% {\n    color: black;\n    top: 0px;\n  }\n  75% {\n    color: #f4c613;\n    top: 10px;\n  }\n  100% {\n    color: #f4c613;\n    top: 0px;\n  }\n}\n\n@keyframes downicon {\n  0% {\n    color: black;\n    top: 0px;\n  }\n  75% {\n    color: #f4c613;\n    top: 10px;\n  }\n  100% {\n    color: #f4c613;\n    top: 0px;\n  }\n}\n\n/* ===================== make div disaled ================ */\n\ndiv[disabled] {\n  pointer-events: none;\n  opacity: 0.6;\n  filter: alpha(opacity=50);\n  zoom: 1;\n  -ms-filter: \"progid:DXImageTransform.Microsoft.Alpha(Opacity=50)\";\n  -moz-opacity: 0.5;\n  -khtml-opacity: 0.5;\n}\n\n/* ===================== make div disaled ================ */\n\n#myTable {\n  border-collapse: separate;\n  border-spacing: 10px;\n  width: 100%;\n}\n\n.divsearch {\n  padding: 10px;\n  border-radius: 10px;\n}\n\n.search-bar {\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-align: center;\n          align-items: center;\n  gap: 10px;\n}\n\ninput[type=datetime-local] {\n  padding: 10px;\n  border: none;\n  border-radius: 4px;\n  background-color: #f5f5f5;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n  font-size: 14px;\n  outline: none;\n}\n\nbutton {\n  padding: 10px 20px;\n  background-color: #4caf50;\n  color: #fff;\n  border: none;\n  border-radius: 4px;\n  font-size: 14px;\n  cursor: pointer;\n  -webkit-transition: background-color 0.3s ease;\n  transition: background-color 0.3s ease;\n  outline: none;\n}\n\nbutton:hover {\n  background-color: #45a049;\n}\n\n/* Optional: Add hover and focus styles to input fields for better user experience */\n\ninput[type=datetime-local]:hover,\ninput[type=datetime-local]:focus {\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);\n  background-color: #ebebeb;\n}\n\n.loading-spinner {\n  width: 20px;\n  height: 20px;\n  border: 4px solid #f3f3f3;\n  border-top: 4px solid #138b41;\n  border-radius: 50%;\n  -webkit-animation: spin 1s linear infinite;\n          animation: spin 1s linear infinite;\n}\n\n@-webkit-keyframes spin {\n  0% {\n    -webkit-transform: rotate(0deg);\n            transform: rotate(0deg);\n  }\n  100% {\n    -webkit-transform: rotate(360deg);\n            transform: rotate(360deg);\n  }\n}\n\n@keyframes spin {\n  0% {\n    -webkit-transform: rotate(0deg);\n            transform: rotate(0deg);\n  }\n  100% {\n    -webkit-transform: rotate(360deg);\n            transform: rotate(360deg);\n  }\n}\n\n.switch {\n  position: relative;\n  display: inline-block;\n  width: 60px;\n  height: 34px;\n}\n\n.switch input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.slider {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #ccc;\n  -webkit-transition: 0.4s;\n  transition: 0.4s;\n}\n\n.slider:before {\n  position: absolute;\n  content: \"\";\n  height: 26px;\n  width: 26px;\n  left: 4px;\n  bottom: 4px;\n  background-color: white;\n  -webkit-transition: 0.4s;\n  transition: 0.4s;\n}\n\ninput:checked + .slider {\n  background-color: #2196F3;\n}\n\ninput:focus + .slider {\n  box-shadow: 0 0 1px #2196F3;\n}\n\ninput:checked + .slider:before {\n  -webkit-transform: translateX(26px);\n  transform: translateX(26px);\n}\n\n/* Rounded sliders */\n\n.slider.round {\n  border-radius: 34px;\n}\n\n.slider.round:before {\n  border-radius: 50%;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvY29uc3VsdGVyLXVzZXJzL2NvbnN1bHRlci11c2Vycy5jb21wb25lbnQuc2NzcyIsInNyYy9hcHAvZGVtby9kYXNoYm9hcmQvY29uc3VsdGVyLXVzZXJzL2NvbnN1bHRlci11c2Vycy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGlCQUFBO0FDQ0o7O0FER0k7RUFDSSxZQUFBO0FDQVI7O0FESUE7RUFDSSxXQUFBO0VBQ0EsZUFBQTtBQ0RKOztBRElBO0VBQ0ksV0FBQTtBQ0RKOztBRElBO0VBQ0ksMkJBQUE7RUFDQSxtQkFBQTtFQUNBLFlBQUE7QUNESjs7QURLSTtFQUNJLGtCQUFBO0FDRlI7O0FETUE7RUFFSSxTQUFBO0VBQ0EsWUFBQTtFQUVBLGVBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGtCQUFBO0VBQ0Esa0JBQUE7RUFFQSxjQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQ0FBQTtVQUFBLHdCQUFBO0VBQ0EsOEJBQUE7VUFBQSxzQkFBQTtFQUNBLDJDQUFBO1VBQUEsbUNBQUE7RUFDQSxrQkFBQTtBQ05KOztBRFNBOztFQUVJLFlBQUE7QUNOSjs7QURTQTtFQUNJO0lBR0ksWUFBQTtJQUNBLFFBQUE7RUNSTjtFRFVFO0lBQ0ksY0FBQTtJQUVBLFNBQUE7RUNUTjtFRFdFO0lBQ0ksY0FBQTtJQUVBLFFBQUE7RUNWTjtBQUNGOztBRE5BO0VBQ0k7SUFHSSxZQUFBO0lBQ0EsUUFBQTtFQ1JOO0VEVUU7SUFDSSxjQUFBO0lBRUEsU0FBQTtFQ1ROO0VEV0U7SUFDSSxjQUFBO0lBRUEsUUFBQTtFQ1ZOO0FBQ0Y7O0FEY0EsNERBQUE7O0FBRUE7RUFDSSxvQkFBQTtFQUNBLFlBQUE7RUFHQSx5QkFBQTtFQUNBLE9BQUE7RUFDQSxpRUFBQTtFQUNBLGlCQUFBO0VBQ0EsbUJBQUE7QUNmSjs7QURtQkEsNERBQUE7O0FBRUE7RUFDSSx5QkFBQTtFQUNBLG9CQUFBO0VBQ0EsV0FBQTtBQ2pCSjs7QUQ2QkE7RUFFSSxhQUFBO0VBQ0EsbUJBQUE7QUMzQko7O0FEZ0NBO0VBQ0Usb0JBQUE7RUFBQSxhQUFBO0VBQ0EseUJBQUE7VUFBQSxtQkFBQTtFQUNBLFNBQUE7QUM3QkY7O0FEZ0NBO0VBQ0UsYUFBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLHlCQUFBO0VBQ0Esd0NBQUE7RUFDQSxlQUFBO0VBQ0EsYUFBQTtBQzdCRjs7QURnQ0E7RUFDRSxrQkFBQTtFQUNBLHlCQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGVBQUE7RUFDQSxlQUFBO0VBQ0EsOENBQUE7RUFBQSxzQ0FBQTtFQUNBLGFBQUE7QUM3QkY7O0FEZ0NBO0VBQ0UseUJBQUE7QUM3QkY7O0FEZ0NBLG9GQUFBOztBQUNBOztFQUVFLHdDQUFBO0VBQ0EseUJBQUE7QUM3QkY7O0FEa0NFO0VBQ0UsV0FBQTtFQUNBLFlBQUE7RUFDQSx5QkFBQTtFQUNBLDZCQUFBO0VBQ0Esa0JBQUE7RUFDQSwwQ0FBQTtVQUFBLGtDQUFBO0FDL0JKOztBRGtDRTtFQUNFO0lBQ0UsK0JBQUE7WUFBQSx1QkFBQTtFQy9CSjtFRGlDRTtJQUNFLGlDQUFBO1lBQUEseUJBQUE7RUMvQko7QUFDRjs7QUR5QkU7RUFDRTtJQUNFLCtCQUFBO1lBQUEsdUJBQUE7RUMvQko7RURpQ0U7SUFDRSxpQ0FBQTtZQUFBLHlCQUFBO0VDL0JKO0FBQ0Y7O0FEcUNBO0VBQ0Usa0JBQUE7RUFDQSxxQkFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0FDbkNGOztBRHNDQTtFQUNFLFVBQUE7RUFDQSxRQUFBO0VBQ0EsU0FBQTtBQ25DRjs7QURzQ0E7RUFDRSxrQkFBQTtFQUNBLGVBQUE7RUFDQSxNQUFBO0VBQ0EsT0FBQTtFQUNBLFFBQUE7RUFDQSxTQUFBO0VBQ0Esc0JBQUE7RUFDQSx3QkFBQTtFQUNBLGdCQUFBO0FDbkNGOztBRHNDQTtFQUNFLGtCQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxXQUFBO0VBQ0EsU0FBQTtFQUNBLFdBQUE7RUFDQSx1QkFBQTtFQUNBLHdCQUFBO0VBQ0EsZ0JBQUE7QUNuQ0Y7O0FEc0NBO0VBQ0UseUJBQUE7QUNuQ0Y7O0FEc0NBO0VBQ0UsMkJBQUE7QUNuQ0Y7O0FEc0NBO0VBQ0UsbUNBQUE7RUFFQSwyQkFBQTtBQ25DRjs7QURzQ0Esb0JBQUE7O0FBQ0E7RUFDRSxtQkFBQTtBQ25DRjs7QURzQ0E7RUFDRSxrQkFBQTtBQ25DRiIsImZpbGUiOiJzcmMvYXBwL2RlbW8vZGFzaGJvYXJkL2NvbnN1bHRlci11c2Vycy9jb25zdWx0ZXItdXNlcnMuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJpIHtcbiAgICBjb2xvcjogYmxhY2s7XG4gICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuXG4uYXBwLWFsZXJ0IHtcbiAgICAmLmFsZXJ0IHtcbiAgICAgICAgY29sb3I6IGJsYWNrO1xuICAgIH1cbn1cblxuaW1nIHtcbiAgICB3aWR0aDogMjVweDtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5yb3cge1xuICAgIG1hcmdpbjogMHB4O1xufVxuXG4uYWxlcnQtYm9yZGVyIHtcbiAgICBib3JkZXI6IHNvbGlkIGxpZ2h0Z3JleSAxcHg7XG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgICBwYWRkaW5nOiAycHg7XG59XG5cbi5jYXJkIHtcbiAgICAmLm5nLXN0YXItaW5zZXJ0ZWQge1xuICAgICAgICBtYXJnaW4tYm90dG9tOiAwcHg7XG4gICAgfVxufVxuXG4jYXJyb3ctZG93biBpIHtcbiAgICAvL3Bvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBsZWZ0OiA1MCU7XG4gICAgYm90dG9tOiAyMHB4O1xuICAgIC8vY29sb3I6ICNmNGM2MTM7XG4gICAgZm9udC1zaXplOiAzMnB4O1xuICAgIHdpZHRoOiAzMnB4O1xuICAgIGhlaWdodDogMzJweDtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgbWFyZ2luLWxlZnQ6IC0xNnB4O1xuICAgIC8vKnotaW5kZXg6IDE7XG4gICAgLyogYW5pbWF0aW9uICovXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIGFuaW1hdGlvbi1uYW1lOiBkb3duaWNvbjtcbiAgICBhbmltYXRpb24tZHVyYXRpb246IDRzO1xuICAgIGFuaW1hdGlvbi1pdGVyYXRpb24tY291bnQ6IGluZmluaXRlO1xuICAgIC8qIGVuZCBhbmltYXRpb24gKi9cbn1cblxuI2Fycm93LWRvd24gaTpob3ZlcixcbiNhcnJvdy1kb3duIGk6Zm9jdXMge1xuICAgIGNvbG9yOiBncmVlbjtcbn1cblxuQGtleWZyYW1lcyBkb3duaWNvbiB7XG4gICAgMCUge1xuICAgICAgICAvL2JhY2tncm91bmQtY29sb3I6IGRhcmtzbGF0ZWdyZXk7XG4gICAgICAgIC8vbGVmdDogMHB4O1xuICAgICAgICBjb2xvcjogYmxhY2s7XG4gICAgICAgIHRvcDogMHB4O1xuICAgIH1cbiAgICA3NSUge1xuICAgICAgICBjb2xvcjogI2Y0YzYxMztcbiAgICAgICAgLy8gbGVmdDogMHB4O1xuICAgICAgICB0b3A6IDEwcHg7XG4gICAgfVxuICAgIDEwMCUge1xuICAgICAgICBjb2xvcjogI2Y0YzYxMztcbiAgICAgICAgLy8gbGVmdDogMHB4O1xuICAgICAgICB0b3A6IDBweDtcbiAgICB9XG59XG5cblxuLyogPT09PT09PT09PT09PT09PT09PT09IG1ha2UgZGl2IGRpc2FsZWQgPT09PT09PT09PT09PT09PSAqL1xuXG5kaXZbZGlzYWJsZWRdIHtcbiAgICBwb2ludGVyLWV2ZW50czogbm9uZTtcbiAgICBvcGFjaXR5OiAwLjY7XG4gICAgLy8gYmFja2dyb3VuZDogcmdiYSgyMDAsIDU0LCA1NCwgMC41KTtcbiAgICAvL2JhY2tncm91bmQtY29sb3I6IHllbGxvdztcbiAgICBmaWx0ZXI6IGFscGhhKG9wYWNpdHk9NTApO1xuICAgIHpvb206IDE7XG4gICAgLW1zLWZpbHRlcjogXCJwcm9naWQ6RFhJbWFnZVRyYW5zZm9ybS5NaWNyb3NvZnQuQWxwaGEoT3BhY2l0eT01MClcIjtcbiAgICAtbW96LW9wYWNpdHk6IDAuNTtcbiAgICAta2h0bWwtb3BhY2l0eTogMC41O1xufVxuXG5cbi8qID09PT09PT09PT09PT09PT09PT09PSBtYWtlIGRpdiBkaXNhbGVkID09PT09PT09PT09PT09PT0gKi9cblxuI215VGFibGUge1xuICAgIGJvcmRlci1jb2xsYXBzZTogc2VwYXJhdGU7XG4gICAgYm9yZGVyLXNwYWNpbmc6IDEwcHg7XG4gICAgd2lkdGg6IDEwMCU7XG4gIH1cbiAgXG4vLyAgICNteVRhYmxlIHRoLFxuLy8gICAjbXlUYWJsZSB0ZCB7XG4vLyAgICAgYm9yZGVyOiAgc29saWQgI2RkZDtcbi8vICAgICBwYWRkaW5nOiA4cHg7XG4vLyAgIH1cbiAgXG4vLyAgICNteVRhYmxlIHRoIHtcbi8vICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjJmMmYyO1xuLy8gICB9XG4uZGl2c2VhcmNoIHtcbiAgICAvLyBiYWNrZ3JvdW5kLWNvbG9yOiAjZjVmNWY1O1xuICAgIHBhZGRpbmc6IDEwcHg7XG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgICAvLyBib3gtc2hhZG93OiAwcHggMnB4IDRweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG4gIH1cbiAgXG4vLyBzZWFyY2ggYnkgZGF0ZVxuLnNlYXJjaC1iYXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDEwcHg7XG59XG5cbmlucHV0W3R5cGU9XCJkYXRldGltZS1sb2NhbFwiXSB7XG4gIHBhZGRpbmc6IDEwcHg7XG4gIGJvcmRlcjogbm9uZTtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjVmNWY1O1xuICBib3gtc2hhZG93OiAwIDJweCA0cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xuICBmb250LXNpemU6IDE0cHg7XG4gIG91dGxpbmU6IG5vbmU7XG59XG5cbmJ1dHRvbiB7XG4gIHBhZGRpbmc6IDEwcHggMjBweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzRjYWY1MDtcbiAgY29sb3I6ICNmZmY7XG4gIGJvcmRlcjogbm9uZTtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xuICBmb250LXNpemU6IDE0cHg7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2U7XG4gIG91dGxpbmU6IG5vbmU7XG59XG5cbmJ1dHRvbjpob3ZlciB7XG4gIGJhY2tncm91bmQtY29sb3I6ICM0NWEwNDk7XG59XG5cbi8qIE9wdGlvbmFsOiBBZGQgaG92ZXIgYW5kIGZvY3VzIHN0eWxlcyB0byBpbnB1dCBmaWVsZHMgZm9yIGJldHRlciB1c2VyIGV4cGVyaWVuY2UgKi9cbmlucHV0W3R5cGU9XCJkYXRldGltZS1sb2NhbFwiXTpob3ZlcixcbmlucHV0W3R5cGU9XCJkYXRldGltZS1sb2NhbFwiXTpmb2N1cyB7XG4gIGJveC1zaGFkb3c6IDAgMnB4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG4gIGJhY2tncm91bmQtY29sb3I6ICNlYmViZWI7XG59XG5cbi8vIGVuZCBzZWFyY2ggYnkgZGF0ZVxuLy8gTG9hZGluZyBzcGlubmVyXG4gIC5sb2FkaW5nLXNwaW5uZXIge1xuICAgIHdpZHRoOiAyMHB4O1xuICAgIGhlaWdodDogMjBweDtcbiAgICBib3JkZXI6IDRweCBzb2xpZCAjZjNmM2YzO1xuICAgIGJvcmRlci10b3A6IDRweCBzb2xpZCAjMTM4YjQxO1xuICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgICBhbmltYXRpb246IHNwaW4gMXMgbGluZWFyIGluZmluaXRlO1xuICB9XG4gIFxuICBAa2V5ZnJhbWVzIHNwaW4ge1xuICAgIDAlIHtcbiAgICAgIHRyYW5zZm9ybTogcm90YXRlKDBkZWcpO1xuICAgIH1cbiAgICAxMDAlIHtcbiAgICAgIHRyYW5zZm9ybTogcm90YXRlKDM2MGRlZyk7XG4gICAgfVxuICB9XG5cbi8vICAgU3dpdGNoIGJ1dHRvbnNcbi8vICBcblxuLnN3aXRjaCB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICB3aWR0aDogNjBweDtcbiAgaGVpZ2h0OiAzNHB4O1xufVxuXG4uc3dpdGNoIGlucHV0IHsgXG4gIG9wYWNpdHk6IDA7XG4gIHdpZHRoOiAwO1xuICBoZWlnaHQ6IDA7XG59XG5cbi5zbGlkZXIge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgdG9wOiAwO1xuICBsZWZ0OiAwO1xuICByaWdodDogMDtcbiAgYm90dG9tOiAwO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjY2NjO1xuICAtd2Via2l0LXRyYW5zaXRpb246IC40cztcbiAgdHJhbnNpdGlvbjogLjRzO1xufVxuXG4uc2xpZGVyOmJlZm9yZSB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgY29udGVudDogXCJcIjtcbiAgaGVpZ2h0OiAyNnB4O1xuICB3aWR0aDogMjZweDtcbiAgbGVmdDogNHB4O1xuICBib3R0b206IDRweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogd2hpdGU7XG4gIC13ZWJraXQtdHJhbnNpdGlvbjogLjRzO1xuICB0cmFuc2l0aW9uOiAuNHM7XG59XG5cbmlucHV0OmNoZWNrZWQgKyAuc2xpZGVyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzIxOTZGMztcbn1cblxuaW5wdXQ6Zm9jdXMgKyAuc2xpZGVyIHtcbiAgYm94LXNoYWRvdzogMCAwIDFweCAjMjE5NkYzO1xufVxuXG5pbnB1dDpjaGVja2VkICsgLnNsaWRlcjpiZWZvcmUge1xuICAtd2Via2l0LXRyYW5zZm9ybTogdHJhbnNsYXRlWCgyNnB4KTtcbiAgLW1zLXRyYW5zZm9ybTogdHJhbnNsYXRlWCgyNnB4KTtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDI2cHgpO1xufVxuXG4vKiBSb3VuZGVkIHNsaWRlcnMgKi9cbi5zbGlkZXIucm91bmQge1xuICBib3JkZXItcmFkaXVzOiAzNHB4O1xufVxuXG4uc2xpZGVyLnJvdW5kOmJlZm9yZSB7XG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcbn1cbiAgXG4gICIsImkge1xuICBjb2xvcjogYmxhY2s7XG4gIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG5cbi5hcHAtYWxlcnQuYWxlcnQge1xuICBjb2xvcjogYmxhY2s7XG59XG5cbmltZyB7XG4gIHdpZHRoOiAyNXB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5yb3cge1xuICBtYXJnaW46IDBweDtcbn1cblxuLmFsZXJ0LWJvcmRlciB7XG4gIGJvcmRlcjogc29saWQgbGlnaHRncmV5IDFweDtcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgcGFkZGluZzogMnB4O1xufVxuXG4uY2FyZC5uZy1zdGFyLWluc2VydGVkIHtcbiAgbWFyZ2luLWJvdHRvbTogMHB4O1xufVxuXG4jYXJyb3ctZG93biBpIHtcbiAgbGVmdDogNTAlO1xuICBib3R0b206IDIwcHg7XG4gIGZvbnQtc2l6ZTogMzJweDtcbiAgd2lkdGg6IDMycHg7XG4gIGhlaWdodDogMzJweDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBtYXJnaW4tbGVmdDogLTE2cHg7XG4gIC8qIGFuaW1hdGlvbiAqL1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIGFuaW1hdGlvbi1uYW1lOiBkb3duaWNvbjtcbiAgYW5pbWF0aW9uLWR1cmF0aW9uOiA0cztcbiAgYW5pbWF0aW9uLWl0ZXJhdGlvbi1jb3VudDogaW5maW5pdGU7XG4gIC8qIGVuZCBhbmltYXRpb24gKi9cbn1cblxuI2Fycm93LWRvd24gaTpob3ZlcixcbiNhcnJvdy1kb3duIGk6Zm9jdXMge1xuICBjb2xvcjogZ3JlZW47XG59XG5cbkBrZXlmcmFtZXMgZG93bmljb24ge1xuICAwJSB7XG4gICAgY29sb3I6IGJsYWNrO1xuICAgIHRvcDogMHB4O1xuICB9XG4gIDc1JSB7XG4gICAgY29sb3I6ICNmNGM2MTM7XG4gICAgdG9wOiAxMHB4O1xuICB9XG4gIDEwMCUge1xuICAgIGNvbG9yOiAjZjRjNjEzO1xuICAgIHRvcDogMHB4O1xuICB9XG59XG4vKiA9PT09PT09PT09PT09PT09PT09PT0gbWFrZSBkaXYgZGlzYWxlZCA9PT09PT09PT09PT09PT09ICovXG5kaXZbZGlzYWJsZWRdIHtcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG4gIG9wYWNpdHk6IDAuNjtcbiAgZmlsdGVyOiBhbHBoYShvcGFjaXR5PTUwKTtcbiAgem9vbTogMTtcbiAgLW1zLWZpbHRlcjogXCJwcm9naWQ6RFhJbWFnZVRyYW5zZm9ybS5NaWNyb3NvZnQuQWxwaGEoT3BhY2l0eT01MClcIjtcbiAgLW1vei1vcGFjaXR5OiAwLjU7XG4gIC1raHRtbC1vcGFjaXR5OiAwLjU7XG59XG5cbi8qID09PT09PT09PT09PT09PT09PT09PSBtYWtlIGRpdiBkaXNhbGVkID09PT09PT09PT09PT09PT0gKi9cbiNteVRhYmxlIHtcbiAgYm9yZGVyLWNvbGxhcHNlOiBzZXBhcmF0ZTtcbiAgYm9yZGVyLXNwYWNpbmc6IDEwcHg7XG4gIHdpZHRoOiAxMDAlO1xufVxuXG4uZGl2c2VhcmNoIHtcbiAgcGFkZGluZzogMTBweDtcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcbn1cblxuLnNlYXJjaC1iYXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDEwcHg7XG59XG5cbmlucHV0W3R5cGU9ZGF0ZXRpbWUtbG9jYWxdIHtcbiAgcGFkZGluZzogMTBweDtcbiAgYm9yZGVyOiBub25lO1xuICBib3JkZXItcmFkaXVzOiA0cHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmNWY1ZjU7XG4gIGJveC1zaGFkb3c6IDAgMnB4IDRweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG4gIGZvbnQtc2l6ZTogMTRweDtcbiAgb3V0bGluZTogbm9uZTtcbn1cblxuYnV0dG9uIHtcbiAgcGFkZGluZzogMTBweCAyMHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjNGNhZjUwO1xuICBjb2xvcjogI2ZmZjtcbiAgYm9yZGVyOiBub25lO1xuICBib3JkZXItcmFkaXVzOiA0cHg7XG4gIGZvbnQtc2l6ZTogMTRweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MgZWFzZTtcbiAgb3V0bGluZTogbm9uZTtcbn1cblxuYnV0dG9uOmhvdmVyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzQ1YTA0OTtcbn1cblxuLyogT3B0aW9uYWw6IEFkZCBob3ZlciBhbmQgZm9jdXMgc3R5bGVzIHRvIGlucHV0IGZpZWxkcyBmb3IgYmV0dGVyIHVzZXIgZXhwZXJpZW5jZSAqL1xuaW5wdXRbdHlwZT1kYXRldGltZS1sb2NhbF06aG92ZXIsXG5pbnB1dFt0eXBlPWRhdGV0aW1lLWxvY2FsXTpmb2N1cyB7XG4gIGJveC1zaGFkb3c6IDAgMnB4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG4gIGJhY2tncm91bmQtY29sb3I6ICNlYmViZWI7XG59XG5cbi5sb2FkaW5nLXNwaW5uZXIge1xuICB3aWR0aDogMjBweDtcbiAgaGVpZ2h0OiAyMHB4O1xuICBib3JkZXI6IDRweCBzb2xpZCAjZjNmM2YzO1xuICBib3JkZXItdG9wOiA0cHggc29saWQgIzEzOGI0MTtcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuICBhbmltYXRpb246IHNwaW4gMXMgbGluZWFyIGluZmluaXRlO1xufVxuXG5Aa2V5ZnJhbWVzIHNwaW4ge1xuICAwJSB7XG4gICAgdHJhbnNmb3JtOiByb3RhdGUoMGRlZyk7XG4gIH1cbiAgMTAwJSB7XG4gICAgdHJhbnNmb3JtOiByb3RhdGUoMzYwZGVnKTtcbiAgfVxufVxuLnN3aXRjaCB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICB3aWR0aDogNjBweDtcbiAgaGVpZ2h0OiAzNHB4O1xufVxuXG4uc3dpdGNoIGlucHV0IHtcbiAgb3BhY2l0eTogMDtcbiAgd2lkdGg6IDA7XG4gIGhlaWdodDogMDtcbn1cblxuLnNsaWRlciB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICB0b3A6IDA7XG4gIGxlZnQ6IDA7XG4gIHJpZ2h0OiAwO1xuICBib3R0b206IDA7XG4gIGJhY2tncm91bmQtY29sb3I6ICNjY2M7XG4gIC13ZWJraXQtdHJhbnNpdGlvbjogMC40cztcbiAgdHJhbnNpdGlvbjogMC40cztcbn1cblxuLnNsaWRlcjpiZWZvcmUge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIGNvbnRlbnQ6IFwiXCI7XG4gIGhlaWdodDogMjZweDtcbiAgd2lkdGg6IDI2cHg7XG4gIGxlZnQ6IDRweDtcbiAgYm90dG9tOiA0cHg7XG4gIGJhY2tncm91bmQtY29sb3I6IHdoaXRlO1xuICAtd2Via2l0LXRyYW5zaXRpb246IDAuNHM7XG4gIHRyYW5zaXRpb246IDAuNHM7XG59XG5cbmlucHV0OmNoZWNrZWQgKyAuc2xpZGVyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzIxOTZGMztcbn1cblxuaW5wdXQ6Zm9jdXMgKyAuc2xpZGVyIHtcbiAgYm94LXNoYWRvdzogMCAwIDFweCAjMjE5NkYzO1xufVxuXG5pbnB1dDpjaGVja2VkICsgLnNsaWRlcjpiZWZvcmUge1xuICAtd2Via2l0LXRyYW5zZm9ybTogdHJhbnNsYXRlWCgyNnB4KTtcbiAgLW1zLXRyYW5zZm9ybTogdHJhbnNsYXRlWCgyNnB4KTtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDI2cHgpO1xufVxuXG4vKiBSb3VuZGVkIHNsaWRlcnMgKi9cbi5zbGlkZXIucm91bmQge1xuICBib3JkZXItcmFkaXVzOiAzNHB4O1xufVxuXG4uc2xpZGVyLnJvdW5kOmJlZm9yZSB7XG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcbn0iXX0= */");

/***/ }),

/***/ "./src/app/demo/dashboard/consulter-users/consulter-users.component.ts":
/*!*****************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-users/consulter-users.component.ts ***!
  \*****************************************************************************/
/*! exports provided: ConsulterUsersComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterUsersComponent", function() { return ConsulterUsersComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var src_Models_User__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Models/User */ "./src/Models/User.ts");
/* harmony import */ var src_Models_Justification__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/Models/Justification */ "./src/Models/Justification.ts");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");
/* harmony import */ var _ConsulterUsersService__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./ConsulterUsersService */ "./src/app/demo/dashboard/consulter-users/ConsulterUsersService.ts");
/* harmony import */ var _consulter_demandes_Consulter_Demandes_Service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../consulter-demandes/Consulter-Demandes.Service */ "./src/app/demo/dashboard/consulter-demandes/Consulter-Demandes.Service.ts");
/* harmony import */ var _consulter_transactions_ConsulterTransactionServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../consulter-transactions/ConsulterTransactionServices */ "./src/app/demo/dashboard/consulter-transactions/ConsulterTransactionServices.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _consulter_claims_ClaimsService__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../consulter-claims/ClaimsService */ "./src/app/demo/dashboard/consulter-claims/ClaimsService.ts");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");
/* harmony import */ var _consulter_notifications_ConsulterNotificationService__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../consulter-notifications/ConsulterNotificationService */ "./src/app/demo/dashboard/consulter-notifications/ConsulterNotificationService.ts");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var src_Models_uindic__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! src/Models/uindic */ "./src/Models/uindic.ts");
/* harmony import */ var src_Models_uservice__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! src/Models/uservice */ "./src/Models/uservice.ts");
/* harmony import */ var src_Models_paiement__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! src/Models/paiement */ "./src/Models/paiement.ts");
/* harmony import */ var _consulter_ticket_ConsulterTicketService__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../consulter-ticket/ConsulterTicketService */ "./src/app/demo/dashboard/consulter-ticket/ConsulterTicketService.ts");
/* harmony import */ var src_Models_qrcode__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! src/Models/qrcode */ "./src/Models/qrcode.ts");
/* harmony import */ var _consulter_sms_ConsulterSMSService__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../consulter-sms/ConsulterSMSService */ "./src/app/demo/dashboard/consulter-sms/ConsulterSMSService.ts");
/* harmony import */ var src_Models_sms__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! src/Models/sms */ "./src/Models/sms.ts");




















var ConsulterUsersComponent = /** @class */ (function () {
    function ConsulterUsersComponent(http, titleService) {
        this.http = http;
        this.titleService = titleService;
        this.window = window;
        this.propertie = "";
        this.users = [];
        this.usersColor = [];
        this.exituser = false;
        this.nexituser = false;
        this.existeClaim = true;
        this.existeDemande = true;
        this.existeTrans = false;
        this.clickedUserIndex = -1;
        this.clickedUser = new src_Models_User__WEBPACK_IMPORTED_MODULE_2__["User"]();
        this.clickedUindic = new src_Models_uindic__WEBPACK_IMPORTED_MODULE_13__["Uindic"]();
        this.uindic = [];
        this.clickedUservice = new src_Models_uservice__WEBPACK_IMPORTED_MODULE_14__["Uservice"]();
        this.uservice = [];
        this.clickedPaiment = new src_Models_paiement__WEBPACK_IMPORTED_MODULE_15__["Paiement"]();
        this.clickedticket = new src_Models_qrcode__WEBPACK_IMPORTED_MODULE_17__["Qrcode"]();
        this.ticketDate = [];
        this.destinataire = "";
        this.smsDate = [];
        this.clickedSms = new src_Models_sms__WEBPACK_IMPORTED_MODULE_19__["Sms"]();
        this.smsdata = "";
        this.smslink = "";
        this.shortLink = "";
        this.userLastDemandes = [];
        this.userLastDemandesDate = [];
        this.userLastTransactions = [];
        this.userLastTransactionsDate = [];
        this.userLastNotifications = [];
        this.userLastNotificationsDate = [];
        this.userLastClaims = [];
        this.userLastPaiment = [];
        this.userLastDisplayTransactions = [];
        this.userLastDisplayTransactionsDate = [];
        this.userLastDisplayNotifications = [];
        this.demandeType = ["Approuvé", "Identité", "Portefeuille", "Agréé proche", "Voucher", "Service"];
        this.operationType = ["Paiement ", "Demande de Paiement", "Réception de Paiement", "Réception de Demande de Paiement", "Service", "Transfert", "Consommation"];
        this.operationType1 = ["Paiement ", "Demande de Paiement", "Réception de Paiement", "Réception de Demande de Paiement", "Service", "Transfert", "Consommation"];
        this.walletType = ["Without App", "Classique", "Pending Argent", "Argent", "Pending Or", "Or", "Pending Platinuim", "Platinuim"];
        this.claimsType = ["erreur de notification", "demande de paiment bloquée", "operation de paiement bloquée", "delai de la transaction", "echec agréé", "echec connection",
            "impossible d'accéder aux informations personnelles", "echec de reçu message de verification", "echec operation de transaction"];
        this.claimsStatus = ["non traitée", "traitée"];
        this.notificationType = ["Information", "Opération", "Systéme", "Utilisateur"];
        this.initTrans = false;
        this.initDems = false;
        this.initUsers = false;
        this.initClaims = false;
        this.initNotif = false;
        this.initPayment = false;
        this.initTickets = false;
        this.initSMS = false;
        this.adminGotTheRole = false;
        this.adminCanSeeDemandes = false;
        this.adminCanSeeTransactions = false;
        this.adminCanSeeNotifications = false;
        this.adminCanSeeClaims = false;
        this.ConsultationAvencer = false;
        this.updatedchosen = [];
        this.isSearching = false;
        this.etat = "";
        this.status = "";
        this.filteredTransactions = [];
        this.searchDate = '';
        this.clickedTicketIndex = -1;
        this.clickedticketQrcode = new src_Models_qrcode__WEBPACK_IMPORTED_MODULE_17__["Qrcode"]();
        this.ticketColor = [];
        this.ticket = [];
        this.initTicket = false;
        this.exitticket = false;
        this.nexitticket = false;
        this.showThirdDiv = true;
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_12__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_12__["RolesId"].Users_Consultation) !== -1) {
            this.adminGotTheRole = true;
            if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_12__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_12__["RolesId"].Trans_Consultation) !== -1) {
                this.adminCanSeeTransactions = true;
            }
            if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_12__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_12__["RolesId"].consulter_demandes) !== -1) {
                this.adminCanSeeDemandes = true;
            }
            if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_12__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_12__["RolesId"].Notif_Consultation) !== -1) {
                this.adminCanSeeNotifications = true;
            }
            if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_12__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_12__["RolesId"].Rec_Consultation) !== -1) {
                this.adminCanSeeClaims = true;
            }
            if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_12__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_12__["RolesId"].Avence_Consultation) !== -1) {
                this.ConsultationAvencer = true;
                //document.getElementById("arrow-down").disabled = true;
            }
        }
    }
    ConsulterUsersComponent.prototype.ngOnInit = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.titleService.setTitle("Consulter Les Utilisateurs");
                this.start = new Date();
                this.end = new Date();
                if (this.adminGotTheRole) {
                }
                return [2 /*return*/];
            });
        });
    };
    ConsulterUsersComponent.prototype.onStartChange = function (event) {
        this.start = new Date(event.target.value);
    };
    ConsulterUsersComponent.prototype.onEndChange = function (event) {
        this.end = new Date(event.target.value);
    };
    ConsulterUsersComponent.prototype.hoverOnUsers = function (userIndex) {
        if (userIndex !== this.clickedUserIndex)
            this.usersColor[userIndex] = "primary";
    };
    ConsulterUsersComponent.prototype.hoverOffUsers = function (userIndex) {
        if (userIndex === this.clickedUserIndex) {
            this.usersColor[userIndex] = "primary";
        }
        else {
            this.usersColor[userIndex] = "light";
        }
    };
    ConsulterUsersComponent.prototype.Search = function (search) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var res, users;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(search !== '')) return [3 /*break*/, 2];
                        this.usersColor.fill('light');
                        this.clickedUserIndex = -1;
                        this.users = [];
                        this.isSearching = true;
                        this.initUsers = true;
                        if (search.length == 8) {
                            search = "+222" + search;
                        }
                        else if (search.length == 11) {
                            search = "+" + search;
                        }
                        else {
                            search = search;
                        }
                        return [4 /*yield*/, _ConsulterUsersService__WEBPACK_IMPORTED_MODULE_5__["ConsulterUsersService"].searchUsers(this.http, search)];
                    case 1:
                        res = _a.sent();
                        if (res.users) {
                            this.exituser = true;
                            this.nexituser = false;
                            users = Object.values(res.users);
                            this.users = users;
                            // console.log("wiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii")
                            // console.log(this.uindic)
                        }
                        else {
                            this.exituser = false;
                            this.nexituser = true;
                        }
                        this.initUsers = false;
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.refreshTable = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var e_1, _a, _b, _c, element, result, e_1_1;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, 5, 6, 7]);
                        _b = tslib__WEBPACK_IMPORTED_MODULE_0__["__values"](this.updatedchosen.keys()), _c = _b.next();
                        _d.label = 1;
                    case 1:
                        if (!!_c.done) return [3 /*break*/, 4];
                        element = _c.value;
                        return [4 /*yield*/, _ConsulterUsersService__WEBPACK_IMPORTED_MODULE_5__["ConsulterUsersService"].updateUserServicechosen(this.http, this.clickedUser.id, this.updatedchosen[element], element)];
                    case 2:
                        result = _d.sent();
                        _d.label = 3;
                    case 3:
                        _c = _b.next();
                        return [3 /*break*/, 1];
                    case 4: return [3 /*break*/, 7];
                    case 5:
                        e_1_1 = _d.sent();
                        e_1 = { error: e_1_1 };
                        return [3 /*break*/, 7];
                    case 6:
                        try {
                            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                        }
                        finally { if (e_1) throw e_1.error; }
                        return [7 /*endfinally*/];
                    case 7:
                        this.updatedchosen = [];
                        location.reload();
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.enableSwitch = function (serviceIndex) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var btn;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                try {
                    this.updatedchosen[serviceIndex] = 2;
                    this.clickedUservice.chosen = 2;
                    btn = document.getElementById("myBtn");
                    if (btn.style.display === "none") {
                        btn.style.display = "block";
                    }
                }
                catch (error) {
                    console.log("heeeeeeeeeeeeeeeeeeeeeeeeeere is the enable error");
                    console.log(error);
                }
                return [2 /*return*/];
            });
        });
    };
    ConsulterUsersComponent.prototype.disableSwitch = function (serviceIndex) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var btn;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                try {
                    this.updatedchosen[serviceIndex] = 0;
                    this.clickedUservice.chosen = 0;
                    btn = document.getElementById("myBtn");
                    if (btn.style.display === "none") {
                        btn.style.display = "block";
                    }
                }
                catch (error) {
                    console.log("heeeeeeeeeeeeeeeeeeeeeeeeeere is the disable error");
                    console.log(error);
                }
                return [2 /*return*/];
            });
        });
    };
    ;
    ConsulterUsersComponent.prototype.searchDateTransaction = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var time1, time2, resulttransdate, userLastTransactionsDate, userLastDisplayTransactionsDate, e_2;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        this.userLastTransactionsDate = [];
                        this.userLastDisplayTransactionsDate = [];
                        time1 = Date.parse(this.start.toString());
                        time2 = Date.parse(this.end.toString());
                        return [4 /*yield*/, _ConsulterUsersService__WEBPACK_IMPORTED_MODULE_5__["ConsulterUsersService"].getTransactionsByDate(this.http, this.clickedUser.id, time1, time2)];
                    case 1:
                        resulttransdate = _a.sent();
                        userLastTransactionsDate = resulttransdate.transactions;
                        userLastDisplayTransactionsDate = resulttransdate.transactions;
                        this.userLastTransactionsDate = userLastTransactionsDate ? Object.values(userLastTransactionsDate) : [];
                        this.userLastDisplayTransactionsDate = userLastTransactionsDate ? Object.values(userLastTransactionsDate) : [];
                        this.showThirdDiv = false;
                        return [3 /*break*/, 3];
                    case 2:
                        e_2 = _a.sent();
                        console.log("here is the error");
                        console.log(e_2);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.searchDateDemande = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var time1, time2, resultdemandedate, userLastDemandesDate, e_3;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        this.userLastDemandesDate = [];
                        time1 = Date.parse(this.start.toString());
                        time2 = Date.parse(this.end.toString());
                        return [4 /*yield*/, _ConsulterUsersService__WEBPACK_IMPORTED_MODULE_5__["ConsulterUsersService"].getDemandesByDate(this.http, this.clickedUser.id, time1, time2)];
                    case 1:
                        resultdemandedate = _a.sent();
                        userLastDemandesDate = resultdemandedate.demandes;
                        // let userLastDisplayTransactionsDate = resultdemandedate.transactions;
                        this.userLastDemandesDate = userLastDemandesDate ? Object.values(userLastDemandesDate) : [];
                        // this.userLastDisplayTransactionsDate = userLastDemandesDate ? Object.values(userLastDemandesDate) : [];
                        this.showThirdDiv = false;
                        return [3 /*break*/, 3];
                    case 2:
                        e_3 = _a.sent();
                        console.log("here is the error");
                        console.log(e_3);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.searchDateNotification = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var time1, time2, resultnotificationdate, userLastNotificationsDate, e_4;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        this.userLastNotificationsDate = [];
                        time1 = Date.parse(this.start.toString());
                        time2 = Date.parse(this.end.toString());
                        return [4 /*yield*/, _ConsulterUsersService__WEBPACK_IMPORTED_MODULE_5__["ConsulterUsersService"].getNotificationsByDate(this.http, this.clickedUser.id, time1, time2)];
                    case 1:
                        resultnotificationdate = _a.sent();
                        userLastNotificationsDate = resultnotificationdate.notifications;
                        // let userLastDisplayTransactionsDate = resultdemandedate.transactions;
                        this.userLastNotificationsDate = userLastNotificationsDate ? Object.values(userLastNotificationsDate) : [];
                        // this.userLastDisplayTransactionsDate = userLastDemandesDate ? Object.values(userLastDemandesDate) : [];
                        this.showThirdDiv = false;
                        console.log("les notiiiiiiiiiiiiiiiiiifications");
                        console.log(userLastNotificationsDate);
                        return [3 /*break*/, 3];
                    case 2:
                        e_4 = _a.sent();
                        console.log("here is the error");
                        console.log(e_4);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.initializeTransactions = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result, userLastTransactions, userLastDisplayTransactions, i;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.initTrans = true;
                        if (!(this.clickedUserIndex != -1)) return [3 /*break*/, 2];
                        this.userLastTransactions = [];
                        this.userLastDisplayTransactions = [];
                        return [4 /*yield*/, _ConsulterUsersService__WEBPACK_IMPORTED_MODULE_5__["ConsulterUsersService"].getTransactionsByUserId(this.http, this.clickedUser.id)];
                    case 1:
                        result = _a.sent();
                        userLastTransactions = result.transactions;
                        userLastDisplayTransactions = result.displayTransactions;
                        console.log("traaaaaaaaaaaaaaaaaaaaaaaaaaaaaaansaction de la dernière heure");
                        console.log(userLastTransactions);
                        userLastTransactions = (userLastTransactions ? Object.values(userLastTransactions) : []);
                        if (userLastTransactions.length != 0) {
                            this.existeTrans = true;
                        }
                        else {
                            this.existeTrans = false;
                        }
                        userLastDisplayTransactions = (userLastDisplayTransactions ? Object.values(userLastDisplayTransactions) : []);
                        i = 0;
                        while (i < userLastTransactions.length) {
                            this.userLastTransactions[this.userLastTransactions.length] = userLastTransactions[userLastTransactions.length - i - 1];
                            this.userLastDisplayTransactions[this.userLastDisplayTransactions.length] = userLastDisplayTransactions[userLastDisplayTransactions.length - i - 1];
                            i++;
                        }
                        _a.label = 2;
                    case 2:
                        this.initTrans = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.userClicked = function (userIndex) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var search, res1, indicateur, res2, service, i, e_5, e_6;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 7, , 8]);
                        if (!(this.clickedUserIndex !== userIndex)) return [3 /*break*/, 6];
                        this.clickedUser = this.users[userIndex];
                        search = this.clickedUser.id;
                        // Start indicators of users
                        this.uindic = [];
                        return [4 /*yield*/, _ConsulterUsersService__WEBPACK_IMPORTED_MODULE_5__["ConsulterUsersService"].getUserIndicator(this.http, search)];
                    case 1:
                        res1 = _a.sent();
                        if (res1.indicateurs != null) {
                            indicateur = Object.values(res1.indicateurs);
                            this.uindic = indicateur;
                            this.clickedUindic = this.uindic[0];
                        }
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        this.uservice = [];
                        return [4 /*yield*/, _ConsulterUsersService__WEBPACK_IMPORTED_MODULE_5__["ConsulterUsersService"].getUserService(this.http, search)];
                    case 3:
                        res2 = _a.sent();
                        service = Object.values(res2.services);
                        this.uservice = service;
                        for (i = 0; i < this.uservice.length; i++) {
                            this.clickedUservice = this.uservice[i];
                        }
                        return [3 /*break*/, 5];
                    case 4:
                        e_5 = _a.sent();
                        console.log('lmouchkiiiiiiiiiiiiiiiiiiiiiiiiiile houn');
                        console.log(e_5);
                        return [3 /*break*/, 5];
                    case 5:
                        // End services of users
                        this.usersColor.fill('light');
                        this.clickedUserIndex = userIndex;
                        this.usersColor[userIndex] = "primary";
                        this.initializeDemandes();
                        this.initializeTransactions();
                        //  this.initializePayments()
                        this.initialiazeClaims();
                        this.initializeNotifications();
                        _a.label = 6;
                    case 6: return [3 /*break*/, 8];
                    case 7:
                        e_6 = _a.sent();
                        console.log('heeeeeeeeeeeeeeeeeeeeere 1');
                        console.log(e_6);
                        return [3 /*break*/, 8];
                    case 8: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.initialiazeClaims = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        console.log("useeeer  " + this.clickedUser.id);
                        this.initClaims = true;
                        if (!(this.clickedUserIndex != -1)) return [3 /*break*/, 2];
                        this.userLastClaims = [];
                        return [4 /*yield*/, _ConsulterUsersService__WEBPACK_IMPORTED_MODULE_5__["ConsulterUsersService"].getClaimsByUserId(this.http, this.clickedUser.id)];
                    case 1:
                        result = _a.sent();
                        this.userLastClaims = (result.claims ? Object.values(result.claims) : []);
                        //console.log(this.userLastClaims.length)
                        if (this.userLastClaims.length != 0) {
                            this.existeClaim = true;
                        }
                        else {
                            this.existeClaim = false;
                        }
                        _a.label = 2;
                    case 2:
                        this.initClaims = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.initializePayments = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var time1, time2, result, userLastPaimentba, userLastPaimentma, userLastPaimentclick;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.initPayment = true;
                        if (!(this.clickedUserIndex != -1)) return [3 /*break*/, 2];
                        this.userLastPaiment = [];
                        time1 = Date.parse(this.start.toString());
                        time2 = Date.parse(this.end.toString());
                        return [4 /*yield*/, _ConsulterUsersService__WEBPACK_IMPORTED_MODULE_5__["ConsulterUsersService"].getPaiementUserByDate(this.http, this.clickedUser.id, time1, time2)];
                    case 1:
                        result = _a.sent();
                        userLastPaimentba = result.paiementba ? Object.values(result.paiementba) : [];
                        userLastPaimentma = result.paiementma ? Object.values(result.paiementma) : [];
                        userLastPaimentclick = result.paiementclick ? Object.values(result.paiementclick) : [];
                        this.userLastPaiment = userLastPaimentba.concat(userLastPaimentma, userLastPaimentclick);
                        console.log("leeeeen " + this.userLastPaiment.length);
                        if (this.userLastPaiment.length != 0) {
                            this.existeClaim = true;
                        }
                        else {
                            this.existeClaim = false;
                        }
                        _a.label = 2;
                    case 2:
                        this.initPayment = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.initializeTickets = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var time1, time2, result, userLastPaimentba, userLastPaimentma, userLastPaimentclick;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.initTickets = true;
                        if (!(this.clickedUserIndex != -1)) return [3 /*break*/, 2];
                        this.userLastPaiment = [];
                        time1 = Date.parse(this.start.toString());
                        time2 = Date.parse(this.end.toString());
                        console.log("phone number " + this.clickedUser.phoneNumber.substring(4));
                        return [4 /*yield*/, _consulter_ticket_ConsulterTicketService__WEBPACK_IMPORTED_MODULE_16__["ConsulterTicketService"].getTicketByDate(this.http, time1, time2, this.clickedUser.phoneNumber.substring(4))];
                    case 1:
                        result = _a.sent();
                        userLastPaimentba = result.paiementba ? Object.values(result.paiementba) : [];
                        userLastPaimentma = result.paiementma ? Object.values(result.paiementma) : [];
                        userLastPaimentclick = result.paiementclick ? Object.values(result.paiementclick) : [];
                        this.userLastPaiment = userLastPaimentba.concat(userLastPaimentma, userLastPaimentclick);
                        console.log("leeeeen " + this.userLastPaiment.length);
                        if (this.userLastPaiment.length != 0) {
                            this.existeClaim = true;
                        }
                        else {
                            this.existeClaim = false;
                        }
                        _a.label = 2;
                    case 2:
                        this.initTickets = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.searchDateTicket = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var time1, time2, resultticketdate, ticketDate, i, time00, date, e_7;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        this.ticketDate = [];
                        time1 = Date.parse(this.start.toString());
                        time2 = Date.parse(this.end.toString());
                        return [4 /*yield*/, _consulter_ticket_ConsulterTicketService__WEBPACK_IMPORTED_MODULE_16__["ConsulterTicketService"].getTicketByDate(this.http, time1, time2, this.clickedUser.phoneNumber.substring(4))];
                    case 1:
                        resultticketdate = _a.sent();
                        ticketDate = resultticketdate.ticket;
                        this.ticketDate = ticketDate ? Object.values(ticketDate) : [];
                        for (i = 0; i < this.ticketDate.length; i++) {
                            time00 = this.ticketDate[i].created;
                            date = new Date(time00);
                            this.ticketDate[i].date1 = date.toLocaleString();
                        }
                        this.showThirdDiv = false;
                        console.log(this.ticketDate.length);
                        console.log("iiiiiiiiiiiiiiiiii");
                        console.log(ticketDate);
                        console.log(time1);
                        console.log(time2);
                        return [3 /*break*/, 3];
                    case 2:
                        e_7 = _a.sent();
                        console.log("here is the error");
                        console.log(e_7);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.phoneNumberIsService = function (phoneNumber) {
        if (phoneNumber)
            return Number.parseInt(phoneNumber.substr(4, phoneNumber.length)).toString().length >= 8;
        return false;
    };
    ConsulterUsersComponent.prototype.showTransDetails = function (index) {
        _consulter_transactions_ConsulterTransactionServices__WEBPACK_IMPORTED_MODULE_7__["ConsulterTransactionsService"].setTransaction(this.userLastTransactions[index], this.userLastDisplayTransactions[index]);
    };
    ConsulterUsersComponent.prototype.showPaymntDetails = function (index) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        console.log("pay");
                        this.clickedPaiment = this.userLastPaiment[index];
                        return [4 /*yield*/, _ConsulterUsersService__WEBPACK_IMPORTED_MODULE_5__["ConsulterUsersService"].GetShortlinkbyIdTrans(this.http, this.clickedPaiment.idT.slice(0, -1) + "3")];
                    case 1:
                        result = _a.sent();
                        console.log("reeeeeeees " + result.shortLink);
                        this.shortLink = result.shortLink;
                        if (this.clickedPaiment.status == 0) {
                            this.status = "OK";
                            this.etat = "En attente, source inconnue";
                        }
                        else if (this.clickedPaiment.status == 1) {
                            this.status = "OK";
                            this.etat = "Sauvegardé";
                        }
                        else if (this.clickedPaiment.status == 2) {
                            this.status = "Annulé";
                            this.etat = "Non récupéré";
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.showTicketDetails = function (index) {
        this.clickedticket = this.ticketDate[index];
        console.log("clicked ticket " + this.clickedticket.idTrans);
        if (this.clickedticket.destinataire.length == 11) {
            this.destinataire = "+" + this.clickedticket.destinataire;
        }
        else {
            this.destinataire = this.clickedticket.destinataire;
        }
        if (this.clickedticket.validite == 9999) {
            this.validite = "illimité";
        }
        else if (this.clickedticket.validite <= 0) {
            this.validite = "Expiré";
        }
        else {
            this.validite = "" + this.clickedticket.validite;
        }
        if (this.clickedticket.montant == 5) {
            this.StatusQr = "Unitaire";
        }
        else if (this.clickedticket.montant == 50) {
            this.StatusQr = "Pack 15 jour";
        }
        else if (this.clickedticket.montant == 100) {
            this.StatusQr = "Pack 1 mois";
        }
        else if (this.clickedticket.montant == 200) {
            this.StatusQr = "Pack 2 mois";
        }
        else if (this.clickedticket.montant == 300) {
            this.StatusQr = "Pack 3 mois";
        }
        else if (this.clickedticket.montant == 400) {
            this.StatusQr = "Pack 4 mois";
        }
        else if (this.clickedticket.montant == 500) {
            this.StatusQr = "Pack 5 mois";
        }
        else if (this.clickedticket.montant == 600) {
            this.StatusQr = "Pack 6 mois";
        }
        else if (this.clickedticket.montant == 700) {
            this.StatusQr = "Pack 7 mois";
        }
        else if (this.clickedticket.montant == 800) {
            this.StatusQr = "Pack 8 mois";
        }
        else if (this.clickedticket.montant == 900) {
            this.StatusQr = "Pack 9 mois";
        }
        else if (this.clickedticket.montant == 1000) {
            this.StatusQr = "Pack 1 ans";
        }
        else {
            this.StatusQr = "Indeterminé";
        }
    };
    ConsulterUsersComponent.prototype.showTransDetails1 = function (index) {
        try {
            _consulter_transactions_ConsulterTransactionServices__WEBPACK_IMPORTED_MODULE_7__["ConsulterTransactionsService"].setTransaction(this.userLastTransactionsDate[index], this.userLastDisplayTransactionsDate[index]);
        }
        catch (error) {
            console.log("here is the transactions details display error");
            console.log(error);
        }
    };
    ConsulterUsersComponent.prototype.showClaimDetails = function (index) {
        _consulter_claims_ClaimsService__WEBPACK_IMPORTED_MODULE_9__["ClaimService"].setClaim(this.userLastClaims[index]);
    };
    ConsulterUsersComponent.prototype.initializeDemandes = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.initDems = true;
                        if (!(this.clickedUserIndex != -1)) return [3 /*break*/, 2];
                        this.userLastDemandes = [];
                        return [4 /*yield*/, _ConsulterUsersService__WEBPACK_IMPORTED_MODULE_5__["ConsulterUsersService"].getDemandesByUserId(this.http, this.clickedUser.id)];
                    case 1:
                        result = (_a.sent());
                        this.userLastDemandes = result.demandes;
                        console.log("les demandes ********************");
                        console.log(this.userLastDemandes);
                        if (this.userLastDemandes.length != 0) {
                            this.existeDemande = true;
                        }
                        else {
                            this.existeDemande = false;
                        }
                        _a.label = 2;
                    case 2:
                        this.initDems = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.showDemandeDetails = function (index) {
        if (this.userLastDemandes[index].typeDemande == 1 || this.userLastDemandes[index].typeDemande == 2 || this.userLastDemandes[index].typeDemande == 0) {
            // DemandeDetails.show()
            _consulter_demandes_Consulter_Demandes_Service__WEBPACK_IMPORTED_MODULE_6__["ConsulterDemandesServices"].setDemande(this.userLastDemandes[index], index, true);
        }
    };
    ConsulterUsersComponent.prototype.showDemandeDetails1 = function (index) {
        console.log("detail demande clickeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeed");
        if (this.userLastDemandesDate[index].typeDemande == 1 || this.userLastDemandesDate[index].typeDemande == 2 || this.userLastDemandesDate[index].typeDemande == 0) {
            // DemandeDetails.show()
            _consulter_demandes_Consulter_Demandes_Service__WEBPACK_IMPORTED_MODULE_6__["ConsulterDemandesServices"].setDemande(this.userLastDemandesDate[index], index, true);
        }
    };
    ConsulterUsersComponent.prototype.showNotifDetails = function (notifIndex) {
        _consulter_notifications_ConsulterNotificationService__WEBPACK_IMPORTED_MODULE_11__["ConsulterNotificationService"].setNotification(this.userLastNotifications[notifIndex]);
    };
    ConsulterUsersComponent.prototype.showNotifDetails1 = function (notifIndex) {
        _consulter_notifications_ConsulterNotificationService__WEBPACK_IMPORTED_MODULE_11__["ConsulterNotificationService"].setNotification(this.userLastNotificationsDate[notifIndex]);
    };
    ConsulterUsersComponent.prototype.initializeNotifications = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.userLastNotifications = [];
                        if (!(this.clickedUserIndex != -1)) return [3 /*break*/, 2];
                        this.initNotif = true;
                        return [4 /*yield*/, _ConsulterUsersService__WEBPACK_IMPORTED_MODULE_5__["ConsulterUsersService"].getNotificationsByUserId(this.http, this.clickedUser.id)];
                    case 1:
                        result = _a.sent();
                        if (result.status) {
                            this.userLastNotifications = result.notifications ? Object.values(result.notifications) : [];
                        }
                        _a.label = 2;
                    case 2:
                        this.initNotif = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.ngAfterViewInit = function () { };
    ConsulterUsersComponent.prototype.timestampToDate = function (timestamp) {
        var date = new Date(timestamp);
        return this.valueOf(date.getDate()) + "/" + this.valueOf(date.getMonth().valueOf() + 1) + "/" + date.getFullYear() + " - " + this.valueOf(date.getHours()) + ":" + this.valueOf(date.getMinutes()) + ":" + this.valueOf(date.getSeconds());
    };
    ConsulterUsersComponent.prototype.valueOf = function (i) {
        if (i < 10) {
            return "0" + i;
        }
        return i.toString();
    };
    ConsulterUsersComponent.prototype.justifying = function (propertie, justificationModal, justification, justifyingImage) {
        if (justifyingImage.src.indexOf("showInfo.png") !== -1) {
            justification.value = "";
            justificationModal.show();
            this.propertie = propertie;
            this.justifyingImage = justifyingImage;
        }
    };
    ConsulterUsersComponent.prototype.justify = function (justificationModal, justify) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var justification, _a;
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!(justify.value !== "")) return [3 /*break*/, 2];
                        justificationModal.hide();
                        justification = new src_Models_Justification__WEBPACK_IMPORTED_MODULE_3__["Justification"]();
                        _a = justification;
                        return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_4__["Service"].getIPAddress(this.http)];
                    case 1:
                        _a.ipAdresse = _b.sent();
                        justification.description = justify.value;
                        justification.interface = "Les Utilisateurs";
                        justification.fromCollection = "users";
                        justification.description = "Voir une donnée cachée";
                        justification.justification = justify.value;
                        justification.type = "Justification";
                        justification.object.id = this.users[this.clickedUserIndex].id;
                        justification.object.attribute = this.propertie;
                        this.justifyingImage.src = "assets/images/loading.gif";
                        src_Services_Service__WEBPACK_IMPORTED_MODULE_4__["Service"].sendJustification(this.http, justification).then(function (result) { return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](_this, void 0, void 0, function () {
                            var res;
                            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        if (!result.status) return [3 /*break*/, 2];
                                        return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_4__["Service"].getHiddenData(this.http, {
                                                database: "users",
                                                ref: "users",
                                                children: [this.clickedUser.id],
                                                value: this.propertie
                                            })];
                                    case 1:
                                        res = _a.sent();
                                        if (res.status) {
                                            this.users[this.clickedUserIndex][this.propertie] = res.data;
                                            this.justifyingImage.remove();
                                        }
                                        else {
                                            this.justifyingImage.src = "assets/images/showInfo.png";
                                        }
                                        _a.label = 2;
                                    case 2: return [2 /*return*/];
                                }
                            });
                        }); }).catch(function () {
                            _this.justifyingImage.src = "assets/images/showInfo.png";
                        });
                        _b.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.prototype.endSearch = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.isSearching = false;
                this.exituser = false;
                this.nexituser = false;
                this.clickedUserIndex = -1;
                this.usersColor.fill('light');
                //@ts-ignore
                document.getElementById("m-search").value = "";
                document.getElementById("no-search").setAttribute("hidden", "true");
                return [2 /*return*/];
            });
        });
    };
    ConsulterUsersComponent.prototype.MoreNotif = function () {
        alert("hello");
        console.log("arrow is cliiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiicked");
    };
    ConsulterUsersComponent.prototype.smsClicked = function (smsIndex) {
        this.clickedSms = this.smsDate[smsIndex];
        var message = this.clickedSms.msg;
        var datasms = message.split("lien: ");
        this.smslink = datasms[1];
        this.smsdata = datasms[0];
    };
    ConsulterUsersComponent.prototype.searchDateSMS = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var time1, time2, resultsmsdate, smsDate, i, time00, time11, date, e_8;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        this.initSMS = true;
                        this.smsDate = [];
                        time1 = Date.parse(this.start.toString());
                        time2 = Date.parse(this.end.toString());
                        return [4 /*yield*/, _consulter_sms_ConsulterSMSService__WEBPACK_IMPORTED_MODULE_18__["ConsulterSMSService"].getSMSByDate(this.http, time1, time2, this.clickedUser.phoneNumber.substring(4))];
                    case 1:
                        resultsmsdate = _a.sent();
                        smsDate = resultsmsdate.sms;
                        this.smsDate = smsDate ? Object.values(smsDate) : [];
                        for (i = 0; i < this.smsDate.length; i++) {
                            time00 = this.smsDate[i].id;
                            time11 = Number(time00.substring(0, time00.length - 11));
                            date = new Date(time11);
                            this.smsDate[i].date = date.toLocaleString();
                        }
                        this.showThirdDiv = false;
                        console.log(this.smsDate.length);
                        console.log("iiiiiiiiiiii");
                        console.log(smsDate);
                        console.log(time1);
                        console.log(time2);
                        this.initSMS = false;
                        return [3 /*break*/, 3];
                    case 2:
                        e_8 = _a.sent();
                        console.log("here is the error");
                        console.log(e_8);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterUsersComponent.ctorParameters = function () { return [
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_8__["HttpClient"] },
        { type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_10__["Title"] }
    ]; };
    ConsulterUsersComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-consulter-users',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./consulter-users.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-users/consulter-users.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./consulter-users.component.scss */ "./src/app/demo/dashboard/consulter-users/consulter-users.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_8__["HttpClient"],
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_10__["Title"]])
    ], ConsulterUsersComponent);
    return ConsulterUsersComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-users/consulter-users.module.ts":
/*!**************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-users/consulter-users.module.ts ***!
  \**************************************************************************/
/*! exports provided: ConsulterUsersModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterUsersModule", function() { return ConsulterUsersModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var angular_webstorage_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! angular-webstorage-service */ "./node_modules/angular-webstorage-service/bundles/angular-webstorage-service.es5.js");
/* harmony import */ var _consulter_users_routing_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./consulter-users-routing.module */ "./src/app/demo/dashboard/consulter-users/consulter-users-routing.module.ts");
/* harmony import */ var _consulter_users_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./consulter-users.component */ "./src/app/demo/dashboard/consulter-users/consulter-users.component.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _angular_fire_functions__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/fire/functions */ "./node_modules/@angular/fire/functions/index.js");
/* harmony import */ var _consulter_transactions_consulter_transactions_module__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../consulter-transactions/consulter-transactions.module */ "./src/app/demo/dashboard/consulter-transactions/consulter-transactions.module.ts");
/* harmony import */ var _consulter_demandes_details_demande_details_demande_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../consulter-demandes/details-demande/details-demande.module */ "./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.module.ts");
/* harmony import */ var _consulter_claims_claim_details_claim_details_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../consulter-claims/claim-details/claim-details.module */ "./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.module.ts");
/* harmony import */ var _consulter_notifications_consulter_notifications_module__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../consulter-notifications/consulter-notifications.module */ "./src/app/demo/dashboard/consulter-notifications/consulter-notifications.module.ts");















var ConsulterUsersModule = /** @class */ (function () {
    function ConsulterUsersModule() {
    }
    ConsulterUsersModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _consulter_users_routing_module__WEBPACK_IMPORTED_MODULE_7__["ConsulterUsersRoutingModule"],
                _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__["SharedModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ReactiveFormsModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbProgressbarModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbTabsetModule"],
                angular_webstorage_service__WEBPACK_IMPORTED_MODULE_6__["StorageServiceModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbCollapseModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbAccordionModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_9__["HttpClientModule"],
                _angular_fire_functions__WEBPACK_IMPORTED_MODULE_10__["AngularFireFunctionsModule"],
                _consulter_transactions_consulter_transactions_module__WEBPACK_IMPORTED_MODULE_11__["ConsulterTransactionsModule"],
                _consulter_demandes_details_demande_details_demande_module__WEBPACK_IMPORTED_MODULE_12__["DetailsDemandeModule"],
                _consulter_claims_claim_details_claim_details_module__WEBPACK_IMPORTED_MODULE_13__["ClaimDetailsModule"],
                _consulter_notifications_consulter_notifications_module__WEBPACK_IMPORTED_MODULE_14__["ConsultNotificationsModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbButtonsModule"], _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbPaginationModule"],
            ],
            declarations: [
                _consulter_users_component__WEBPACK_IMPORTED_MODULE_8__["ConsulterUsersComponent"],
            ],
            providers: [],
        })
    ], ConsulterUsersModule);
    return ConsulterUsersModule;
}());



/***/ })

}]);
//# sourceMappingURL=consulter-users-consulter-users-module.js.map