(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["consulter-paiementErr-consulter-paiement-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement.component.html":
/*!******************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement.component.html ***!
  \******************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("\n\n\n<div *ngIf=\"!adminGotTheRole\" class=\"col-sm-12\">\n    <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\">\n        <h3>Vous ne posséde pas la permission de consulter les paiements!<br> Veuillez contacter votre administrateur pour cette permission</h3>\n    </app-alert>\n</div>\n\n<div *ngIf=\"adminGotTheRole\" class=\"row\" style=\"margin-left: -15px;\">\n    <div class=\"col-sm-12 m-b-15\">\n        <div class=\"col-lg-12\">\n            <input type=\"text\" id=\"newsearch\" class=\"form-control\" #searchInput placeholder=\"Chercher un payment par le canal\" autocomplete=\"off\" (click)=\"myFunction()\" (keyup)=\"filterFunction()\" value=\"{{ValueCalim}}\">\n    \n            <div class=\"dropdown\" style=\"margin-left: -1%;\">\n    \n                <!--\n            <input type=\"text\" placeholder=\"Search..\" id=\"newsearch\" style=\"width: 1020px;\" (click)=\"myFunction()\" (keyup)=\"filterFunction()\" value=\"{{PhoneUser}}\">\n        -->\n    \n                <div id=\"myDropdown\" class=\"dropdown-content\" style=\"width: 400px;\">\n    \n    \n                    <perfect-scrollbar style=\"min-height: 10px;max-height: 280px;\">\n    \n                        <dl *ngFor=\"let ClaimType of claimsType;let claimidex=index\">\n    \n    \n    \n                            <dt style=\"padding-left: 2%;\" id=\"liste\" (click)=\"getPaymentBytype(claimidex)\" >{{ClaimType}}</dt>\n    \n                        </dl>\n    \n                    </perfect-scrollbar>\n    \n    \n                </div>\n            </div>\n        </div>\n        <div *ngIf=\"nexitpaiement\">\n            <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\" id=\"no-search\">\n                <h6>Aucun résultat trouvé</h6>\n            </app-alert>\n        </div>\n\n\n\n    </div>\n\n    <div class=\"col-md-4\" *ngIf=\"exitpaiement\">\n        <app-card [options]=\"false\" cardTitle=\"Liste des Paiement\">\n\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-350)+'px'\" [style.min-height]=\"(window.innerHeight-350)+'px'\">\n                \n                <div class=\"search-bar\">\n                    <input type=\"text\" id=\"newsearch\" class=\"form-control\" #number placeholder=\"Id de l'operation\" autocomplete=\"off\"  value=\"{{ValueCalim}}\">\n                      <input type=\"datetime-local\"  [(ngModel)]=\"start\" placeholder=\"Start Date\" (ngChange)=\"onStartChange($event)\">\n                  \n                      <input type=\"datetime-local\" [(ngModel)]=\"end\" placeholder=\"End Date\" (ngChange)=\"onEndChange($event)\">\n                  \n                      <button class=\"search-button\" (click)=\"searchDatePaiment(number.value)\">Search</button>\n                <br>\n\n\n\n\n\n  <div class=\"text-center\" *ngIf=\"initPaiement\">\n                    <div class=\"spinner-border\" role=\"status\">\n                        <span class=\"sr-only\">Loading...</span>\n                    </div>\n                </div>\n\n                    <div class=\"row\" id=\"som\">\n                      <p>Total des tickets \t&nbsp; </p>\n                       <p>   {{somme}}</p>\n                      </div>\n                  </div>\n                  \n                <ng-container *ngFor=\"let paiement of paiement;let paiementIndex=index\" >\n                    <app-alert style=\"cursor: pointer;\" [type]=\"paiementColor[paiementIndex]\" (mouseenter)=\"hoverOnPaiement(paiementIndex)\" (mouseleave)=\"hoverOffPaiement(paiementIndex)\" (click)=\"paiementClicked(paiementIndex)\">\n                        <div class=\"row\" id=\"listePaiement\"  *ngIf=\"indexCanal==0\">\n                            <i class=\"col-md-12\"> {{paiement.idcom}}</i>\n                        </div>\n                       \n                    </app-alert>\n                    <!-- </ng-container> -->\n                </ng-container>\n                <ng-container *ngFor=\"let paiement of catchedp;let paiementIndex=index\" >\n                    <app-alert style=\"cursor: pointer;\" [type]=\"paiementColor[paiementIndex]\" (mouseenter)=\"hoverOnPaiement(paiementIndex)\" (mouseleave)=\"hoverOffPaiement(paiementIndex)\" (click)=\"paiementCatchClicked(paiementIndex)\">\n                        <div class=\"row\" id=\"listePaiement\"  *ngIf=\"indexCanal==0\">\n                            <i class=\"col-md-12\"> {{paiement.created}}</i>\n                        </div>\n                       \n                    </app-alert>\n                    <!-- </ng-container> -->\n                </ng-container>\n                <ng-container *ngFor=\"let paiement of paiementma;let paiementIndex=index\" >\n                    <app-alert style=\"cursor: pointer;\" [type]=\"paiementColor[paiementIndex]\" (mouseenter)=\"hoverOnPaiement(paiementIndex)\" (mouseleave)=\"hoverOffPaiement(paiementIndex)\" (click)=\"paiementClicked(paiementIndex)\">\n                        <div class=\"row\" id=\"listePaiement\"  *ngIf=\"indexCanal==1 || indexCanal==2\">\n                            <i class=\"col-md-12\"> {{paiement.idcom}}</i>\n                        </div>\n                       \n                    </app-alert>\n                    <!-- </ng-container> -->\n                </ng-container>\n            </perfect-scrollbar>\n        </app-card>\n    </div>\n    <div class=\"col-md-8\" *ngIf=\"clickedPaiementIndex!==-1\">\n        <app-card [options]=\"false\" cardTitle=\"Détails du Paiement\">\n            <div [style.max-height]=\"(window.innerHeight-350)+'px'\" [style.min-height]=\"(window.innerHeight-350)+'px'\">\n                <div class=\"text-center\" *ngIf=\"clickedloading\">\n                    <div class=\"spinner-border\" role=\"status\">\n                        <span class=\"sr-only\">Loading...</span>\n                    </div>\n                </div>\n            \n                    <ngb-tabset *ngIf=\"!clickedloading\">\n                        <ngb-tab title=\"Informations\">\n                            <ng-template ngbTabContent>\n                                <!---- Bankily paiment err info -->\n                    <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\"  *ngIf=\"indexCanal==0\">\n                       \n                        <div class=\"row\" style=\"width: 100%\" *ngIf=\"catchedclickedPaiement.created\">\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>La date de création</i></app-alert>\n                            </div>\n                            \n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\" ><i >{{timestampToDate(catchedclickedPaiement.created)}}</i></app-alert>\n                            </div>\n\n                            \n                        </div>\n                        <div class=\"row\" style=\"width: 100%\" *ngIf=\"catchedclickedPaiement.description\">\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>Déscription</i></app-alert>\n                            </div>\n                            \n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\" ><i >{{catchedclickedPaiement.description}}</i></app-alert>\n                            </div>\n\n                            \n                        </div>\n                        <div class=\"row\" style=\"width: 100%\" *ngIf=\"catchedclickedPaiement.description\">\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>Statut</i></app-alert>\n                            </div>\n                            \n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\" ><i >{{description}}</i></app-alert>\n                            </div>\n\n                            \n                        </div>\n                        <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiement.idcom\">\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>Id de l'operation</i></app-alert>\n                            </div>\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>{{clickedPaiement.idcom}}</i></app-alert>\n                            </div>\n                            \n                        </div>\n                        <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiement.contribuable\">\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>Contribuable</i></app-alert>\n                            </div>\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>{{clickedPaiement.contribuable}}</i></app-alert>\n                            </div>\n                          \n                            \n                        </div>\n                        <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiement.idT\">\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>Id transaction</i></app-alert>\n                            </div>\n                            \n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\" ><i >{{clickedPaiement.idT}}</i></app-alert>\n                            </div>\n        \n                            \n                        </div>\n\n                        <div class=\"row\" style=\"width: 100%\" *ngIf=\"shortLink\">\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>shortLink</i></app-alert>\n                            </div>\n                            \n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\" ><i >{{shortLink}}</i></app-alert>\n                            </div>\n\n                            \n                        </div>\n                        \n                        <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiement.canal\">\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>Le canal</i></app-alert>\n                            </div>\n                            \n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\" ><i >{{clickedPaiement.canal}}</i></app-alert>\n                            </div>\n\n                            \n                        </div>\n                        <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiement.montant\">\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>Le montant</i></app-alert>\n                            </div>\n                            \n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\" ><i >{{clickedPaiement.montant}}</i></app-alert>\n                            </div>\n\n                            \n                        </div>\n                        <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiement.created\">\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>La date de création</i></app-alert>\n                            </div>\n                            \n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\" ><i >{{timestampToDate(clickedPaiement.created)}}</i></app-alert>\n                            </div>\n\n                            \n                        </div>\n                        \n                        \n                        <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiement.ref\">\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>La reférence</i></app-alert>\n                            </div>\n                            \n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\" ><i >{{clickedPaiement.ref}}</i></app-alert>\n                            </div>\n\n                            \n                        </div>\n   \n                        <div class=\"row\" style=\"width: 100%\" *ngIf=\"status\">\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>Le status du paiement</i></app-alert>\n                            </div>\n                            \n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\" ><i >{{status}}</i></app-alert>\n                            </div>\n\n                            \n                        </div>\n                    \n                        <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiement.timeSms\">\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>La date de la synchronisation</i></app-alert>\n                            </div>\n                            \n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\" ><i >{{timestampToDate(clickedPaiement.timeSms)}}</i></app-alert>\n                            </div>\n\n                            \n                        </div>\n                        <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiement.updated\">\n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\"><i>La date du dernier mise à jour</i></app-alert>\n                            </div>\n                            \n                            <div class=\"col-md-5\">\n                                <app-alert type=\"light\" ><i >{{timestampToDate(clickedPaiement.updated)}}</i></app-alert>\n                            </div>\n\n                            \n                        </div>\n                        \n\n                        \n                    </perfect-scrollbar>\n\n                                  <!---- Masrvi && paiment err info -->\n                                  <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\"  *ngIf=\"indexCanal==1 || indexCanal==2\">\n                                    <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiementma.idcom\">\n                                        <div class=\"col-md-5\">\n                                            <app-alert type=\"light\"><i>Id de l'operation</i></app-alert>\n                                        </div>\n                                        <div class=\"col-md-5\">\n                                            <app-alert type=\"light\"><i>{{clickedPaiementma.idcom}}</i></app-alert>\n                                        </div>\n                                        \n                                    </div>\n                                    <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiementma.description\">\n                                        <div class=\"col-md-5\">\n                                            <app-alert type=\"light\"><i>Description</i></app-alert>\n                                        </div>\n                                        <div class=\"col-md-5\">\n                                            <app-alert type=\"light\"><i>{{clickedPaiementma.description}}</i></app-alert>\n                                        </div>\n                                      \n                                        \n                                    </div>\n                                  \n                         \n                                    \n                                    <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiementma.canal\">\n                                        <div class=\"col-md-5\">\n                                            <app-alert type=\"light\"><i>Le canal</i></app-alert>\n                                        </div>\n                                        \n                                        <div class=\"col-md-5\">\n                                            <app-alert type=\"light\" ><i >{{clickedPaiementma.canal}}</i></app-alert>\n                                        </div>\n            \n                                        \n                                    </div>\n                                   \n                                    <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiementma.created\">\n                                        <div class=\"col-md-5\">\n                                            <app-alert type=\"light\"><i>La date de création</i></app-alert>\n                                        </div>\n                                        \n                                        <div class=\"col-md-5\">\n                                            <app-alert type=\"light\" ><i >{{timestampToDate(clickedPaiementma.created)}}</i></app-alert>\n                                        </div>\n            \n                                        \n                                    </div>\n                                    \n                                    \n                                    <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiementma.ref\">\n                                        <div class=\"col-md-5\">\n                                            <app-alert type=\"light\"><i>La reférence</i></app-alert>\n                                        </div>\n                                        \n                                        <div class=\"col-md-5\">\n                                            <app-alert type=\"light\" ><i >{{clickedPaiementma.ref}}</i></app-alert>\n                                        </div>\n            \n                                        \n                                    </div>\n               \n                                    <div class=\"row\" style=\"width: 100%\" *ngIf=\"status\">\n                                        <div class=\"col-md-5\">\n                                            <app-alert type=\"light\"><i>Le status du paiement</i></app-alert>\n                                        </div>\n                                        \n                                        <div class=\"col-md-5\">\n                                            <app-alert type=\"light\" ><i >{{status}}</i></app-alert>\n                                        </div>\n            \n                                        \n                                    </div>\n                                \n                                  \n                                    <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedPaiementma.updated\">\n                                        <div class=\"col-md-5\">\n                                            <app-alert type=\"light\"><i>La date du dernier mise à jour</i></app-alert>\n                                        </div>\n                                        \n                                        <div class=\"col-md-5\">\n                                            <app-alert type=\"light\" ><i >{{timestampToDate(clickedPaiementma.updated)}}</i></app-alert>\n                                        </div>\n            \n                                        \n                                    </div>\n                                    \n            \n                                    \n                                </perfect-scrollbar>\n\n                                   \n                </ng-template>\n            </ngb-tab>\n            <ngb-tab title=\"Notifications\">\n                <ng-template ngbTabContent>\n                    <div *ngIf=\"!exitnotif\">\n                        <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\" id=\"no-search\">\n                            <h6>Aucun résultat trouvé</h6>\n                        </app-alert>\n                    </div>\n                    <!-- bankily -->\n        <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\"   *ngIf=\"indexCanal==0 && exitnotif\">\n            <div class=\"row\" style=\"width: 100%\" *ngIf=\"notifp.source\">\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>Source</i></app-alert>\n                </div>\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>{{notifp.source}}</i></app-alert>\n                </div>\n                \n            </div>\n            <div class=\"row\" style=\"width: 100%\" *ngIf=\"notifp.param.montant\">\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>Montant</i></app-alert>\n                </div>\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>{{notifp.param.montant}}</i></app-alert>\n                </div>\n              \n                \n            </div>\n            <div class=\"row\" style=\"width: 100%\" *ngIf=\"notifp.param.idTrans\">\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>Id transaction</i></app-alert>\n                </div>\n                \n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\" ><i >{{notifp.param.idTrans}}</i></app-alert>\n                </div>\n\n                \n            </div>\n\n            <div class=\"row\" style=\"width: 100%\"  *ngIf=\"notifp.param.operationId\">\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>Operation Id</i></app-alert>\n                </div>\n                \n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\" ><i >{{notifp.param.operationId}}</i></app-alert>\n                </div>\n\n                \n            </div>\n            \n            <div class=\"row\" style=\"width: 100%\" *ngIf=\"notifp.param.status\">\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>Status</i></app-alert>\n                </div>\n                \n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\" ><i >{{getStatuts(notifp.param.status)}}</i></app-alert>\n                </div>\n\n                \n            </div>\n            <div class=\"row\" style=\"width: 100%\" *ngIf=\"notifp.created\">\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>La date de création</i></app-alert>\n                </div>\n                \n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\" ><i >{{timestampToDate(notifp.created)}}</i></app-alert>\n                </div>\n\n                \n            </div>\n            <div class=\"row\" style=\"width: 100%\" *ngIf=\"notifp.updated\">\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>La date de la synchronisation</i></app-alert>\n                </div>\n                \n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\" ><i >{{timestampToDate(notifp.updated)}}</i></app-alert>\n                </div>\n\n                \n            </div>\n            \n            \n        \n\n            \n        </perfect-scrollbar>\n<!-- Masrvi && click -->\n        <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\"   *ngIf=\"indexCanal==1 || indexCanal==2 && exitnotif\">\n            <div class=\"row\" style=\"width: 100%\" *ngIf=\"notifm.param.mobile\">\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>Source</i></app-alert>\n                </div>\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>{{notifm.param.mobile}}</i></app-alert>\n                </div>\n                \n            </div>\n            <div class=\"row\" style=\"width: 100%\" *ngIf=\"notifm.param.amount\">\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>Montant</i></app-alert>\n                </div>\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>{{notifm.param.amount}}</i></app-alert>\n                </div>\n              \n                \n            </div>\n            <div class=\"row\" style=\"width: 100%\" *ngIf=\"notifm.param.idTrans\">\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>Id transaction</i></app-alert>\n                </div>\n                \n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\" ><i >{{notifm.param.idTrans}}</i></app-alert>\n                </div>\n\n                \n            </div>\n\n            <div class=\"row\" style=\"width: 100%\"  *ngIf=\"notifm.param.payid\">\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>Reference</i></app-alert>\n                </div>\n                \n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\" ><i >{{notifm.param.payid}}</i></app-alert>\n                </div>\n\n                \n            </div>\n            <div class=\"row\" style=\"width: 100%\"  *ngIf=\"notifm.param.purchaseref\">\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>Operation Id</i></app-alert>\n                </div>\n                \n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\" ><i >{{notifm.param.purchaseref}}</i></app-alert>\n                </div>\n\n                \n            </div>\n            \n            <div class=\"row\" style=\"width: 100%\" *ngIf=\"notifm.param.status\">\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>Status</i></app-alert>\n                </div>\n                \n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\" ><i >{{notifm.param.status}}</i></app-alert>\n                </div>\n\n                \n            </div>\n            <div class=\"row\" style=\"width: 100%\" *ngIf=\"notifm.created\">\n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\"><i>La date de création</i></app-alert>\n                </div>\n                \n                <div class=\"col-md-5\">\n                    <app-alert type=\"light\" ><i >{{timestampToDate(notifm.created)}}</i></app-alert>\n                </div>\n\n                \n            </div>\n          \n            \n            \n        \n\n            \n        </perfect-scrollbar>\n\n\n\n    </ng-template>\n</ngb-tab>\n              </ngb-tabset>\n            </div>\n        </app-card>\n    </div>\n</div>\n\n");

/***/ }),

