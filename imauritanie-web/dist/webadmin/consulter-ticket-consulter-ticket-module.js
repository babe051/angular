(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["consulter-ticket-consulter-ticket-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-ticket/consulter-ticket.component.html":
/*!***********************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-ticket/consulter-ticket.component.html ***!
  \***********************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div *ngIf=\"!adminGotTheRole\" class=\"col-sm-12\">\n    <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\">\n        <h3>Vous ne posséde pas la permission de consulter les tickets!<br> Veuillez contacter votre administrateur pour cette permission</h3>\n    </app-alert>\n</div>\n\n<div *ngIf=\"adminGotTheRole\" class=\"row\" style=\"margin-left: -15px;\">\n    <div class=\"col-sm-12 m-b-15\">\n        <div id=\"main-search\" class=\"main-search open\">\n            <div class=\"input-group\">\n                <input type=\"text\" id=\"m-search\" class=\"form-control\" #searchInput placeholder=\"Chercher un ticket par le numéro de téléphone du bénéficiaire\" autocomplete=\"off\" onkeydown = \"if (event.keyCode == 13)\n                document.getElementById('click-search').click()\">\n                <!-- (keyup)=\"verifyingSearch($event)\"  -->\n                <!-- <input type=\"date\" id=\"createdDate\" #searchInputdate required=\"required\"> -->\n                <span id=\"click-search\" class=\"input-group-append search-btn btn btn-primary feather icon-search input-group-text\" (click)=\"Search(searchInput.value)\">\n                </span>\n                <span class=\"input-group-append search-btn btn btn-primary feather icon-cancel input-group-text\" [hidden]=\"!isSearching\" (click)=\"endSearch()\">\n                    <span aria-hidden=\"true\">×</span>\n                </span>\n            </div>\n        </div>\n        <div *ngIf=\"nexitticket\">\n            <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\" id=\"no-search\">\n                <h6>Aucune résultat trouvée</h6>\n            </app-alert>\n        </div>\n        \n\n\n\n    </div>\n    <div *ngIf=\"isSearching && !exitticket && !nexitticket\" class=\"col-md-12\" style=\"margin-top: 50px;display: flex;justify-content: center;\">\n            <div class=\"spinner-border\" role=\"status\" >\n                <span class=\"sr-only\">Loading...</span>\n            </div>            \n        \n    </div>\n    <div class=\"col-md-4\" *ngIf=\"exitticket\">\n        <app-card [options]=\"false\" cardTitle=\"Liste des tickets\">\n\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-350)+'px'\" [style.min-height]=\"(window.innerHeight-350)+'px'\">\n                <div class=\"divsearch\">\n                    <div class=\"search-bar\">\n                      <div class=\"col\">\n                        <input type=\"datetime-local\" [(ngModel)]=\"start\" placeholder=\"Start Date\" (ngChange)=\"onStartChange($event)\">\n                      </div>\n                      <div class=\"col\">\n                        <input type=\"datetime-local\" [(ngModel)]=\"end\" placeholder=\"End Date\" (ngChange)=\"onEndChange($event)\">\n                      </div>\n                      <div class=\"col\">\n                        <button class=\"search-button\" (click)=\"searchDateTicket(searchInput.value)\">Search</button>\n                      </div>\n                      <div class=\"row\" id=\"som\">\n                        <p>Total des tickets  </p>\n                        <p>{{somme}}</p>\n                        </div>\n                    </div>\n                  </div>\n                \n                <div class=\"text-center\" *ngIf=\"initTicket\">\n                    <div class=\"spinner-border\" role=\"status\">\n                        <span class=\"sr-only\">Loading...</span>\n                    </div>\n                </div>\n                <ng-container *ngFor=\"let ticket1 of ticketDate;let ticketIndex=index\" >\n                    <app-alert style=\"cursor: pointer;\" [type]=\"ticketColor[ticketIndex]\" (mouseenter)=\"hoverOntickets(ticketIndex)\" (mouseleave)=\"hoverOfftickets(ticketIndex)\" (click)=\"ticketClicked1(ticketIndex)\" *ngIf=\"ticket1.destinataire && (Numbersearch != ticket1.acheteur)\">\n                        <div class=\"row\" id=\"listeticket\" >\n                            <i class=\"col-md-12\" ng> {{ticket1.date1}}</i>\n                        </div>\n                    </app-alert>\n                    <app-alert style=\"cursor: pointer;\" [type]=\"ticketColor[ticketIndex]\" (mouseenter)=\"hoverOntickets(ticketIndex)\" (mouseleave)=\"hoverOfftickets(ticketIndex)\" (click)=\"ticketClicked1(ticketIndex)\" *ngIf=\"!ticket1.destinataire\">\n                        <div class=\"row\" id=\"listeticket\" >\n                            <i class=\"col-md-12\" ng> {{ticket1.date1}}</i>\n                        </div>\n                    </app-alert>\n                </ng-container>\n                <div *ngIf=\"showThirdDiv\">\n                <ng-container *ngFor=\"let ticket of ticket;let ticketIndex=index\" >\n                    <app-alert style=\"cursor: pointer;\" [type]=\"ticketColor[ticketIndex]\" (mouseenter)=\"hoverOntickets(ticketIndex)\" (mouseleave)=\"hoverOfftickets(ticketIndex)\" (click)=\"ticketClicked(ticketIndex)\" *ngIf=\"ticket.destinataire && (Numbersearch != ticket.acheteur)\">\n                        <div class=\"row\" id=\"listeticket\" >\n                            <i class=\"col-md-12\" ng> {{ticket.date}}</i>\n                        </div>\n                    </app-alert>\n                    <app-alert style=\"cursor: pointer;\" [type]=\"ticketColor[ticketIndex]\" (mouseenter)=\"hoverOntickets(ticketIndex)\" (mouseleave)=\"hoverOfftickets(ticketIndex)\" (click)=\"ticketClicked(ticketIndex)\" *ngIf=\"!ticket.destinataire\">\n                        <div class=\"row\" id=\"listeticket\" >\n                            <i class=\"col-md-12\" ng> {{ticket.date}}</i>\n                        </div>\n                    </app-alert>\n                </ng-container>\n                </div>\n            </perfect-scrollbar>\n        </app-card>\n    </div>\n    <div class=\"col-md-8\" *ngIf=\"clickedTicketIndex!==-1\">\n        <app-card [options]=\"false\" cardTitle=\"Détails du ticket\">\n            <div [style.max-height]=\"(window.innerHeight-350)+'px'\" [style.min-height]=\"(window.innerHeight-350)+'px'\">\n                <div id=\"loading\">\n                    \n                </div>\n                <ngb-tabset>\n                    <ngb-tab title=\"Informations\">\n                        <ng-template ngbTabContent>\n                        <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                            <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.id\">\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>Id Ticket</i></app-alert>\n                                </div>\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>{{clickedticket.id}}</i></app-alert>\n                                </div>\n                                \n                            </div>\n                            <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.idTrans\">\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>id Transaction ticket</i></app-alert>\n                                </div>\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>{{clickedticket.idTrans}}</i></app-alert>\n                                </div>\n                                \n                            </div>\n                            <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.idTransMasrvi\">\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>id Transaction Masrvi</i></app-alert>\n                                </div>\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>{{clickedticket.idTransMasrvi}}</i></app-alert>\n                                </div>\n                                \n                            </div>\n                            <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.idTransBankily\">\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>id Transaction Bankily</i></app-alert>\n                                </div>\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>{{clickedticket.idTransBankily}}</i></app-alert>\n                                </div>\n                                \n                            </div>\n                            <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.created\">\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>Date du création</i></app-alert>\n                                </div>\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>{{timestampToDate(clickedticket.created)}}</i></app-alert>\n                                </div>\n                                \n                            </div>\n                            <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.destinataire\">\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>Benéficiaire</i></app-alert>\n                                </div>\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>{{destinataire}}</i></app-alert>\n                                </div>\n                                \n                            </div>\n                            <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.acheteur\">\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>Acheteur</i></app-alert>\n                                </div>\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>{{clickedticket.acheteur}}</i></app-alert>\n                                </div>\n                                \n                            </div>\n\n                            \n                            \n                            \n                            <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.montant\">\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>Montant</i></app-alert>\n                                </div>\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>{{clickedticket.montant}}</i></app-alert>\n                                </div>\n                                \n                            </div>\n                            \n                            <div class=\"row\" style=\"width: 100%\" *ngIf=\"StatusQr\">\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>Type du ticket</i></app-alert>\n                                </div>\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>{{StatusQr}}</i></app-alert>\n                                </div>\n                                \n                            </div>\n                            <div class=\"row\" style=\"width: 100%\" *ngIf=\"validite\">\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>Nombre de validité restant</i></app-alert>\n                                </div>\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>{{validite}}</i></app-alert>\n                                </div>\n                                \n                            </div>\n                            <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.shortLink\">\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>lien vers le QrCode </i></app-alert>\n                                </div>\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><a href=\"{{clickedticket.shortLink}}\" target=\"_blank\">cliquer ici</a></app-alert>\n                                </div>\n                                \n                            </div>\n                            \n\n                            \n\n                            <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.updated\">\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>Date du dernier mise à jour</i></app-alert>\n                                </div>\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>{{timestampToDate(clickedticket.updated)}}</i></app-alert>\n                                </div>\n                                \n                            </div>\n                            <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedticket.created\">\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>Date d'expiration </i></app-alert>\n                                </div>\n                                <div class=\"col-md-5\">\n                                    <app-alert type=\"light\"><i>{{timestampToDate(clickedticket.date_exp)}}</i></app-alert>\n                                </div>\n                                \n                            </div>\n                            \n\n                            \n                            \n\n                        \n                      \n                      \n                       \n\n                        \n                    </perfect-scrollbar>\n                </ng-template>\n                </ngb-tab>\n                <ngb-tab title=\"SMS\" *ngIf=\"adminCanSeeSMS\">\n                    <ng-template ngbTabContent>\n                        <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                           \n                                        \n                                        <div class=\"table-responsive\">\n                                            <table class=\"table\">\n                                                <thead>\n                                                    <tr>\n                                                        <th>Benéficiaire</th>\n                                                        <th>Id du message</th>\n                                                        <th>Le message</th>\n                                                        <th></th>\n                                                    </tr>\n                                                </thead>\n                                                <tbody>\n                                                    <ng-container >\n                                                        <ng-container *ngFor=\"let sms of ticketLastSms;let smsindex=index\">\n                                                            <tr>\n                                                                <th>{{sms.destinataire}}</th>\n                                                                <th>{{sms.id}}</th>\n                                                                <th>{{smsdata}} <a href=\"{{smslink}}\" target=\"_blank\">lien</a></th>\n                                                                \n                                                               \n                                                            </tr>\n                                                            \n                                                        </ng-container>\n                                                    </ng-container>\n                        \n                        \n                                                </tbody>\n                                            </table>\n                                        </div>\n                                   \n                           \n                        </perfect-scrollbar>\n                    </ng-template>\n                </ngb-tab>\n                </ngb-tabset>\n            </div>\n        </app-card>\n    </div>\n</div>\n\n");

/***/ }),