/***/ "./src/Models/CatchedPaimet.ts":
/*!*************************************!*\
  !*** ./src/Models/CatchedPaimet.ts ***!
  \*************************************/
/*! exports provided: CatchedPaimet */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CatchedPaimet", function() { return CatchedPaimet; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");

var CatchedPaimet = /** @class */ (function () {
    function CatchedPaimet() {
    }
    return CatchedPaimet;
}());



/***/ }),

/***/ "./src/Models/PaimentErrMa.ts":
/*!************************************!*\
  !*** ./src/Models/PaimentErrMa.ts ***!
  \************************************/
/*! exports provided: PaiementErrMa */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PaiementErrMa", function() { return PaiementErrMa; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");

var PaiementErrMa = /** @class */ (function () {
    function PaiementErrMa() {
    }
    return PaiementErrMa;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-paiementErr/ConsulterPaiementService.ts":
/*!**********************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-paiementErr/ConsulterPaiementService.ts ***!
  \**********************************************************************************/
/*! exports provided: ConsulterPaiementErrService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterPaiementErrService", function() { return ConsulterPaiementErrService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");



var ConsulterPaiementErrService = /** @class */ (function () {
    function ConsulterPaiementErrService() {
    }
    ConsulterPaiementErrService.searchPaiement = function (http, search) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].searchPaiementErr, { search: search }, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterPaiementErrService.GetShortlinkbyIdTrans = function (http, idTrans) {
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
    ConsulterPaiementErrService.GetNotifbyIdTransBa = function (http, starttime, endtime, ref) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { starttime: starttime, endtime: endtime, ref: ref };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].GetNotifbyIdTransBa, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterPaiementErrService.GetNotifbyIdTransMa = function (http, starttime, endtime, opid) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { starttime: starttime, endtime: endtime, opid: opid };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].GetNotifbyIdTransMa, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterPaiementErrService.GetNotifbyIdTransCl = function (http, starttime, endtime, opid) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { starttime: starttime, endtime: endtime, opid: opid };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].GetNotifbyIdTransCl, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterPaiementErrService.GetPaiementBankily = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].GetPaiementBankilyErr, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterPaiementErrService.GetPaiementMasrvi = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].GetPaiementMasrviErr, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterPaiementErrService.GetPaiementClick = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].GetPaiementClickErr, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterPaiementErrService.getPaiementBankilyByDate = function (http, starttime, endtime, opid) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { starttime: starttime, endtime: endtime, opid: opid };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getPaiementBankilyErrByDate, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterPaiementErrService.getPaiementMasrviByDate = function (http, starttime, endtime, opid) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { starttime: starttime, endtime: endtime, opid: opid };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getPaiementMasrviErrByDate, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterPaiementErrService.getPaiementClickByDate = function (http, starttime, endtime, opid) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, data, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        data = { starttime: starttime, endtime: endtime, opid: opid };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getPaiementClickErrByDate, data, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    return ConsulterPaiementErrService;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement-routing.module.ts":
/*!*******************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement-routing.module.ts ***!
  \*******************************************************************************************/
/*! exports provided: ConsulterPaiementErrRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterPaiementErrRoutingModule", function() { return ConsulterPaiementErrRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _consulter_paiement_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./consulter-paiement.component */ "./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement.component.ts");




var routes = [
    {
        path: '',
        component: _consulter_paiement_component__WEBPACK_IMPORTED_MODULE_3__["ConsulterPaiementErrComponent"]
    }
];
var ConsulterPaiementErrRoutingModule = /** @class */ (function () {
    function ConsulterPaiementErrRoutingModule() {
    }
    ConsulterPaiementErrRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], ConsulterPaiementErrRoutingModule);
    return ConsulterPaiementErrRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement.component.scss":
/*!****************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement.component.scss ***!
  \****************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("i {\n  color: black;\n  font-style: normal;\n  font-weight: bold;\n}\n\n.app-alert.alert {\n  color: black;\n}\n\nimg {\n  width: 25px;\n  cursor: pointer;\n}\n\n.row {\n  margin: 0px;\n}\n\n.alert-border {\n  border: solid lightgrey 1px;\n  border-radius: 10px;\n  padding: 2px;\n}\n\n.card.ng-star-inserted {\n  margin-bottom: 0px;\n}\n\n#arrow-down i {\n  left: 50%;\n  bottom: 20px;\n  font-size: 32px;\n  width: 32px;\n  height: 32px;\n  text-align: center;\n  margin-left: -16px;\n  /* animation */\n  position: relative;\n  -webkit-animation-name: downicon;\n          animation-name: downicon;\n  -webkit-animation-duration: 4s;\n          animation-duration: 4s;\n  -webkit-animation-iteration-count: infinite;\n          animation-iteration-count: infinite;\n  /* end animation */\n}\n\n#arrow-down i:hover,\n#arrow-down i:focus {\n  color: green;\n}\n\n@-webkit-keyframes downicon {\n  0% {\n    color: black;\n    top: 0px;\n  }\n  75% {\n    color: #f4c613;\n    top: 10px;\n  }\n  100% {\n    color: #f4c613;\n    top: 0px;\n  }\n}\n\n@keyframes downicon {\n  0% {\n    color: black;\n    top: 0px;\n  }\n  75% {\n    color: #f4c613;\n    top: 10px;\n  }\n  100% {\n    color: #f4c613;\n    top: 0px;\n  }\n}\n\n/* ===================== make div disaled ================ */\n\ndiv[disabled] {\n  pointer-events: none;\n  opacity: 0.6;\n  filter: alpha(opacity=50);\n  zoom: 1;\n  -ms-filter: \"progid:DXImageTransform.Microsoft.Alpha(Opacity=50)\";\n  -moz-opacity: 0.5;\n  -khtml-opacity: 0.5;\n}\n\n/* ===================== make div disaled ================ */\n\n.dropdown {\n  position: relative;\n  display: inline-block;\n  margin-left: 0.5%;\n}\n\n/*\n.dropdown-content {\n    display: none;\n    position: relative;\n    background-color: #f6f6f6;\n    min-width: 230px;\n    overflow: auto;\n    border: 1px solid #ddd;\n    z-index: 1;\n}*/\n\n/*\n#newsearch {\n    width: 1002px;\n    box-sizing: border-box;\n    background-position: 14px 12px;\n    background-repeat: no-repeat;\n    font-size: 16px;\n    //border-radius: 5px;\n    //border-bottom: 1px solid #ddd;\n    padding-bottom: 10px;\n    border: 2px solid #bbbbbb;\n    border-radius: 8px;\n    font-family: Georgia, 'Times New Roman', Times, serif;\n    margin-bottom: 10px;\n    //padding: 14px 770px 12px 45px;\n}*/\n\n.dropdown-content {\n  background-color: #ddd;\n  display: none;\n  position: absolute;\n  background-color: #f6f6f6;\n  margin-left: 10px;\n  margin-top: -10px;\n  overflow: auto;\n  border: 2px solid #bbbbbb;\n  border-radius: 8px;\n  z-index: 1;\n}\n\n.dropdown-content dt {\n  color: black;\n  text-decoration: none;\n  display: block;\n}\n\n.dropdown dt:hover {\n  background-color: #ddd;\n}\n\n.show {\n  display: block;\n}\n\n/* ===================== make div disaled ================ */\n\ndiv[disabled] {\n  pointer-events: none;\n  opacity: 0.6;\n  filter: alpha(opacity=50);\n  zoom: 1;\n  -ms-filter: \"progid:DXImageTransform.Microsoft.Alpha(Opacity=50)\";\n  -moz-opacity: 0.5;\n  -khtml-opacity: 0.5;\n}\n\n/* Removes the clear button from date inputs */\n\ninput[type=date]::-webkit-clear-button {\n  display: none;\n}\n\n/* Removes the spin button */\n\ninput[type=date]::-webkit-inner-spin-button {\n  display: none;\n}\n\n/* Always display the drop down caret */\n\ninput[type=date]::-webkit-calendar-picker-indicator {\n  color: green;\n}\n\n/* A few custom styles for date inputs */\n\ninput[type=datetime-local] {\n  -moz-appearance: none;\n       appearance: none;\n  -webkit-appearance: none;\n  padding: 0.3rem 0.95rem;\n  font-size: 0.875rem;\n  font-weight: 400;\n  line-height: 1.5;\n  color: #495057;\n  font-family: \"Helvetica\", arial, sans-serif;\n  background-clip: padding-box;\n  border: 1px solid #ced4da;\n  border-radius: 2px;\n  background: #fff;\n  display: inline-block !important;\n  visibility: visible !important;\n  margin-top: 0.3rem;\n  width: 100%;\n}\n\ninput[type=datetime-local], focus {\n  color: gray;\n  box-shadow: none;\n  -webkit-box-shadow: none;\n  -moz-box-shadow: none;\n}\n\n/* ===================== make div disaled ================ */\n\n.divsearch {\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-orient: vertical;\n  -webkit-box-direction: normal;\n          flex-direction: column;\n  -webkit-box-align: center;\n          align-items: center;\n}\n\n.search-bar {\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-orient: vertical;\n  -webkit-box-direction: normal;\n          flex-direction: column;\n  -webkit-box-align: center;\n          align-items: center;\n}\n\n.col {\n  margin-bottom: 10px;\n}\n\n.input-field {\n  padding: 8px;\n  border: 1px solid #ccc;\n  border-radius: 4px;\n  width: 180px;\n}\n\n.search-button {\n  padding: 8px 16px;\n  background-color: #4CAF50;\n  color: #fff;\n  border: none;\n  border-radius: 4px;\n  margin-top: 0.3rem;\n  cursor: pointer;\n}\n\n.search-button:hover {\n  background-color: #45a049;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvY29uc3VsdGVyLXBhaWVtZW50RXJyL2NvbnN1bHRlci1wYWllbWVudC5jb21wb25lbnQuc2NzcyIsInNyYy9hcHAvZGVtby9kYXNoYm9hcmQvY29uc3VsdGVyLXBhaWVtZW50RXJyL2NvbnN1bHRlci1wYWllbWVudC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGlCQUFBO0FDQ0o7O0FER0k7RUFDSSxZQUFBO0FDQVI7O0FESUE7RUFDSSxXQUFBO0VBQ0EsZUFBQTtBQ0RKOztBRElBO0VBQ0ksV0FBQTtBQ0RKOztBRElBO0VBQ0ksMkJBQUE7RUFDQSxtQkFBQTtFQUNBLFlBQUE7QUNESjs7QURLSTtFQUNJLGtCQUFBO0FDRlI7O0FETUE7RUFFSSxTQUFBO0VBQ0EsWUFBQTtFQUVBLGVBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGtCQUFBO0VBQ0Esa0JBQUE7RUFFQSxjQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQ0FBQTtVQUFBLHdCQUFBO0VBQ0EsOEJBQUE7VUFBQSxzQkFBQTtFQUNBLDJDQUFBO1VBQUEsbUNBQUE7RUFDQSxrQkFBQTtBQ05KOztBRFNBOztFQUVJLFlBQUE7QUNOSjs7QURTQTtFQUNJO0lBR0ksWUFBQTtJQUNBLFFBQUE7RUNSTjtFRFVFO0lBQ0ksY0FBQTtJQUVBLFNBQUE7RUNUTjtFRFdFO0lBQ0ksY0FBQTtJQUVBLFFBQUE7RUNWTjtBQUNGOztBRE5BO0VBQ0k7SUFHSSxZQUFBO0lBQ0EsUUFBQTtFQ1JOO0VEVUU7SUFDSSxjQUFBO0lBRUEsU0FBQTtFQ1ROO0VEV0U7SUFDSSxjQUFBO0lBRUEsUUFBQTtFQ1ZOO0FBQ0Y7O0FEY0EsNERBQUE7O0FBRUE7RUFDSSxvQkFBQTtFQUNBLFlBQUE7RUFHQSx5QkFBQTtFQUNBLE9BQUE7RUFDQSxpRUFBQTtFQUNBLGlCQUFBO0VBQ0EsbUJBQUE7QUNmSjs7QURtQkEsNERBQUE7O0FBSUE7RUFDSSxrQkFBQTtFQUNBLHFCQUFBO0VBQ0EsaUJBQUE7QUNuQko7O0FEdUJBOzs7Ozs7Ozs7RUFBQTs7QUFZQTs7Ozs7Ozs7Ozs7Ozs7O0VBQUE7O0FBaUJBO0VBQ0ksc0JBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSx5QkFBQTtFQUNBLGlCQUFBO0VBQ0EsaUJBQUE7RUFDQSxjQUFBO0VBQ0EseUJBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7QUN2Qko7O0FEMEJBO0VBQ0ksWUFBQTtFQUVBLHFCQUFBO0VBQ0EsY0FBQTtBQ3hCSjs7QUQyQkE7RUFDSSxzQkFBQTtBQ3hCSjs7QUQyQkE7RUFDSSxjQUFBO0FDeEJKOztBRDBCQSw0REFBQTs7QUFFQTtFQUNJLG9CQUFBO0VBQ0EsWUFBQTtFQUdBLHlCQUFBO0VBQ0EsT0FBQTtFQUNBLGlFQUFBO0VBQ0EsaUJBQUE7RUFDQSxtQkFBQTtBQzFCSjs7QUQ0QkEsOENBQUE7O0FBQ0E7RUFDSSxhQUFBO0FDekJKOztBRDRCQSw0QkFBQTs7QUFDQTtFQUNJLGFBQUE7QUN6Qko7O0FENEJBLHVDQUFBOztBQUNBO0VBQ0ksWUFBQTtBQ3pCSjs7QUQ0QkEsd0NBQUE7O0FBQ0E7RUFDSSxxQkFBQTtPQUFBLGdCQUFBO0VBQ0Esd0JBQUE7RUFDQSx1QkFBQTtFQUNBLG1CQUFBO0VBQ0EsZ0JBQUE7RUFDQSxnQkFBQTtFQUNBLGNBQUE7RUFDQSwyQ0FBQTtFQUNBLDRCQUFBO0VBQ0EseUJBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0VBQ0EsZ0NBQUE7RUFDQSw4QkFBQTtFQUNBLGtCQUFBO0VBQ0EsV0FBQTtBQ3pCSjs7QUQ2QkE7RUFDSSxXQUFBO0VBQ0EsZ0JBQUE7RUFDQSx3QkFBQTtFQUNBLHFCQUFBO0FDMUJKOztBRDhCQSw0REFBQTs7QUFFQTtFQUNJLG9CQUFBO0VBQUEsYUFBQTtFQUNBLDRCQUFBO0VBQUEsNkJBQUE7VUFBQSxzQkFBQTtFQUNBLHlCQUFBO1VBQUEsbUJBQUE7QUM1Qko7O0FEK0JFO0VBQ0Usb0JBQUE7RUFBQSxhQUFBO0VBQ0EsNEJBQUE7RUFBQSw2QkFBQTtVQUFBLHNCQUFBO0VBQ0EseUJBQUE7VUFBQSxtQkFBQTtBQzVCSjs7QUQrQkU7RUFDRSxtQkFBQTtBQzVCSjs7QUQrQkU7RUFDRSxZQUFBO0VBQ0Esc0JBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7QUM1Qko7O0FEK0JFO0VBQ0UsaUJBQUE7RUFDQSx5QkFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0Esa0JBQUE7RUFDQSxrQkFBQTtFQUVBLGVBQUE7QUM3Qko7O0FEZ0NFO0VBQ0UseUJBQUE7QUM3QkoiLCJmaWxlIjoic3JjL2FwcC9kZW1vL2Rhc2hib2FyZC9jb25zdWx0ZXItcGFpZW1lbnRFcnIvY29uc3VsdGVyLXBhaWVtZW50LmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiaSB7XG4gICAgY29sb3I6IGJsYWNrO1xuICAgIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbn1cblxuLmFwcC1hbGVydCB7XG4gICAgJi5hbGVydCB7XG4gICAgICAgIGNvbG9yOiBibGFjaztcbiAgICB9XG59XG5cbmltZyB7XG4gICAgd2lkdGg6IDI1cHg7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4ucm93IHtcbiAgICBtYXJnaW46IDBweDtcbn1cblxuLmFsZXJ0LWJvcmRlciB7XG4gICAgYm9yZGVyOiBzb2xpZCBsaWdodGdyZXkgMXB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gICAgcGFkZGluZzogMnB4O1xufVxuXG4uY2FyZCB7XG4gICAgJi5uZy1zdGFyLWluc2VydGVkIHtcbiAgICAgICAgbWFyZ2luLWJvdHRvbTogMHB4O1xuICAgIH1cbn1cblxuI2Fycm93LWRvd24gaSB7XG4gICAgLy9wb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgbGVmdDogNTAlO1xuICAgIGJvdHRvbTogMjBweDtcbiAgICAvL2NvbG9yOiAjZjRjNjEzO1xuICAgIGZvbnQtc2l6ZTogMzJweDtcbiAgICB3aWR0aDogMzJweDtcbiAgICBoZWlnaHQ6IDMycHg7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIG1hcmdpbi1sZWZ0OiAtMTZweDtcbiAgICAvLyp6LWluZGV4OiAxO1xuICAgIC8qIGFuaW1hdGlvbiAqL1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICBhbmltYXRpb24tbmFtZTogZG93bmljb247XG4gICAgYW5pbWF0aW9uLWR1cmF0aW9uOiA0cztcbiAgICBhbmltYXRpb24taXRlcmF0aW9uLWNvdW50OiBpbmZpbml0ZTtcbiAgICAvKiBlbmQgYW5pbWF0aW9uICovXG59XG5cbiNhcnJvdy1kb3duIGk6aG92ZXIsXG4jYXJyb3ctZG93biBpOmZvY3VzIHtcbiAgICBjb2xvcjogZ3JlZW47XG59XG5cbkBrZXlmcmFtZXMgZG93bmljb24ge1xuICAgIDAlIHtcbiAgICAgICAgLy9iYWNrZ3JvdW5kLWNvbG9yOiBkYXJrc2xhdGVncmV5O1xuICAgICAgICAvL2xlZnQ6IDBweDtcbiAgICAgICAgY29sb3I6IGJsYWNrO1xuICAgICAgICB0b3A6IDBweDtcbiAgICB9XG4gICAgNzUlIHtcbiAgICAgICAgY29sb3I6ICNmNGM2MTM7XG4gICAgICAgIC8vIGxlZnQ6IDBweDtcbiAgICAgICAgdG9wOiAxMHB4O1xuICAgIH1cbiAgICAxMDAlIHtcbiAgICAgICAgY29sb3I6ICNmNGM2MTM7XG4gICAgICAgIC8vIGxlZnQ6IDBweDtcbiAgICAgICAgdG9wOiAwcHg7XG4gICAgfVxufVxuXG5cbi8qID09PT09PT09PT09PT09PT09PT09PSBtYWtlIGRpdiBkaXNhbGVkID09PT09PT09PT09PT09PT0gKi9cblxuZGl2W2Rpc2FibGVkXSB7XG4gICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG4gICAgb3BhY2l0eTogMC42O1xuICAgIC8vIGJhY2tncm91bmQ6IHJnYmEoMjAwLCA1NCwgNTQsIDAuNSk7XG4gICAgLy9iYWNrZ3JvdW5kLWNvbG9yOiB5ZWxsb3c7XG4gICAgZmlsdGVyOiBhbHBoYShvcGFjaXR5PTUwKTtcbiAgICB6b29tOiAxO1xuICAgIC1tcy1maWx0ZXI6IFwicHJvZ2lkOkRYSW1hZ2VUcmFuc2Zvcm0uTWljcm9zb2Z0LkFscGhhKE9wYWNpdHk9NTApXCI7XG4gICAgLW1vei1vcGFjaXR5OiAwLjU7XG4gICAgLWtodG1sLW9wYWNpdHk6IDAuNTtcbn1cblxuXG4vKiA9PT09PT09PT09PT09PT09PT09PT0gbWFrZSBkaXYgZGlzYWxlZCA9PT09PT09PT09PT09PT09ICovXG5cblxuXG4uZHJvcGRvd24ge1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gICAgbWFyZ2luLWxlZnQ6IDAuNSU7XG59XG5cblxuLypcbi5kcm9wZG93bi1jb250ZW50IHtcbiAgICBkaXNwbGF5OiBub25lO1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjZmNmY2O1xuICAgIG1pbi13aWR0aDogMjMwcHg7XG4gICAgb3ZlcmZsb3c6IGF1dG87XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2RkZDtcbiAgICB6LWluZGV4OiAxO1xufSovXG5cblxuLypcbiNuZXdzZWFyY2gge1xuICAgIHdpZHRoOiAxMDAycHg7XG4gICAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiAxNHB4IDEycHg7XG4gICAgYmFja2dyb3VuZC1yZXBlYXQ6IG5vLXJlcGVhdDtcbiAgICBmb250LXNpemU6IDE2cHg7XG4gICAgLy9ib3JkZXItcmFkaXVzOiA1cHg7XG4gICAgLy9ib3JkZXItYm90dG9tOiAxcHggc29saWQgI2RkZDtcbiAgICBwYWRkaW5nLWJvdHRvbTogMTBweDtcbiAgICBib3JkZXI6IDJweCBzb2xpZCAjYmJiYmJiO1xuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICBmb250LWZhbWlseTogR2VvcmdpYSwgJ1RpbWVzIE5ldyBSb21hbicsIFRpbWVzLCBzZXJpZjtcbiAgICBtYXJnaW4tYm90dG9tOiAxMHB4O1xuICAgIC8vcGFkZGluZzogMTRweCA3NzBweCAxMnB4IDQ1cHg7XG59Ki9cblxuLmRyb3Bkb3duLWNvbnRlbnQge1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNkZGQ7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2Y2ZjZmNjtcbiAgICBtYXJnaW4tbGVmdDogMTBweDtcbiAgICBtYXJnaW4tdG9wOiAtMTBweDtcbiAgICBvdmVyZmxvdzogYXV0bztcbiAgICBib3JkZXI6IDJweCBzb2xpZCAjYmJiYmJiO1xuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICB6LWluZGV4OiAxO1xufVxuXG4uZHJvcGRvd24tY29udGVudCBkdCB7XG4gICAgY29sb3I6IGJsYWNrO1xuICAgIC8vcGFkZGluZzogMTJweCAxNnB4O1xuICAgIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcbiAgICBkaXNwbGF5OiBibG9jaztcbn1cblxuLmRyb3Bkb3duIGR0OmhvdmVyIHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZGRkO1xufVxuXG4uc2hvdyB7XG4gICAgZGlzcGxheTogYmxvY2s7XG59XG4vKiA9PT09PT09PT09PT09PT09PT09PT0gbWFrZSBkaXYgZGlzYWxlZCA9PT09PT09PT09PT09PT09ICovXG5cbmRpdltkaXNhYmxlZF0ge1xuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICAgIG9wYWNpdHk6IDAuNjtcbiAgICAvLyBiYWNrZ3JvdW5kOiByZ2JhKDIwMCwgNTQsIDU0LCAwLjUpO1xuICAgIC8vYmFja2dyb3VuZC1jb2xvcjogeWVsbG93O1xuICAgIGZpbHRlcjogYWxwaGEob3BhY2l0eT01MCk7XG4gICAgem9vbTogMTtcbiAgICAtbXMtZmlsdGVyOiBcInByb2dpZDpEWEltYWdlVHJhbnNmb3JtLk1pY3Jvc29mdC5BbHBoYShPcGFjaXR5PTUwKVwiO1xuICAgIC1tb3otb3BhY2l0eTogMC41O1xuICAgIC1raHRtbC1vcGFjaXR5OiAwLjU7XG59XG4vKiBSZW1vdmVzIHRoZSBjbGVhciBidXR0b24gZnJvbSBkYXRlIGlucHV0cyAqL1xuaW5wdXRbdHlwZT1cImRhdGVcIl06Oi13ZWJraXQtY2xlYXItYnV0dG9uIHtcbiAgICBkaXNwbGF5OiBub25lO1xufVxuXG4vKiBSZW1vdmVzIHRoZSBzcGluIGJ1dHRvbiAqL1xuaW5wdXRbdHlwZT1cImRhdGVcIl06Oi13ZWJraXQtaW5uZXItc3Bpbi1idXR0b24geyBcbiAgICBkaXNwbGF5OiBub25lO1xufVxuXG4vKiBBbHdheXMgZGlzcGxheSB0aGUgZHJvcCBkb3duIGNhcmV0ICovXG5pbnB1dFt0eXBlPVwiZGF0ZVwiXTo6LXdlYmtpdC1jYWxlbmRhci1waWNrZXItaW5kaWNhdG9yIHtcbiAgICBjb2xvcjogZ3JlZW47XG59XG5cbi8qIEEgZmV3IGN1c3RvbSBzdHlsZXMgZm9yIGRhdGUgaW5wdXRzICovXG5pbnB1dFt0eXBlPVwiZGF0ZXRpbWUtbG9jYWxcIl0ge1xuICAgIGFwcGVhcmFuY2U6IG5vbmU7XG4gICAgLXdlYmtpdC1hcHBlYXJhbmNlOiBub25lO1xuICAgIHBhZGRpbmc6IDAuMzAwcmVtIDAuOTVyZW07XG4gICAgZm9udC1zaXplOiAwLjg3NXJlbTtcbiAgICBmb250LXdlaWdodDogNDAwO1xuICAgIGxpbmUtaGVpZ2h0OiAxLjU7XG4gICAgY29sb3I6ICM0OTUwNTc7XG4gICAgZm9udC1mYW1pbHk6IFwiSGVsdmV0aWNhXCIsIGFyaWFsLCBzYW5zLXNlcmlmO1xuICAgIGJhY2tncm91bmQtY2xpcDogcGFkZGluZy1ib3g7XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2NlZDRkYTtcbiAgICBib3JkZXItcmFkaXVzOiAycHg7XG4gICAgYmFja2dyb3VuZDojZmZmO1xuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jayAhaW1wb3J0YW50O1xuICAgIHZpc2liaWxpdHk6IHZpc2libGUgIWltcG9ydGFudDtcbiAgICBtYXJnaW4tdG9wOiAwLjMwMHJlbTtcbiAgICB3aWR0aDogMTAwJTtcbn1cblxuXG5pbnB1dFt0eXBlPVwiZGF0ZXRpbWUtbG9jYWxcIl0sIGZvY3VzIHtcbiAgICBjb2xvcjogZ3JheTtcbiAgICBib3gtc2hhZG93OiBub25lO1xuICAgIC13ZWJraXQtYm94LXNoYWRvdzogbm9uZTtcbiAgICAtbW96LWJveC1zaGFkb3c6IG5vbmU7XG59XG4gIFxuXG4vKiA9PT09PT09PT09PT09PT09PT09PT0gbWFrZSBkaXYgZGlzYWxlZCA9PT09PT09PT09PT09PT09ICovXG5cbi5kaXZzZWFyY2gge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICB9XG4gIFxuICAuc2VhcmNoLWJhciB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIH1cbiAgXG4gIC5jb2wge1xuICAgIG1hcmdpbi1ib3R0b206IDEwcHg7XG4gIH1cbiAgXG4gIC5pbnB1dC1maWVsZCB7XG4gICAgcGFkZGluZzogOHB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XG4gICAgYm9yZGVyLXJhZGl1czogNHB4O1xuICAgIHdpZHRoOiAxODBweDtcbiAgfVxuICBcbiAgLnNlYXJjaC1idXR0b24ge1xuICAgIHBhZGRpbmc6IDhweCAxNnB4O1xuICAgIGJhY2tncm91bmQtY29sb3I6ICM0Q0FGNTA7XG4gICAgY29sb3I6ICNmZmY7XG4gICAgYm9yZGVyOiBub25lO1xuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgICBtYXJnaW4tdG9wOiAwLjMwMHJlbTtcblxuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgfVxuICBcbiAgLnNlYXJjaC1idXR0b246aG92ZXIge1xuICAgIGJhY2tncm91bmQtY29sb3I6ICM0NWEwNDk7XG4gIH1cbiIsImkge1xuICBjb2xvcjogYmxhY2s7XG4gIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG5cbi5hcHAtYWxlcnQuYWxlcnQge1xuICBjb2xvcjogYmxhY2s7XG59XG5cbmltZyB7XG4gIHdpZHRoOiAyNXB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5yb3cge1xuICBtYXJnaW46IDBweDtcbn1cblxuLmFsZXJ0LWJvcmRlciB7XG4gIGJvcmRlcjogc29saWQgbGlnaHRncmV5IDFweDtcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgcGFkZGluZzogMnB4O1xufVxuXG4uY2FyZC5uZy1zdGFyLWluc2VydGVkIHtcbiAgbWFyZ2luLWJvdHRvbTogMHB4O1xufVxuXG4jYXJyb3ctZG93biBpIHtcbiAgbGVmdDogNTAlO1xuICBib3R0b206IDIwcHg7XG4gIGZvbnQtc2l6ZTogMzJweDtcbiAgd2lkdGg6IDMycHg7XG4gIGhlaWdodDogMzJweDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBtYXJnaW4tbGVmdDogLTE2cHg7XG4gIC8qIGFuaW1hdGlvbiAqL1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIGFuaW1hdGlvbi1uYW1lOiBkb3duaWNvbjtcbiAgYW5pbWF0aW9uLWR1cmF0aW9uOiA0cztcbiAgYW5pbWF0aW9uLWl0ZXJhdGlvbi1jb3VudDogaW5maW5pdGU7XG4gIC8qIGVuZCBhbmltYXRpb24gKi9cbn1cblxuI2Fycm93LWRvd24gaTpob3ZlcixcbiNhcnJvdy1kb3duIGk6Zm9jdXMge1xuICBjb2xvcjogZ3JlZW47XG59XG5cbkBrZXlmcmFtZXMgZG93bmljb24ge1xuICAwJSB7XG4gICAgY29sb3I6IGJsYWNrO1xuICAgIHRvcDogMHB4O1xuICB9XG4gIDc1JSB7XG4gICAgY29sb3I6ICNmNGM2MTM7XG4gICAgdG9wOiAxMHB4O1xuICB9XG4gIDEwMCUge1xuICAgIGNvbG9yOiAjZjRjNjEzO1xuICAgIHRvcDogMHB4O1xuICB9XG59XG4vKiA9PT09PT09PT09PT09PT09PT09PT0gbWFrZSBkaXYgZGlzYWxlZCA9PT09PT09PT09PT09PT09ICovXG5kaXZbZGlzYWJsZWRdIHtcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG4gIG9wYWNpdHk6IDAuNjtcbiAgZmlsdGVyOiBhbHBoYShvcGFjaXR5PTUwKTtcbiAgem9vbTogMTtcbiAgLW1zLWZpbHRlcjogXCJwcm9naWQ6RFhJbWFnZVRyYW5zZm9ybS5NaWNyb3NvZnQuQWxwaGEoT3BhY2l0eT01MClcIjtcbiAgLW1vei1vcGFjaXR5OiAwLjU7XG4gIC1raHRtbC1vcGFjaXR5OiAwLjU7XG59XG5cbi8qID09PT09PT09PT09PT09PT09PT09PSBtYWtlIGRpdiBkaXNhbGVkID09PT09PT09PT09PT09PT0gKi9cbi5kcm9wZG93biB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICBtYXJnaW4tbGVmdDogMC41JTtcbn1cblxuLypcbi5kcm9wZG93bi1jb250ZW50IHtcbiAgICBkaXNwbGF5OiBub25lO1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjZmNmY2O1xuICAgIG1pbi13aWR0aDogMjMwcHg7XG4gICAgb3ZlcmZsb3c6IGF1dG87XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2RkZDtcbiAgICB6LWluZGV4OiAxO1xufSovXG4vKlxuI25ld3NlYXJjaCB7XG4gICAgd2lkdGg6IDEwMDJweDtcbiAgICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICAgIGJhY2tncm91bmQtcG9zaXRpb246IDE0cHggMTJweDtcbiAgICBiYWNrZ3JvdW5kLXJlcGVhdDogbm8tcmVwZWF0O1xuICAgIGZvbnQtc2l6ZTogMTZweDtcbiAgICAvL2JvcmRlci1yYWRpdXM6IDVweDtcbiAgICAvL2JvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZGRkO1xuICAgIHBhZGRpbmctYm90dG9tOiAxMHB4O1xuICAgIGJvcmRlcjogMnB4IHNvbGlkICNiYmJiYmI7XG4gICAgYm9yZGVyLXJhZGl1czogOHB4O1xuICAgIGZvbnQtZmFtaWx5OiBHZW9yZ2lhLCAnVGltZXMgTmV3IFJvbWFuJywgVGltZXMsIHNlcmlmO1xuICAgIG1hcmdpbi1ib3R0b206IDEwcHg7XG4gICAgLy9wYWRkaW5nOiAxNHB4IDc3MHB4IDEycHggNDVweDtcbn0qL1xuLmRyb3Bkb3duLWNvbnRlbnQge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZGRkO1xuICBkaXNwbGF5OiBub25lO1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmNmY2ZjY7XG4gIG1hcmdpbi1sZWZ0OiAxMHB4O1xuICBtYXJnaW4tdG9wOiAtMTBweDtcbiAgb3ZlcmZsb3c6IGF1dG87XG4gIGJvcmRlcjogMnB4IHNvbGlkICNiYmJiYmI7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgei1pbmRleDogMTtcbn1cblxuLmRyb3Bkb3duLWNvbnRlbnQgZHQge1xuICBjb2xvcjogYmxhY2s7XG4gIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcbiAgZGlzcGxheTogYmxvY2s7XG59XG5cbi5kcm9wZG93biBkdDpob3ZlciB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNkZGQ7XG59XG5cbi5zaG93IHtcbiAgZGlzcGxheTogYmxvY2s7XG59XG5cbi8qID09PT09PT09PT09PT09PT09PT09PSBtYWtlIGRpdiBkaXNhbGVkID09PT09PT09PT09PT09PT0gKi9cbmRpdltkaXNhYmxlZF0ge1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcbiAgb3BhY2l0eTogMC42O1xuICBmaWx0ZXI6IGFscGhhKG9wYWNpdHk9NTApO1xuICB6b29tOiAxO1xuICAtbXMtZmlsdGVyOiBcInByb2dpZDpEWEltYWdlVHJhbnNmb3JtLk1pY3Jvc29mdC5BbHBoYShPcGFjaXR5PTUwKVwiO1xuICAtbW96LW9wYWNpdHk6IDAuNTtcbiAgLWtodG1sLW9wYWNpdHk6IDAuNTtcbn1cblxuLyogUmVtb3ZlcyB0aGUgY2xlYXIgYnV0dG9uIGZyb20gZGF0ZSBpbnB1dHMgKi9cbmlucHV0W3R5cGU9ZGF0ZV06Oi13ZWJraXQtY2xlYXItYnV0dG9uIHtcbiAgZGlzcGxheTogbm9uZTtcbn1cblxuLyogUmVtb3ZlcyB0aGUgc3BpbiBidXR0b24gKi9cbmlucHV0W3R5cGU9ZGF0ZV06Oi13ZWJraXQtaW5uZXItc3Bpbi1idXR0b24ge1xuICBkaXNwbGF5OiBub25lO1xufVxuXG4vKiBBbHdheXMgZGlzcGxheSB0aGUgZHJvcCBkb3duIGNhcmV0ICovXG5pbnB1dFt0eXBlPWRhdGVdOjotd2Via2l0LWNhbGVuZGFyLXBpY2tlci1pbmRpY2F0b3Ige1xuICBjb2xvcjogZ3JlZW47XG59XG5cbi8qIEEgZmV3IGN1c3RvbSBzdHlsZXMgZm9yIGRhdGUgaW5wdXRzICovXG5pbnB1dFt0eXBlPWRhdGV0aW1lLWxvY2FsXSB7XG4gIGFwcGVhcmFuY2U6IG5vbmU7XG4gIC13ZWJraXQtYXBwZWFyYW5jZTogbm9uZTtcbiAgcGFkZGluZzogMC4zcmVtIDAuOTVyZW07XG4gIGZvbnQtc2l6ZTogMC44NzVyZW07XG4gIGZvbnQtd2VpZ2h0OiA0MDA7XG4gIGxpbmUtaGVpZ2h0OiAxLjU7XG4gIGNvbG9yOiAjNDk1MDU3O1xuICBmb250LWZhbWlseTogXCJIZWx2ZXRpY2FcIiwgYXJpYWwsIHNhbnMtc2VyaWY7XG4gIGJhY2tncm91bmQtY2xpcDogcGFkZGluZy1ib3g7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjZWQ0ZGE7XG4gIGJvcmRlci1yYWRpdXM6IDJweDtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrICFpbXBvcnRhbnQ7XG4gIHZpc2liaWxpdHk6IHZpc2libGUgIWltcG9ydGFudDtcbiAgbWFyZ2luLXRvcDogMC4zcmVtO1xuICB3aWR0aDogMTAwJTtcbn1cblxuaW5wdXRbdHlwZT1kYXRldGltZS1sb2NhbF0sIGZvY3VzIHtcbiAgY29sb3I6IGdyYXk7XG4gIGJveC1zaGFkb3c6IG5vbmU7XG4gIC13ZWJraXQtYm94LXNoYWRvdzogbm9uZTtcbiAgLW1vei1ib3gtc2hhZG93OiBub25lO1xufVxuXG4vKiA9PT09PT09PT09PT09PT09PT09PT0gbWFrZSBkaXYgZGlzYWxlZCA9PT09PT09PT09PT09PT09ICovXG4uZGl2c2VhcmNoIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cblxuLnNlYXJjaC1iYXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4uY29sIHtcbiAgbWFyZ2luLWJvdHRvbTogMTBweDtcbn1cblxuLmlucHV0LWZpZWxkIHtcbiAgcGFkZGluZzogOHB4O1xuICBib3JkZXI6IDFweCBzb2xpZCAjY2NjO1xuICBib3JkZXItcmFkaXVzOiA0cHg7XG4gIHdpZHRoOiAxODBweDtcbn1cblxuLnNlYXJjaC1idXR0b24ge1xuICBwYWRkaW5nOiA4cHggMTZweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzRDQUY1MDtcbiAgY29sb3I6ICNmZmY7XG4gIGJvcmRlcjogbm9uZTtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xuICBtYXJnaW4tdG9wOiAwLjNyZW07XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLnNlYXJjaC1idXR0b246aG92ZXIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjNDVhMDQ5O1xufSJdfQ== */");