/***/ "./src/app/demo/dashboard/consulter-ticket/consulter-ticket-routing.module.ts":
/*!************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-ticket/consulter-ticket-routing.module.ts ***!
  \************************************************************************************/
/*! exports provided: ConsulterTicketRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterTicketRoutingModule", function() { return ConsulterTicketRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _consulter_ticket_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./consulter-ticket.component */ "./src/app/demo/dashboard/consulter-ticket/consulter-ticket.component.ts");




var routes = [
    {
        path: '',
        component: _consulter_ticket_component__WEBPACK_IMPORTED_MODULE_3__["ConsulterTicketComponent"]
    }
];
var ConsulterTicketRoutingModule = /** @class */ (function () {
    function ConsulterTicketRoutingModule() {
    }
    ConsulterTicketRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], ConsulterTicketRoutingModule);
    return ConsulterTicketRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-ticket/consulter-ticket.component.scss":
/*!*********************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-ticket/consulter-ticket.component.scss ***!
  \*********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("i {\n  color: black;\n  font-style: normal;\n  font-weight: bold;\n}\n\n.app-alert.alert {\n  color: black;\n}\n\nimg {\n  width: 25px;\n  cursor: pointer;\n}\n\n.row {\n  margin: 0px;\n}\n\n.alert-border {\n  border: solid lightgrey 1px;\n  border-radius: 10px;\n  padding: 2px;\n}\n\n.card.ng-star-inserted {\n  margin-bottom: 0px;\n}\n\n#arrow-down i {\n  left: 50%;\n  bottom: 20px;\n  font-size: 32px;\n  width: 32px;\n  height: 32px;\n  text-align: center;\n  margin-left: -16px;\n  /* animation */\n  position: relative;\n  -webkit-animation-name: downicon;\n          animation-name: downicon;\n  -webkit-animation-duration: 4s;\n          animation-duration: 4s;\n  -webkit-animation-iteration-count: infinite;\n          animation-iteration-count: infinite;\n  /* end animation */\n}\n\n#arrow-down i:hover,\n#arrow-down i:focus {\n  color: green;\n}\n\n@-webkit-keyframes downicon {\n  0% {\n    color: black;\n    top: 0px;\n  }\n  75% {\n    color: #f4c613;\n    top: 10px;\n  }\n  100% {\n    color: #f4c613;\n    top: 0px;\n  }\n}\n\n@keyframes downicon {\n  0% {\n    color: black;\n    top: 0px;\n  }\n  75% {\n    color: #f4c613;\n    top: 10px;\n  }\n  100% {\n    color: #f4c613;\n    top: 0px;\n  }\n}\n\n/* ===================== make div disaled ================ */\n\ndiv[disabled] {\n  pointer-events: none;\n  opacity: 0.6;\n  filter: alpha(opacity=50);\n  zoom: 1;\n  -ms-filter: \"progid:DXImageTransform.Microsoft.Alpha(Opacity=50)\";\n  -moz-opacity: 0.5;\n  -khtml-opacity: 0.5;\n}\n\n/* Removes the clear button from date inputs */\n\ninput[type=date]::-webkit-clear-button {\n  display: none;\n}\n\n/* Removes the spin button */\n\ninput[type=date]::-webkit-inner-spin-button {\n  display: none;\n}\n\n/* Always display the drop down caret */\n\ninput[type=date]::-webkit-calendar-picker-indicator {\n  color: green;\n}\n\n/* A few custom styles for date inputs */\n\ninput[type=date] {\n  -moz-appearance: none;\n       appearance: none;\n  -webkit-appearance: none;\n  padding: 0.3rem 0.95rem;\n  font-size: 0.875rem;\n  font-weight: 400;\n  line-height: 1.5;\n  color: #495057;\n  font-family: \"Helvetica\", arial, sans-serif;\n  background-clip: padding-box;\n  border: 1px solid #ced4da;\n  border-radius: 2px;\n  background: #fff;\n  display: inline-block !important;\n  visibility: visible !important;\n}\n\ninput[type=date], focus {\n  color: gray;\n  box-shadow: none;\n  -webkit-box-shadow: none;\n  -moz-box-shadow: none;\n}\n\n/* ===================== make div disaled ================ */\n\n.divsearch {\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-orient: vertical;\n  -webkit-box-direction: normal;\n          flex-direction: column;\n  -webkit-box-align: center;\n          align-items: center;\n}\n\n.search-bar {\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-orient: vertical;\n  -webkit-box-direction: normal;\n          flex-direction: column;\n  -webkit-box-align: center;\n          align-items: center;\n}\n\n.col {\n  margin-bottom: 10px;\n}\n\n.input-field {\n  padding: 8px;\n  border: 1px solid #ccc;\n  border-radius: 4px;\n  width: 180px;\n}\n\n.search-button {\n  padding: 8px 16px;\n  background-color: #4CAF50;\n  color: #fff;\n  border: none;\n  border-radius: 4px;\n  cursor: pointer;\n}\n\n.search-button:hover {\n  background-color: #45a049;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvY29uc3VsdGVyLXRpY2tldC9jb25zdWx0ZXItdGlja2V0LmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9kZW1vL2Rhc2hib2FyZC9jb25zdWx0ZXItdGlja2V0L2NvbnN1bHRlci10aWNrZXQuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxZQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtBQ0NKOztBREdJO0VBQ0ksWUFBQTtBQ0FSOztBRElBO0VBQ0ksV0FBQTtFQUNBLGVBQUE7QUNESjs7QURJQTtFQUNJLFdBQUE7QUNESjs7QURJQTtFQUNJLDJCQUFBO0VBQ0EsbUJBQUE7RUFDQSxZQUFBO0FDREo7O0FES0k7RUFDSSxrQkFBQTtBQ0ZSOztBRE1BO0VBRUksU0FBQTtFQUNBLFlBQUE7RUFFQSxlQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGtCQUFBO0VBRUEsY0FBQTtFQUNBLGtCQUFBO0VBQ0EsZ0NBQUE7VUFBQSx3QkFBQTtFQUNBLDhCQUFBO1VBQUEsc0JBQUE7RUFDQSwyQ0FBQTtVQUFBLG1DQUFBO0VBQ0Esa0JBQUE7QUNOSjs7QURTQTs7RUFFSSxZQUFBO0FDTko7O0FEU0E7RUFDSTtJQUdJLFlBQUE7SUFDQSxRQUFBO0VDUk47RURVRTtJQUNJLGNBQUE7SUFFQSxTQUFBO0VDVE47RURXRTtJQUNJLGNBQUE7SUFFQSxRQUFBO0VDVk47QUFDRjs7QUROQTtFQUNJO0lBR0ksWUFBQTtJQUNBLFFBQUE7RUNSTjtFRFVFO0lBQ0ksY0FBQTtJQUVBLFNBQUE7RUNUTjtFRFdFO0lBQ0ksY0FBQTtJQUVBLFFBQUE7RUNWTjtBQUNGOztBRGNBLDREQUFBOztBQUVBO0VBQ0ksb0JBQUE7RUFDQSxZQUFBO0VBR0EseUJBQUE7RUFDQSxPQUFBO0VBQ0EsaUVBQUE7RUFDQSxpQkFBQTtFQUNBLG1CQUFBO0FDZko7O0FEaUJBLDhDQUFBOztBQUNBO0VBQ0ksYUFBQTtBQ2RKOztBRGlCQSw0QkFBQTs7QUFDQTtFQUNJLGFBQUE7QUNkSjs7QURpQkEsdUNBQUE7O0FBQ0E7RUFDSSxZQUFBO0FDZEo7O0FEaUJBLHdDQUFBOztBQUNBO0VBQ0kscUJBQUE7T0FBQSxnQkFBQTtFQUNBLHdCQUFBO0VBQ0EsdUJBQUE7RUFDQSxtQkFBQTtFQUNBLGdCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxjQUFBO0VBQ0EsMkNBQUE7RUFDQSw0QkFBQTtFQUNBLHlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtFQUNBLGdDQUFBO0VBQ0EsOEJBQUE7QUNkSjs7QURpQkE7RUFDSSxXQUFBO0VBQ0EsZ0JBQUE7RUFDQSx3QkFBQTtFQUNBLHFCQUFBO0FDZEo7O0FEa0JBLDREQUFBOztBQUVBO0VBQ0ksb0JBQUE7RUFBQSxhQUFBO0VBQ0EsNEJBQUE7RUFBQSw2QkFBQTtVQUFBLHNCQUFBO0VBQ0EseUJBQUE7VUFBQSxtQkFBQTtBQ2hCSjs7QURtQkU7RUFDRSxvQkFBQTtFQUFBLGFBQUE7RUFDQSw0QkFBQTtFQUFBLDZCQUFBO1VBQUEsc0JBQUE7RUFDQSx5QkFBQTtVQUFBLG1CQUFBO0FDaEJKOztBRG1CRTtFQUNFLG1CQUFBO0FDaEJKOztBRG1CRTtFQUNFLFlBQUE7RUFDQSxzQkFBQTtFQUNBLGtCQUFBO0VBQ0EsWUFBQTtBQ2hCSjs7QURtQkU7RUFDRSxpQkFBQTtFQUNBLHlCQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGVBQUE7QUNoQko7O0FEbUJFO0VBQ0UseUJBQUE7QUNoQkoiLCJmaWxlIjoic3JjL2FwcC9kZW1vL2Rhc2hib2FyZC9jb25zdWx0ZXItdGlja2V0L2NvbnN1bHRlci10aWNrZXQuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJpIHtcbiAgICBjb2xvcjogYmxhY2s7XG4gICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuXG4uYXBwLWFsZXJ0IHtcbiAgICAmLmFsZXJ0IHtcbiAgICAgICAgY29sb3I6IGJsYWNrO1xuICAgIH1cbn1cblxuaW1nIHtcbiAgICB3aWR0aDogMjVweDtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5yb3cge1xuICAgIG1hcmdpbjogMHB4O1xufVxuXG4uYWxlcnQtYm9yZGVyIHtcbiAgICBib3JkZXI6IHNvbGlkIGxpZ2h0Z3JleSAxcHg7XG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgICBwYWRkaW5nOiAycHg7XG59XG5cbi5jYXJkIHtcbiAgICAmLm5nLXN0YXItaW5zZXJ0ZWQge1xuICAgICAgICBtYXJnaW4tYm90dG9tOiAwcHg7XG4gICAgfVxufVxuXG4jYXJyb3ctZG93biBpIHtcbiAgICAvL3Bvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBsZWZ0OiA1MCU7XG4gICAgYm90dG9tOiAyMHB4O1xuICAgIC8vY29sb3I6ICNmNGM2MTM7XG4gICAgZm9udC1zaXplOiAzMnB4O1xuICAgIHdpZHRoOiAzMnB4O1xuICAgIGhlaWdodDogMzJweDtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgbWFyZ2luLWxlZnQ6IC0xNnB4O1xuICAgIC8vKnotaW5kZXg6IDE7XG4gICAgLyogYW5pbWF0aW9uICovXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIGFuaW1hdGlvbi1uYW1lOiBkb3duaWNvbjtcbiAgICBhbmltYXRpb24tZHVyYXRpb246IDRzO1xuICAgIGFuaW1hdGlvbi1pdGVyYXRpb24tY291bnQ6IGluZmluaXRlO1xuICAgIC8qIGVuZCBhbmltYXRpb24gKi9cbn1cblxuI2Fycm93LWRvd24gaTpob3ZlcixcbiNhcnJvdy1kb3duIGk6Zm9jdXMge1xuICAgIGNvbG9yOiBncmVlbjtcbn1cblxuQGtleWZyYW1lcyBkb3duaWNvbiB7XG4gICAgMCUge1xuICAgICAgICAvL2JhY2tncm91bmQtY29sb3I6IGRhcmtzbGF0ZWdyZXk7XG4gICAgICAgIC8vbGVmdDogMHB4O1xuICAgICAgICBjb2xvcjogYmxhY2s7XG4gICAgICAgIHRvcDogMHB4O1xuICAgIH1cbiAgICA3NSUge1xuICAgICAgICBjb2xvcjogI2Y0YzYxMztcbiAgICAgICAgLy8gbGVmdDogMHB4O1xuICAgICAgICB0b3A6IDEwcHg7XG4gICAgfVxuICAgIDEwMCUge1xuICAgICAgICBjb2xvcjogI2Y0YzYxMztcbiAgICAgICAgLy8gbGVmdDogMHB4O1xuICAgICAgICB0b3A6IDBweDtcbiAgICB9XG59XG5cblxuLyogPT09PT09PT09PT09PT09PT09PT09IG1ha2UgZGl2IGRpc2FsZWQgPT09PT09PT09PT09PT09PSAqL1xuXG5kaXZbZGlzYWJsZWRdIHtcbiAgICBwb2ludGVyLWV2ZW50czogbm9uZTtcbiAgICBvcGFjaXR5OiAwLjY7XG4gICAgLy8gYmFja2dyb3VuZDogcmdiYSgyMDAsIDU0LCA1NCwgMC41KTtcbiAgICAvL2JhY2tncm91bmQtY29sb3I6IHllbGxvdztcbiAgICBmaWx0ZXI6IGFscGhhKG9wYWNpdHk9NTApO1xuICAgIHpvb206IDE7XG4gICAgLW1zLWZpbHRlcjogXCJwcm9naWQ6RFhJbWFnZVRyYW5zZm9ybS5NaWNyb3NvZnQuQWxwaGEoT3BhY2l0eT01MClcIjtcbiAgICAtbW96LW9wYWNpdHk6IDAuNTtcbiAgICAta2h0bWwtb3BhY2l0eTogMC41O1xufVxuLyogUmVtb3ZlcyB0aGUgY2xlYXIgYnV0dG9uIGZyb20gZGF0ZSBpbnB1dHMgKi9cbmlucHV0W3R5cGU9XCJkYXRlXCJdOjotd2Via2l0LWNsZWFyLWJ1dHRvbiB7XG4gICAgZGlzcGxheTogbm9uZTtcbn1cblxuLyogUmVtb3ZlcyB0aGUgc3BpbiBidXR0b24gKi9cbmlucHV0W3R5cGU9XCJkYXRlXCJdOjotd2Via2l0LWlubmVyLXNwaW4tYnV0dG9uIHsgXG4gICAgZGlzcGxheTogbm9uZTtcbn1cblxuLyogQWx3YXlzIGRpc3BsYXkgdGhlIGRyb3AgZG93biBjYXJldCAqL1xuaW5wdXRbdHlwZT1cImRhdGVcIl06Oi13ZWJraXQtY2FsZW5kYXItcGlja2VyLWluZGljYXRvciB7XG4gICAgY29sb3I6IGdyZWVuO1xufVxuXG4vKiBBIGZldyBjdXN0b20gc3R5bGVzIGZvciBkYXRlIGlucHV0cyAqL1xuaW5wdXRbdHlwZT1cImRhdGVcIl0ge1xuICAgIGFwcGVhcmFuY2U6IG5vbmU7XG4gICAgLXdlYmtpdC1hcHBlYXJhbmNlOiBub25lO1xuICAgIHBhZGRpbmc6IDAuMzAwcmVtIDAuOTVyZW07XG4gICAgZm9udC1zaXplOiAwLjg3NXJlbTtcbiAgICBmb250LXdlaWdodDogNDAwO1xuICAgIGxpbmUtaGVpZ2h0OiAxLjU7XG4gICAgY29sb3I6ICM0OTUwNTc7XG4gICAgZm9udC1mYW1pbHk6IFwiSGVsdmV0aWNhXCIsIGFyaWFsLCBzYW5zLXNlcmlmO1xuICAgIGJhY2tncm91bmQtY2xpcDogcGFkZGluZy1ib3g7XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2NlZDRkYTtcbiAgICBib3JkZXItcmFkaXVzOiAycHg7XG4gICAgYmFja2dyb3VuZDojZmZmO1xuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jayAhaW1wb3J0YW50O1xuICAgIHZpc2liaWxpdHk6IHZpc2libGUgIWltcG9ydGFudDtcbn1cblxuaW5wdXRbdHlwZT1cImRhdGVcIl0sIGZvY3VzIHtcbiAgICBjb2xvcjogZ3JheTtcbiAgICBib3gtc2hhZG93OiBub25lO1xuICAgIC13ZWJraXQtYm94LXNoYWRvdzogbm9uZTtcbiAgICAtbW96LWJveC1zaGFkb3c6IG5vbmU7XG59XG4gIFxuXG4vKiA9PT09PT09PT09PT09PT09PT09PT0gbWFrZSBkaXYgZGlzYWxlZCA9PT09PT09PT09PT09PT09ICovXG5cbi5kaXZzZWFyY2gge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICB9XG4gIFxuICAuc2VhcmNoLWJhciB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIH1cbiAgXG4gIC5jb2wge1xuICAgIG1hcmdpbi1ib3R0b206IDEwcHg7XG4gIH1cbiAgXG4gIC5pbnB1dC1maWVsZCB7XG4gICAgcGFkZGluZzogOHB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XG4gICAgYm9yZGVyLXJhZGl1czogNHB4O1xuICAgIHdpZHRoOiAxODBweDtcbiAgfVxuICBcbiAgLnNlYXJjaC1idXR0b24ge1xuICAgIHBhZGRpbmc6IDhweCAxNnB4O1xuICAgIGJhY2tncm91bmQtY29sb3I6ICM0Q0FGNTA7XG4gICAgY29sb3I6ICNmZmY7XG4gICAgYm9yZGVyOiBub25lO1xuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gIH1cbiAgXG4gIC5zZWFyY2gtYnV0dG9uOmhvdmVyIHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjNDVhMDQ5O1xuICB9IiwiaSB7XG4gIGNvbG9yOiBibGFjaztcbiAgZm9udC1zdHlsZTogbm9ybWFsO1xuICBmb250LXdlaWdodDogYm9sZDtcbn1cblxuLmFwcC1hbGVydC5hbGVydCB7XG4gIGNvbG9yOiBibGFjaztcbn1cblxuaW1nIHtcbiAgd2lkdGg6IDI1cHg7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLnJvdyB7XG4gIG1hcmdpbjogMHB4O1xufVxuXG4uYWxlcnQtYm9yZGVyIHtcbiAgYm9yZGVyOiBzb2xpZCBsaWdodGdyZXkgMXB4O1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICBwYWRkaW5nOiAycHg7XG59XG5cbi5jYXJkLm5nLXN0YXItaW5zZXJ0ZWQge1xuICBtYXJnaW4tYm90dG9tOiAwcHg7XG59XG5cbiNhcnJvdy1kb3duIGkge1xuICBsZWZ0OiA1MCU7XG4gIGJvdHRvbTogMjBweDtcbiAgZm9udC1zaXplOiAzMnB4O1xuICB3aWR0aDogMzJweDtcbiAgaGVpZ2h0OiAzMnB4O1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIG1hcmdpbi1sZWZ0OiAtMTZweDtcbiAgLyogYW5pbWF0aW9uICovXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgYW5pbWF0aW9uLW5hbWU6IGRvd25pY29uO1xuICBhbmltYXRpb24tZHVyYXRpb246IDRzO1xuICBhbmltYXRpb24taXRlcmF0aW9uLWNvdW50OiBpbmZpbml0ZTtcbiAgLyogZW5kIGFuaW1hdGlvbiAqL1xufVxuXG4jYXJyb3ctZG93biBpOmhvdmVyLFxuI2Fycm93LWRvd24gaTpmb2N1cyB7XG4gIGNvbG9yOiBncmVlbjtcbn1cblxuQGtleWZyYW1lcyBkb3duaWNvbiB7XG4gIDAlIHtcbiAgICBjb2xvcjogYmxhY2s7XG4gICAgdG9wOiAwcHg7XG4gIH1cbiAgNzUlIHtcbiAgICBjb2xvcjogI2Y0YzYxMztcbiAgICB0b3A6IDEwcHg7XG4gIH1cbiAgMTAwJSB7XG4gICAgY29sb3I6ICNmNGM2MTM7XG4gICAgdG9wOiAwcHg7XG4gIH1cbn1cbi8qID09PT09PT09PT09PT09PT09PT09PSBtYWtlIGRpdiBkaXNhbGVkID09PT09PT09PT09PT09PT0gKi9cbmRpdltkaXNhYmxlZF0ge1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcbiAgb3BhY2l0eTogMC42O1xuICBmaWx0ZXI6IGFscGhhKG9wYWNpdHk9NTApO1xuICB6b29tOiAxO1xuICAtbXMtZmlsdGVyOiBcInByb2dpZDpEWEltYWdlVHJhbnNmb3JtLk1pY3Jvc29mdC5BbHBoYShPcGFjaXR5PTUwKVwiO1xuICAtbW96LW9wYWNpdHk6IDAuNTtcbiAgLWtodG1sLW9wYWNpdHk6IDAuNTtcbn1cblxuLyogUmVtb3ZlcyB0aGUgY2xlYXIgYnV0dG9uIGZyb20gZGF0ZSBpbnB1dHMgKi9cbmlucHV0W3R5cGU9ZGF0ZV06Oi13ZWJraXQtY2xlYXItYnV0dG9uIHtcbiAgZGlzcGxheTogbm9uZTtcbn1cblxuLyogUmVtb3ZlcyB0aGUgc3BpbiBidXR0b24gKi9cbmlucHV0W3R5cGU9ZGF0ZV06Oi13ZWJraXQtaW5uZXItc3Bpbi1idXR0b24ge1xuICBkaXNwbGF5OiBub25lO1xufVxuXG4vKiBBbHdheXMgZGlzcGxheSB0aGUgZHJvcCBkb3duIGNhcmV0ICovXG5pbnB1dFt0eXBlPWRhdGVdOjotd2Via2l0LWNhbGVuZGFyLXBpY2tlci1pbmRpY2F0b3Ige1xuICBjb2xvcjogZ3JlZW47XG59XG5cbi8qIEEgZmV3IGN1c3RvbSBzdHlsZXMgZm9yIGRhdGUgaW5wdXRzICovXG5pbnB1dFt0eXBlPWRhdGVdIHtcbiAgYXBwZWFyYW5jZTogbm9uZTtcbiAgLXdlYmtpdC1hcHBlYXJhbmNlOiBub25lO1xuICBwYWRkaW5nOiAwLjNyZW0gMC45NXJlbTtcbiAgZm9udC1zaXplOiAwLjg3NXJlbTtcbiAgZm9udC13ZWlnaHQ6IDQwMDtcbiAgbGluZS1oZWlnaHQ6IDEuNTtcbiAgY29sb3I6ICM0OTUwNTc7XG4gIGZvbnQtZmFtaWx5OiBcIkhlbHZldGljYVwiLCBhcmlhbCwgc2Fucy1zZXJpZjtcbiAgYmFja2dyb3VuZC1jbGlwOiBwYWRkaW5nLWJveDtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NlZDRkYTtcbiAgYm9yZGVyLXJhZGl1czogMnB4O1xuICBiYWNrZ3JvdW5kOiAjZmZmO1xuICBkaXNwbGF5OiBpbmxpbmUtYmxvY2sgIWltcG9ydGFudDtcbiAgdmlzaWJpbGl0eTogdmlzaWJsZSAhaW1wb3J0YW50O1xufVxuXG5pbnB1dFt0eXBlPWRhdGVdLCBmb2N1cyB7XG4gIGNvbG9yOiBncmF5O1xuICBib3gtc2hhZG93OiBub25lO1xuICAtd2Via2l0LWJveC1zaGFkb3c6IG5vbmU7XG4gIC1tb3otYm94LXNoYWRvdzogbm9uZTtcbn1cblxuLyogPT09PT09PT09PT09PT09PT09PT09IG1ha2UgZGl2IGRpc2FsZWQgPT09PT09PT09PT09PT09PSAqL1xuLmRpdnNlYXJjaCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG5cbi5zZWFyY2gtYmFyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cblxuLmNvbCB7XG4gIG1hcmdpbi1ib3R0b206IDEwcHg7XG59XG5cbi5pbnB1dC1maWVsZCB7XG4gIHBhZGRpbmc6IDhweDtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NjYztcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xuICB3aWR0aDogMTgwcHg7XG59XG5cbi5zZWFyY2gtYnV0dG9uIHtcbiAgcGFkZGluZzogOHB4IDE2cHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICM0Q0FGNTA7XG4gIGNvbG9yOiAjZmZmO1xuICBib3JkZXI6IG5vbmU7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4uc2VhcmNoLWJ1dHRvbjpob3ZlciB7XG4gIGJhY2tncm91bmQtY29sb3I6ICM0NWEwNDk7XG59Il19 */");