/***/ }),

/***/ "./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement.component.ts":
/*!**************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement.component.ts ***!
  \**************************************************************************************/
/*! exports provided: ConsulterPaiementErrComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterPaiementErrComponent", function() { return ConsulterPaiementErrComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var src_Models_paiement__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Models/paiement */ "./src/Models/paiement.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var src_Models_NotifB__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/Models/NotifB */ "./src/Models/NotifB.ts");
/* harmony import */ var src_Models_NotifM__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/Models/NotifM */ "./src/Models/NotifM.ts");
/* harmony import */ var _ConsulterPaiementService__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./ConsulterPaiementService */ "./src/app/demo/dashboard/consulter-paiementErr/ConsulterPaiementService.ts");
/* harmony import */ var src_Models_PaimentErrMa__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/Models/PaimentErrMa */ "./src/Models/PaimentErrMa.ts");
/* harmony import */ var src_Models_CatchedPaimet__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/Models/CatchedPaimet */ "./src/Models/CatchedPaimet.ts");











var ConsulterPaiementErrComponent = /** @class */ (function () {
    function ConsulterPaiementErrComponent(http, titleService) {
        this.http = http;
        this.titleService = titleService;
        this.window = window;
        this.propertie = "";
        this.paiementdata = "";
        this.status = "";
        this.paiementlink = "";
        this.paiements = "";
        this.paiement = [];
        this.catchedp = [];
        this.paiementma = [];
        this.paiementColor = [];
        this.exitpaiement = false;
        this.nexitpaiement = false;
        this.clickedPaiementIndex = -1;
        this.clickedPaiement = new src_Models_paiement__WEBPACK_IMPORTED_MODULE_2__["Paiement"]();
        this.clickedPaiementma = new src_Models_PaimentErrMa__WEBPACK_IMPORTED_MODULE_9__["PaiementErrMa"]();
        this.catchedclickedPaiement = new src_Models_CatchedPaimet__WEBPACK_IMPORTED_MODULE_10__["CatchedPaimet"]();
        this.claimsType = ['Bankily', 'Masrvi', 'Click'];
        this.indexCanal = 0;
        this.initPaiement = false;
        this.adminGotTheRole = false;
        this.isSearching = false;
        this.shortLink = "";
        this.notifp = new src_Models_NotifB__WEBPACK_IMPORTED_MODULE_6__["NotificationB"]();
        this.notifm = new src_Models_NotifM__WEBPACK_IMPORTED_MODULE_7__["NotificationM"]();
        this.notifst = "";
        this.exitnotif = false;
        this.description = "";
        this.clickedloading = false;
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["RolesId"].PAIEMENT_Consultation) !== -1) {
            this.adminGotTheRole = true;
        }
    }
    ConsulterPaiementErrComponent.prototype.ngOnInit = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.titleService.setTitle("Consulter les Paiement");
                this.start = new Date();
                this.end = new Date();
                if (this.adminGotTheRole) {
                }
                return [2 /*return*/];
            });
        });
    };
    ConsulterPaiementErrComponent.prototype.GetPaiementBankily = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var res, paiement;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _ConsulterPaiementService__WEBPACK_IMPORTED_MODULE_8__["ConsulterPaiementErrService"].GetPaiementBankily(this.http)];
                    case 1:
                        res = _a.sent();
                        console.log("ress" + JSON.stringify(res.paiement));
                        if (res.paiement) {
                            this.exitpaiement = true;
                            this.nexitpaiement = false;
                            paiement = Object.values(res.paiement);
                            this.paiement = paiement;
                            this.somme = this.paiement.length;
                        }
                        else {
                            this.exitpaiement = false;
                            this.nexitpaiement = true;
                        }
                        this.initPaiement = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterPaiementErrComponent.prototype.GetPaimentMasrvi = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var res, paiement;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _ConsulterPaiementService__WEBPACK_IMPORTED_MODULE_8__["ConsulterPaiementErrService"].GetPaiementMasrvi(this.http)];
                    case 1:
                        res = _a.sent();
                        console.log("ress" + JSON.stringify(res.paiement));
                        if (res.paiement) {
                            this.exitpaiement = true;
                            this.nexitpaiement = false;
                            paiement = Object.values(res.paiement);
                            this.paiement = paiement;
                            this.somme = this.paiement.length;
                        }
                        else {
                            this.exitpaiement = false;
                            this.nexitpaiement = true;
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterPaiementErrComponent.prototype.GetPaimentClick = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var res, paiement;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _ConsulterPaiementService__WEBPACK_IMPORTED_MODULE_8__["ConsulterPaiementErrService"].GetPaiementClick(this.http)];
                    case 1:
                        res = _a.sent();
                        console.log("ress" + JSON.stringify(res.paiement));
                        if (res.paiement) {
                            this.exitpaiement = true;
                            this.nexitpaiement = false;
                            paiement = Object.values(res.paiement);
                            this.paiement = paiement;
                            this.somme = this.paiement.length;
                        }
                        else {
                            this.exitpaiement = false;
                            this.nexitpaiement = true;
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    //   function filterByTimestamp(paiements: Paiement[], startTimestamp: number, endTimestamp: number): Paiement[] {
    //     return paiements.filter(p => p.created! >= startTimestamp && p.created! <= endTimestamp);
    // }
    ConsulterPaiementErrComponent.prototype.searchDatePaiment = function (search) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var time1, time2, res, paiement, ctch, i, description, res, paiement, res, paiement, e_1;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 7, , 8]);
                        this.initPaiement = true;
                        time1 = Date.parse(this.start.toString());
                        time2 = Date.parse(this.end.toString());
                        console.log("time 1" + time1);
                        console.log("time 2" + time2);
                        console.log("number " + search);
                        if (!(this.indexCanal == 0)) return [3 /*break*/, 2];
                        return [4 /*yield*/, _ConsulterPaiementService__WEBPACK_IMPORTED_MODULE_8__["ConsulterPaiementErrService"].getPaiementBankilyByDate(this.http, time1, time2, search)];
                    case 1:
                        res = _a.sent();
                        if (res.paiement) {
                            this.description = "Ereur retourné par l'opérateur ";
                            console.log("lllll" + res.paiement.length);
                            this.exitpaiement = true;
                            this.nexitpaiement = false;
                            paiement = Object.values(res.paiement);
                            this.paiement = paiement;
                            this.somme = this.paiement.length;
                        }
                        if (res.catchedPaiement) {
                            console.log("caaaatched");
                            this.description = "Format incorrect";
                            ctch = Object.values(res.catchedPaiement);
                            this.catchedp = ctch;
                            for (i = 0; i < this.catchedp.length; i++) {
                                description = this.catchedp[i].description;
                                description = description.replace(new RegExp("%22", 'g'), "\"");
                                description = description.replace(new RegExp("%20", 'g'), " ");
                                description = description.replace(new RegExp("%5C", 'g'), "\\");
                                description = description.replace(new RegExp("%0A", 'g'), "");
                                description = description.replace(new RegExp("%7B", 'g'), "{");
                                description = description.replace(new RegExp("%7D", 'g'), "}");
                                description = description.replace(new RegExp("\"undefined\"", 'g'), "undefined");
                                description = description.replace(new RegExp("\"null\"", 'g'), "null");
                                description = description.replace("/?", "");
                                this.catchedp[i].description = description;
                            }
                            this.exitpaiement = true;
                            this.nexitpaiement = false;
                            this.somme = this.paiement.length + this.catchedp.length;
                        }
                        else {
                            this.exitpaiement = false;
                            this.nexitpaiement = true;
                        }
                        return [3 /*break*/, 6];
                    case 2:
                        if (!(this.indexCanal == 1)) return [3 /*break*/, 4];
                        return [4 /*yield*/, _ConsulterPaiementService__WEBPACK_IMPORTED_MODULE_8__["ConsulterPaiementErrService"].getPaiementMasrviByDate(this.http, time1, time2, search)];
                    case 3:
                        res = _a.sent();
                        if (res.paiement) {
                            console.log("lllll" + res.paiement.length);
                            this.exitpaiement = true;
                            this.nexitpaiement = false;
                            paiement = Object.values(res.paiement);
                            this.paiementma = paiement;
                            this.somme = this.paiementma.length;
                        }
                        else {
                            this.exitpaiement = false;
                            this.nexitpaiement = true;
                        }
                        return [3 /*break*/, 6];
                    case 4: return [4 /*yield*/, _ConsulterPaiementService__WEBPACK_IMPORTED_MODULE_8__["ConsulterPaiementErrService"].getPaiementClickByDate(this.http, time1, time2, search)];
                    case 5:
                        res = _a.sent();
                        if (res.paiement) {
                            console.log("lllll" + res.paiement.length);
                            this.exitpaiement = true;
                            this.nexitpaiement = false;
                            paiement = Object.values(res.paiement);
                            this.paiementma = paiement;
                            this.somme = this.paiementma.length;
                        }
                        else {
                            this.exitpaiement = false;
                            this.nexitpaiement = true;
                        }
                        _a.label = 6;
                    case 6:
                        this.initPaiement = false;
                        return [3 /*break*/, 8];
                    case 7:
                        e_1 = _a.sent();
                        console.log("here is the error");
                        console.log(e_1);
                        return [3 /*break*/, 8];
                    case 8: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterPaiementErrComponent.prototype.getPaymentBytype = function (index) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                document.getElementById('myDropdown').classList.toggle('show');
                console.log("indeeeex" + index);
                this.paiementColor.fill('light');
                this.clickedPaiementIndex = -1;
                this.paiement = [];
                this.exitpaiement = true;
                this.nexitpaiement = false;
                this.somme = 0;
                this.shortLink = "";
                if (index == 0) {
                    // this.GetPaiementBankily();
                    this.indexCanal = 0;
                }
                else if (index == 1) {
                    // this.GetPaimentMasrvi();
                    this.indexCanal = 1;
                }
                else if (index == 2) {
                    // this.GetPaimentClick();
                    this.indexCanal = 2;
                }
                // let res = await ConsulterPaiementErrService.GetPaiementBankily(this.http);
                // console.log("ress"+JSON.stringify(res.paiement))
                // if (res.paiement) {
                //   this.exitpaiement=true;
                //   this.nexitpaiement=false;
                //   let paiement: Paiement[] = Object.values(res.paiement);
                //   this.paiement = paiement;
                // } else {
                //   this.exitpaiement=false;
                //   this.nexitpaiement=true;
                // }
                this.initPaiement = false;
                return [2 /*return*/];
            });
        });
    };
    ConsulterPaiementErrComponent.prototype.getStatuts = function (st) {
        if (st == 0)
            return "Ok";
        else
            return "Ereur";
    };
    ConsulterPaiementErrComponent.prototype.myFunction = function () {
        document.getElementById('myDropdown').classList.toggle('show');
        var x = document.getElementById('contenuUtlisateur');
        if (x.style.display === 'none') {
            x.style.display = 'block';
        }
        else {
            x.style.display = 'none';
        }
    };
    ConsulterPaiementErrComponent.prototype.hoverOnPaiement = function (paiementIndex) {
        if (paiementIndex !== this.clickedPaiementIndex)
            this.paiementColor[paiementIndex] = "primary";
    };
    ConsulterPaiementErrComponent.prototype.hoverOffPaiement = function (paiementIndex) {
        if (paiementIndex === this.clickedPaiementIndex) {
            this.paiementColor[paiementIndex] = "primary";
        }
        else {
            this.paiementColor[paiementIndex] = "light";
        }
    };
    ConsulterPaiementErrComponent.prototype.getNotifPaiment = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var time1, time2, res, key, valueAfterId, res, key, valueAfterId, res, key, valueAfterId;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.exitnotif = false;
                        time1 = Date.parse(this.start.toString());
                        time2 = Date.parse(this.end.toString());
                        if (!(this.indexCanal == 0)) return [3 /*break*/, 2];
                        return [4 /*yield*/, _ConsulterPaiementService__WEBPACK_IMPORTED_MODULE_8__["ConsulterPaiementErrService"].GetNotifbyIdTransBa(this.http, time1, time2, this.clickedPaiement.idcom)];
                    case 1:
                        res = _a.sent();
                        console.log(" nnnn " + JSON.stringify(res.notif));
                        if (res.notif) {
                            this.exitnotif = true;
                            for (key in res.notif) {
                                if (res.notif.hasOwnProperty(key)) {
                                    valueAfterId = res.notif[key];
                                    console.log(valueAfterId);
                                    this.notifp = valueAfterId;
                                }
                            }
                        }
                        return [3 /*break*/, 6];
                    case 2:
                        if (!(this.indexCanal == 1)) return [3 /*break*/, 4];
                        return [4 /*yield*/, _ConsulterPaiementService__WEBPACK_IMPORTED_MODULE_8__["ConsulterPaiementErrService"].GetNotifbyIdTransMa(this.http, time1, time2, this.clickedPaiementma.idcom)];
                    case 3:
                        res = _a.sent();
                        console.log(" nnnn " + JSON.stringify(res.notif));
                        if (res.notif) {
                            this.exitnotif = true;
                            for (key in res.notif) {
                                if (res.notif.hasOwnProperty(key)) {
                                    valueAfterId = res.notif[key];
                                    this.notifm = valueAfterId;
                                }
                            }
                        }
                        return [3 /*break*/, 6];
                    case 4:
                        if (!(this.indexCanal == 2)) return [3 /*break*/, 6];
                        return [4 /*yield*/, _ConsulterPaiementService__WEBPACK_IMPORTED_MODULE_8__["ConsulterPaiementErrService"].GetNotifbyIdTransCl(this.http, time1, time2, this.clickedPaiement.idcom)];
                    case 5:
                        res = _a.sent();
                        console.log(" nnnn " + JSON.stringify(res.notif));
                        if (res.notif) {
                            this.exitnotif = true;
                            for (key in res.notif) {
                                if (res.notif.hasOwnProperty(key)) {
                                    valueAfterId = res.notif[key];
                                    console.log(valueAfterId);
                                    this.notifm = valueAfterId;
                                }
                            }
                        }
                        _a.label = 6;
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterPaiementErrComponent.prototype.paiementClicked = function (paiementIndex) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.clickedloading = true;
                        this.catchedclickedPaiement = new src_Models_CatchedPaimet__WEBPACK_IMPORTED_MODULE_10__["CatchedPaimet"]();
                        console.log("paaaim clicked" + this.indexCanal);
                        if (!(this.clickedPaiementIndex !== paiementIndex)) return [3 /*break*/, 2];
                        if (this.indexCanal == 0) {
                            this.clickedPaiement = this.paiement[paiementIndex];
                            console.log("clllllll " + this.clickedPaiement.created);
                            if (this.clickedPaiement.status == 0) {
                                this.status = "OK";
                            }
                            else if (this.clickedPaiement.status == 1) {
                                this.status = "Ereur";
                            }
                        }
                        else if (this.indexCanal == 1 || this.indexCanal == 2) {
                            this.clickedPaiementma = this.paiementma[paiementIndex];
                            if (this.clickedPaiement.status == 0) {
                                this.status = "OK";
                            }
                            else if (this.clickedPaiement.status == 1) {
                                this.status = "Ereur";
                            }
                        }
                        this.paiementColor.fill('light');
                        this.clickedPaiementIndex = paiementIndex;
                        this.paiementColor[paiementIndex] = "primary";
                        return [4 /*yield*/, this.getNotifPaiment()];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2:
                        this.clickedloading = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterPaiementErrComponent.prototype.paiementCatchClicked = function (paiementIndex) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                console.log("paaaim clicked" + this.indexCanal);
                if (this.clickedPaiementIndex !== paiementIndex) {
                    this.clickedPaiement = new src_Models_paiement__WEBPACK_IMPORTED_MODULE_2__["Paiement"]();
                    this.catchedclickedPaiement = this.catchedp[paiementIndex];
                    console.log("clllllll " + this.clickedPaiement.created);
                    this.paiementColor.fill('light');
                    this.clickedPaiementIndex = paiementIndex;
                    this.paiementColor[paiementIndex] = "primary";
                }
                return [2 /*return*/];
            });
        });
    };
    ConsulterPaiementErrComponent.prototype.ngAfterViewInit = function () { };
    ConsulterPaiementErrComponent.prototype.timestampToDate = function (timestamp) {
        var date = new Date(timestamp);
        return this.valueOf(date.getDate()) + "/" + this.valueOf(date.getMonth().valueOf() + 1) + "/" + date.getFullYear() + " - " + this.valueOf(date.getHours()) + ":" + this.valueOf(date.getMinutes()) + ":" + this.valueOf(date.getSeconds());
    };
    ConsulterPaiementErrComponent.prototype.valueOf = function (i) {
        if (i < 10) {
            return "0" + i;
        }
        return i.toString();
    };
    ConsulterPaiementErrComponent.prototype.Search = function (search) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var res, paiement;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(search !== '')) return [3 /*break*/, 2];
                        this.paiementColor.fill('light');
                        this.clickedPaiementIndex = -1;
                        this.paiement = [];
                        this.isSearching = true;
                        this.initPaiement = true;
                        if (search.length == 8) {
                            search = "222" + search;
                        }
                        else {
                            search = search;
                        }
                        return [4 /*yield*/, _ConsulterPaiementService__WEBPACK_IMPORTED_MODULE_8__["ConsulterPaiementErrService"].searchPaiement(this.http, search)];
                    case 1:
                        res = _a.sent();
                        if (res.paiement) {
                            this.exitpaiement = true;
                            this.nexitpaiement = false;
                            paiement = Object.values(res.paiement);
                            this.paiement = paiement;
                        }
                        else {
                            this.exitpaiement = false;
                            this.nexitpaiement = true;
                        }
                        this.initPaiement = false;
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterPaiementErrComponent.prototype.endSearch = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.isSearching = false;
                this.exitpaiement = false;
                this.nexitpaiement = false;
                this.clickedPaiementIndex = -1;
                this.paiementColor.fill('light');
                //@ts-ignore
                document.getElementById("m-search").value = "";
                document.getElementById("no-search").setAttribute("hidden", "true");
                return [2 /*return*/];
            });
        });
    };
    ConsulterPaiementErrComponent.ctorParameters = function () { return [
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_3__["HttpClient"] },
        { type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_4__["Title"] }
    ]; };
    ConsulterPaiementErrComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-consulter-paiementerr',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./consulter-paiement.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./consulter-paiement.component.scss */ "./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_3__["HttpClient"],
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_4__["Title"]])
    ], ConsulterPaiementErrComponent);
    return ConsulterPaiementErrComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement.module.ts":
/*!***********************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement.module.ts ***!
  \***********************************************************************************/
/*! exports provided: ConsulterPaiementErrService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterPaiementErrService", function() { return ConsulterPaiementErrService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var angular_webstorage_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! angular-webstorage-service */ "./node_modules/angular-webstorage-service/bundles/angular-webstorage-service.es5.js");
/* harmony import */ var _consulter_paiement_routing_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./consulter-paiement-routing.module */ "./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement-routing.module.ts");
/* harmony import */ var _consulter_paiement_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./consulter-paiement.component */ "./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement.component.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _angular_fire_functions__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/fire/functions */ "./node_modules/@angular/fire/functions/index.js");
/* harmony import */ var _consulter_transactions_consulter_transactions_module__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../consulter-transactions/consulter-transactions.module */ "./src/app/demo/dashboard/consulter-transactions/consulter-transactions.module.ts");
/* harmony import */ var _consulter_demandes_details_demande_details_demande_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../consulter-demandes/details-demande/details-demande.module */ "./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.module.ts");
/* harmony import */ var _consulter_claims_claim_details_claim_details_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../consulter-claims/claim-details/claim-details.module */ "./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.module.ts");
/* harmony import */ var _consulter_notifications_consulter_notifications_module__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../consulter-notifications/consulter-notifications.module */ "./src/app/demo/dashboard/consulter-notifications/consulter-notifications.module.ts");















var ConsulterPaiementErrService = /** @class */ (function () {
    function ConsulterPaiementErrService() {
    }
    ConsulterPaiementErrService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _consulter_paiement_routing_module__WEBPACK_IMPORTED_MODULE_7__["ConsulterPaiementErrRoutingModule"],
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
                _consulter_paiement_component__WEBPACK_IMPORTED_MODULE_8__["ConsulterPaiementErrComponent"],
            ],
            providers: [],
        })
    ], ConsulterPaiementErrService);
    return ConsulterPaiementErrService;
}());



/***/ })

}]);
//# sourceMappingURL=consulter-paiementErr-consulter-paiement-module.js.map