/***/ }),

/***/ "./src/app/demo/dashboard/consulter-ticket/consulter-ticket.component.ts":
/*!*******************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-ticket/consulter-ticket.component.ts ***!
  \*******************************************************************************/
/*! exports provided: ConsulterTicketComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterTicketComponent", function() { return ConsulterTicketComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var src_Models_qrcode__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Models/qrcode */ "./src/Models/qrcode.ts");
/* harmony import */ var _ConsulterTicketService__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./ConsulterTicketService */ "./src/app/demo/dashboard/consulter-ticket/ConsulterTicketService.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");







var ConsulterTicketComponent = /** @class */ (function () {
    function ConsulterTicketComponent(http, titleService) {
        this.http = http;
        this.titleService = titleService;
        this.window = window;
        this.propertie = "";
        this.ticket = [];
        this.ticketDate = [];
        this.ticketColor = [];
        this.exitticket = false;
        this.nexitticket = false;
        this.clickedTicketIndex = -1;
        this.clickedticket = new src_Models_qrcode__WEBPACK_IMPORTED_MODULE_2__["Qrcode"]();
        this.clickedticketQrcode = new src_Models_qrcode__WEBPACK_IMPORTED_MODULE_2__["Qrcode"]();
        this.initTrans = false;
        this.initDems = false;
        this.initTicket = false;
        this.initQrcode = false;
        this.existeQrcode = true;
        this.DataDec = new src_Models_qrcode__WEBPACK_IMPORTED_MODULE_2__["Qrcode"]();
        this.existeSms = true;
        this.ticketLastQrcode = [];
        this.ticketLastSms = [];
        this.mnt = [];
        this.smsdata = "";
        this.destinataire = "";
        this.smslink = "";
        this.numero = "";
        this.search = "";
        this.Status = "";
        this.initSms = false;
        this.adminGotTheRole = false;
        this.adminCanSeeQrCodes = false;
        this.adminCanSeeSMS = false;
        this.ConsultationAvencer = false;
        this.isSearching = false;
        this.showThirdDiv = true;
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_6__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_6__["RolesId"].Tickets_Consultation) !== -1) {
            this.adminGotTheRole = true;
            if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_6__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_6__["RolesId"].QrCodes_Consultation) !== -1) {
                this.adminCanSeeQrCodes = true;
            }
            if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_6__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_6__["RolesId"].SMS_Consultation) !== -1) {
                this.adminCanSeeSMS = true;
            }
        }
    }
    ConsulterTicketComponent.prototype.ngOnInit = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.titleService.setTitle("Consulter Les Tikets");
                this.start = new Date();
                this.end = new Date();
                if (this.adminGotTheRole) {
                    //this.initializeUsers()
                }
                return [2 /*return*/];
            });
        });
    };
    ConsulterTicketComponent.prototype.onStartChange = function (event) {
        this.start = new Date(event.target.value);
    };
    ConsulterTicketComponent.prototype.onEndChange = function (event) {
        this.end = new Date(event.target.value);
    };
    ConsulterTicketComponent.prototype.hoverOntickets = function (ticketIndex) {
        if (ticketIndex !== this.clickedTicketIndex)
            this.ticketColor[ticketIndex] = "primary";
    };
    ConsulterTicketComponent.prototype.hoverOfftickets = function (ticketIndex) {
        if (ticketIndex === this.clickedTicketIndex) {
            this.ticketColor[ticketIndex] = "primary";
        }
        else {
            this.ticketColor[ticketIndex] = "light";
        }
    };
    ConsulterTicketComponent.prototype.ticketClicked = function (ticketIndex) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                if (this.clickedTicketIndex !== ticketIndex) {
                    this.clickedticket = this.ticket[ticketIndex];
                    this.ticketColor.fill('light');
                    this.clickedTicketIndex = ticketIndex;
                    this.ticketColor[ticketIndex] = "primary";
                    this.ticketLastQrcode = [];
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
                    this.initialiazeSms();
                }
                return [2 /*return*/];
            });
        });
    };
    ConsulterTicketComponent.prototype.initialiazeSms = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var e_1, _a, result, _b, _c, sms, message, datasms;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_d) {
                switch (_d.label) {
                    case 0:
                        this.initSms = true;
                        if (!(this.clickedTicketIndex != -1)) return [3 /*break*/, 2];
                        this.ticketLastSms = [];
                        if (this.clickedticket.hasOwnProperty('destinataire') && (this.Numbersearch != this.clickedticket.acheteur)) {
                            if (this.clickedticket.destinataire.length <= 8) {
                                this.numero = "+222" + this.clickedticket.destinataire;
                            }
                            else if (this.clickedticket.destinataire.length == 11) {
                                this.numero = "+" + this.clickedticket.destinataire;
                            }
                            else {
                                this.numero = this.clickedticket.destinataire;
                            }
                        }
                        else {
                            this.numero = this.clickedticket.acheteur;
                        }
                        return [4 /*yield*/, _ConsulterTicketService__WEBPACK_IMPORTED_MODULE_3__["ConsulterTicketService"].searchSMS(this.http, this.numero)];
                    case 1:
                        result = _d.sent();
                        this.ticketLastSms = (result.sms ? Object.values(result.sms) : []);
                        if (this.ticketLastSms.length != 0) {
                            this.existeSms = true;
                            try {
                                for (_b = tslib__WEBPACK_IMPORTED_MODULE_0__["__values"](this.ticketLastSms), _c = _b.next(); !_c.done; _c = _b.next()) {
                                    sms = _c.value;
                                    message = sms.msg;
                                    datasms = message.split("lien: ");
                                    this.smslink = datasms[1];
                                    this.smsdata = datasms[0];
                                }
                            }
                            catch (e_1_1) { e_1 = { error: e_1_1 }; }
                            finally {
                                try {
                                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                                }
                                finally { if (e_1) throw e_1.error; }
                            }
                        }
                        else {
                            this.existeSms = false;
                        }
                        _d.label = 2;
                    case 2:
                        this.existeSms = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterTicketComponent.prototype.timestampToDate = function (timestamp) {
        var date = new Date(timestamp);
        return this.valueOf(date.getDate()) + "/" + this.valueOf(date.getMonth().valueOf() + 1) + "/" + date.getFullYear() + " - " + this.valueOf(date.getHours()) + ":" + this.valueOf(date.getMinutes()) + ":" + this.valueOf(date.getSeconds());
    };
    ConsulterTicketComponent.prototype.valueOf = function (i) {
        if (i < 10) {
            return "0" + i;
        }
        return i.toString();
    };
    ConsulterTicketComponent.prototype.ngAfterViewInit = function () { };
    ConsulterTicketComponent.prototype.searchDateTicket = function (search) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var time1, time2, resultticketdate, ticketDate, i, time00, date, som, e_2;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        this.ticketDate = [];
                        time1 = Date.parse(this.start.toString());
                        time2 = Date.parse(this.end.toString());
                        return [4 /*yield*/, _ConsulterTicketService__WEBPACK_IMPORTED_MODULE_3__["ConsulterTicketService"].getTicketByDate(this.http, time1, time2, search)];
                    case 1:
                        resultticketdate = _a.sent();
                        ticketDate = resultticketdate.ticket;
                        this.ticketDate = ticketDate ? Object.values(ticketDate) : [];
                        for (i = 0; i < this.ticketDate.length; i++) {
                            time00 = this.ticketDate[i].created;
                            date = new Date(time00);
                            this.ticketDate[i].date1 = date.toLocaleString();
                        }
                        this.somme = this.ticketDate.length;
                        som = document.getElementById("som");
                        if (som.style.display === "none") {
                            som.style.display = "block";
                        }
                        this.showThirdDiv = false;
                        console.log(this.ticketDate.length);
                        console.log("iiiiiiiiiiiiiiiiii");
                        console.log(search);
                        console.log(ticketDate);
                        console.log(time1);
                        console.log(time2);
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
    ConsulterTicketComponent.prototype.ticketClicked1 = function (ticketIndex) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                if (this.clickedTicketIndex !== ticketIndex) {
                    this.clickedticket = this.ticketDate[ticketIndex];
                    this.ticketColor.fill('light');
                    this.clickedTicketIndex = ticketIndex;
                    this.ticketColor[ticketIndex] = "primary";
                    this.ticketLastQrcode = [];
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
                    this.initialiazeSms();
                }
                return [2 /*return*/];
            });
        });
    };
    ConsulterTicketComponent.prototype.Search = function (search) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var Nsearch, result, ticket, i, time00, date;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(search !== '')) return [3 /*break*/, 2];
                        this.ticketColor.fill('light');
                        this.clickedTicketIndex = -1;
                        this.ticket = [];
                        this.isSearching = true;
                        this.initTicket = true;
                        Nsearch = void 0;
                        if (search.length <= 8) {
                            Nsearch = "+222" + search;
                        }
                        else if (search.length == 11) {
                            Nsearch = "+" + search;
                        }
                        else {
                            Nsearch = search;
                        }
                        this.Numbersearch = Nsearch;
                        return [4 /*yield*/, _ConsulterTicketService__WEBPACK_IMPORTED_MODULE_3__["ConsulterTicketService"].searchQrcode(this.http, Nsearch)];
                    case 1:
                        result = _a.sent();
                        if (result.qrcodes) {
                            this.exitticket = true;
                            this.nexitticket = false;
                            ticket = Object.values(result.qrcodes);
                            this.ticket = ticket;
                            for (i = 0; i < this.ticket.length; i++) {
                                time00 = this.ticket[i].created;
                                date = new Date(time00);
                                this.ticket[i].date = date.toLocaleString();
                            }
                        }
                        else {
                            this.exitticket = false;
                            this.nexitticket = true;
                        }
                        this.initTicket = false;
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterTicketComponent.prototype.endSearch = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.isSearching = false;
                this.exitticket = false;
                this.nexitticket = false;
                this.clickedTicketIndex = -1;
                this.ticketColor.fill('light');
                //@ts-ignore
                document.getElementById("m-search").value = "";
                return [2 /*return*/];
            });
        });
    };
    ConsulterTicketComponent.ctorParameters = function () { return [
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"] },
        { type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_5__["Title"] }
    ]; };
    ConsulterTicketComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-consulter-ticket',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./consulter-ticket.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-ticket/consulter-ticket.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./consulter-ticket.component.scss */ "./src/app/demo/dashboard/consulter-ticket/consulter-ticket.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"],
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_5__["Title"]])
    ], ConsulterTicketComponent);
    return ConsulterTicketComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-ticket/consulter-ticket.module.ts":
/*!****************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-ticket/consulter-ticket.module.ts ***!
  \****************************************************************************/
/*! exports provided: ConsulterTicketModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterTicketModule", function() { return ConsulterTicketModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var angular_webstorage_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! angular-webstorage-service */ "./node_modules/angular-webstorage-service/bundles/angular-webstorage-service.es5.js");
/* harmony import */ var _consulter_ticket_routing_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./consulter-ticket-routing.module */ "./src/app/demo/dashboard/consulter-ticket/consulter-ticket-routing.module.ts");
/* harmony import */ var _consulter_ticket_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./consulter-ticket.component */ "./src/app/demo/dashboard/consulter-ticket/consulter-ticket.component.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _angular_fire_functions__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/fire/functions */ "./node_modules/@angular/fire/functions/index.js");
/* harmony import */ var _consulter_transactions_consulter_transactions_module__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../consulter-transactions/consulter-transactions.module */ "./src/app/demo/dashboard/consulter-transactions/consulter-transactions.module.ts");
/* harmony import */ var _consulter_demandes_details_demande_details_demande_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../consulter-demandes/details-demande/details-demande.module */ "./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.module.ts");
/* harmony import */ var _consulter_claims_claim_details_claim_details_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../consulter-claims/claim-details/claim-details.module */ "./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.module.ts");
/* harmony import */ var _consulter_notifications_consulter_notifications_module__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../consulter-notifications/consulter-notifications.module */ "./src/app/demo/dashboard/consulter-notifications/consulter-notifications.module.ts");















var ConsulterTicketModule = /** @class */ (function () {
    function ConsulterTicketModule() {
    }
    ConsulterTicketModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _consulter_ticket_routing_module__WEBPACK_IMPORTED_MODULE_7__["ConsulterTicketRoutingModule"],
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
                _consulter_ticket_component__WEBPACK_IMPORTED_MODULE_8__["ConsulterTicketComponent"],
            ],
            providers: [],
        })
    ], ConsulterTicketModule);
    return ConsulterTicketModule;
}());



/***/ })

}]);
//# sourceMappingURL=consulter-ticket-consulter-ticket-module.js.map