(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["consulter-claims-consulter-claims-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-claims/consulter-claims.component.html":
/*!***********************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-claims/consulter-claims.component.html ***!
  \***********************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"row\" style=\"margin-left: -15px;\">\n    <app-alert type=\"{{type}}\" dismiss=\"true\" class=\"alert\" id=\"alert\" hidden>{{alertText}}</app-alert>\n\n    <div class=\"col-sm-12 m-b-15\">\n        <div id=\"main-search\" class=\"main-search open\">\n            <!-- <div class=\"input-group\">\n                <input type=\"text\" id=\"m-search\" class=\"form-control\" #searchInput placeholder=\"Chercher une réclamation par le numéro de téléphone de l'utilisateur\" autocomplete=\"off\" onkeydown = \"if (event.keyCode == 13)\n                document.getElementById('click-search').click()\"> -->\n\n<div class=\"input-group\">\n    <input \n    type=\"text\" \n    id=\"searchInput\" \n    class=\"form-control\" \n    [formControl]=\"searchInput\" \n    placeholder=\"Chercher une réclamation par le numéro de téléphone de l'utilisateur\" \n    autocomplete=\"true\"\n  >\n\n\n                <!-- (keyup)=\"verifyingSearch($event)\"  -->\n                <!-- <input type=\"date\" id=\"createdDate\" #searchInputdate required=\"required\"> -->\n                <!-- <span id=\"click-search\" class=\"input-group-append search-btn btn btn-primary feather icon-search input-group-text\" (click)=\"GetClaimsBynum(searchInput.value)\" >\n                </span>\n                <span class=\"input-group-append search-btn btn btn-primary feather icon-cancel input-group-text\" [hidden]=\"isSearching\" (click)=\"endSearch()\">\n                    <span aria-hidden=\"true\">×</span>\n                </span> -->\n            </div>\n        </div>\n        <div *ngIf=\"nexitticket\">\n            <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\" id=\"no-search\">\n                <h6>Aucune résultat trouvée</h6>\n            </app-alert>\n        </div>\n        \n    </div>\n    <div class=\"col-md-4\">\n        <app-card [options]=\"false\" cardTitle=\"Liste Des Réclamations\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-350)+'px'\" [style.min-height]=\"(window.innerHeight-350)+'px'\">\n                <div class=\"text-center\" *ngIf=\"initClaims\">\n                    <div class=\"spinner-border\" role=\"status\">\n                        <span class=\"sr-only\">Loading...</span>\n                    </div>\n                </div>\n                <ng-container *ngFor=\"let claims of filteredreclamations; let claimsindex = index\">\n                    <ng-container *ngIf=\"checkstp()\">\n                      <app-alert \n                        (mouseenter)=\"hoverOn(claimsindex)\" \n                        (mouseleave)=\"hoverOff(claimsindex)\" \n                        (click)=\"clickRec(claims)\" \n                        style=\"cursor: pointer;\" \n                        [type]=\"reclamationColor[claimsindex]\">\n                        \n                        <div class=\"row\">\n                          <i class=\"col-md-6\">{{ claims.numero === '+22210000000' ? 'Anonymous' : claims.numero }}</i>\n                          <i class=\"col-md-6 text-right\">{{ timestampToDate(claims.date) }}</i>\n                        </div>\n                      </app-alert>\n                    </ng-container>\n                  </ng-container>\n                  \n            </perfect-scrollbar>\n        </app-card>\n    </div>\n    <!-- <div class=\"col-md-8\" *ngIf=\"typeExiste\">\n\n        <app-claim-details></app-claim-details>\n    </div>\n    <div class=\"col-md-8\" *ngIf=\"!typeExiste\">\n        \n        <app-card [options]=\"false\" cardTitle=\"Details de la Reclamation\">\n            <div style=\"height: 316px;\"></div>\n        </app-card>\n\n    </div> -->\n    <div class=\"col-md-8\" *ngIf=\"clickedRec.idClaim\">\n        <app-card [options]=\"false\" cardTitle=\"Details de la Réclamation\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-380)+'px'\" [style.min-height]=\"(window.innerHeight-380)+'px'\">\n            \n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedRec.idClaim\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Id de la réclamation</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedRec.idClaim}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedRec.Adminnom\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Administration</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedRec.Adminnom}}</i></app-alert>\n                    </div>\n                  \n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedRec.numero\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Numéro de l'utilisateur</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{ clickedRec.numero === '+22210000000' ? 'Anonymous' : clickedRec.numero }}</i></app-alert>\n                    </div>\n                  \n                </div>\n            \n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedRec.tags\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Sujet de la réclamation</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <div class=\"search-filter\">\n                            <div class=\"filter-chip\" *ngFor=\"let item of TagsClaim; let i = index\" [ngStyle]=\"{'background-color': item.color}\">\n                               <div *ngIf=\"item.ordre!='null'\" >{{item.ordre}}&nbsp;</div>\n        \n                              {{ item.nom }}\n                            \n        \n        \n                              <div class=\"stars\" *ngIf=\"item.stars!=6 && item.stars!=undefined && item.stars!=null\" >\n                               <ng-container *ngFor=\"let star of getStars(item.stars)\">\n                                 ★ <!-- Etoile pleine -->\n                               </ng-container>\n                             \n                             </div>\n        \n                                <br>\n                            <div class=\"description\" *ngIf=\"item.description!='null'\">{{ item.description }}</div>\n                              \n                            </div>\n                            \n                         \n                      \n                          </div>\n                        <!-- <app-alert type=\"light\"><i>{{clickedRec.tags}}</i></app-alert> -->\n                    </div>\n                  \n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedRec.comment\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Commentaire</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedRec.comment}}</i></app-alert>\n                    </div>\n                  \n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  >\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Etat de la réclamation</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{getStatus(clickedRec.status)}}</i></app-alert>\n                    </div>\n                  \n\n                </div>\n                \n               \n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedRec.satisfaction\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Satisfication</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedRec.satisfaction}}</i></app-alert>\n                    </div>\n                  \n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedRec.date\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i> Date de la création</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{timestampToDate(clickedRec.date)}}</i></app-alert>\n                    </div>\n                  \n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedRec.url\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Image</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i><a href=\"{{ClickedClaimUrl}}\" target=\"_blank\"> Cliquer ici</a></i></app-alert>\n                    </div>\n                  \n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedRec.positionUser\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Position</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i><a href=\"{{ClickedClaimPosUrl}}\" target=\"_blank\"> Cliquer ici</a></i></app-alert>\n                    </div>\n                  \n                    \n                </div>\n            \n            </perfect-scrollbar>\n        <br>\n            <div class=\"col-md-12 text-center\" *ngIf=\"clickedRec.status===0 && adminGotTheRoleofTrait && !isModerateur\">\n                <div class=\"spinner-border\" role=\"status\" *ngIf=\"isloading\" >\n                \n                    <span class=\"sr-only\">Loading...</span>\n                </div>\n                <div>\n                    <button type=\"button\" class=\"btn btn-success\" (click)=\"Updaterec(1)\" [disabled]=\"isloading\" >\n                       En cours</button>\n                        \n                </div>\n            </div>\n            <div class=\"col-md-12 text-center\" *ngIf=\"clickedRec.status===1 && adminGotTheRoleofTrait && !isModerateur\">\n                <div class=\"spinner-border\" role=\"status\" *ngIf=\"isloading\" >\n                \n                    <span class=\"sr-only\">Loading...</span>\n                </div>\n                <div>\n                    <button type=\"button\" class=\"btn btn-success\" (click)=\"Updaterec(2)\" [disabled]=\"isloading\">\n                       Résolu</button>\n                </div>\n            </div>\n            <div class=\"col-md-12 text-center\" *ngIf=\"isModerateur\">\n                <div class=\"spinner-border\" role=\"status\" *ngIf=\"isloading\" >\n                \n                    <span class=\"sr-only\">Loading...</span>\n                </div>\n                <div>\n                    <button type=\"button\" class=\"btn btn-success\" (click)=\"Archiver()\" >\n                       Archiver</button>\n                </div>\n            </div>\n        </app-card>\n    </div>\n\n</div>");

/***/ }),

/***/ "./src/app/demo/dashboard/consulter-claims/consulter-claims-routing.module.ts":
/*!************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-claims/consulter-claims-routing.module.ts ***!
  \************************************************************************************/
/*! exports provided: ConsulterClaimsRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterClaimsRoutingModule", function() { return ConsulterClaimsRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _consulter_claims_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./consulter-claims.component */ "./src/app/demo/dashboard/consulter-claims/consulter-claims.component.ts");




var routes = [
    {
        path: '',
        component: _consulter_claims_component__WEBPACK_IMPORTED_MODULE_3__["ConsulterClaimsComponent"]
    }
];
var ConsulterClaimsRoutingModule = /** @class */ (function () {
    function ConsulterClaimsRoutingModule() {
    }
    ConsulterClaimsRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], ConsulterClaimsRoutingModule);
    return ConsulterClaimsRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-claims/consulter-claims.component.scss":
/*!*********************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-claims/consulter-claims.component.scss ***!
  \*********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("i {\n  color: black;\n  font-style: normal;\n  font-weight: bold;\n}\n\n.app-alert.alert {\n  color: black;\n}\n\nimg {\n  width: 25px;\n  cursor: pointer;\n}\n\n.row {\n  margin: 0px;\n}\n\n/* ==================== autocomplete ================*/\n\n.dropdown {\n  position: relative;\n  display: inline-block;\n  margin-left: 0.5%;\n}\n\n/*\n.dropdown-content {\n    display: none;\n    position: relative;\n    background-color: #f6f6f6;\n    min-width: 230px;\n    overflow: auto;\n    border: 1px solid #ddd;\n    z-index: 1;\n}*/\n\n/*\n#newsearch {\n    width: 1002px;\n    box-sizing: border-box;\n    background-position: 14px 12px;\n    background-repeat: no-repeat;\n    font-size: 16px;\n    //border-radius: 5px;\n    //border-bottom: 1px solid #ddd;\n    padding-bottom: 10px;\n    border: 2px solid #bbbbbb;\n    border-radius: 8px;\n    font-family: Georgia, 'Times New Roman', Times, serif;\n    margin-bottom: 10px;\n    //padding: 14px 770px 12px 45px;\n}*/\n\n.dropdown-content {\n  background-color: #ddd;\n  display: none;\n  position: absolute;\n  background-color: #f6f6f6;\n  margin-left: 10px;\n  margin-top: -10px;\n  overflow: auto;\n  border: 2px solid #bbbbbb;\n  border-radius: 8px;\n  z-index: 1;\n}\n\n.dropdown-content dt {\n  color: black;\n  text-decoration: none;\n  display: block;\n}\n\n.dropdown dt:hover {\n  background-color: #ddd;\n}\n\n.show {\n  display: block;\n}\n\n.search-filter {\n  display: -webkit-box;\n  display: flex;\n  flex-wrap: wrap;\n  -webkit-box-align: center;\n          align-items: center;\n  padding: 8px;\n  background-color: #fff;\n  border-radius: 16px;\n}\n\n.filter-chip {\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-align: center;\n          align-items: center;\n  margin: 4px;\n  padding: 8px;\n  background-color: #e0e0e0;\n  border-radius: 16px;\n  cursor: pointer;\n  /* Changed to row to align children horizontally */\n  -webkit-box-orient: horizontal;\n  -webkit-box-direction: normal;\n          flex-direction: row;\n  /* Add wrap in case the contents do not fit in a single row */\n  flex-wrap: wrap;\n}\n\n.description {\n  font-size: 0.9rem;\n  color: #666;\n  margin-left: 8px;\n  /* Add some spacing between the description and preceding content */\n}\n\n.stars {\n  color: #d2b300;\n  margin-left: 8px;\n  /* Add some spacing between the stars and preceding content */\n}\n\n.close-btn {\n  margin-left: 8px;\n  font-weight: bold;\n  cursor: pointer;\n}\n\ninput {\n  border: none;\n  outline: none;\n  padding: 8px;\n  margin: 4px;\n  -webkit-box-flex: 1;\n          flex-grow: 1;\n}\n\ninput::-webkit-input-placeholder {\n  color: #9e9e9e;\n}\n\ninput::-moz-placeholder {\n  color: #9e9e9e;\n}\n\ninput::-ms-input-placeholder {\n  color: #9e9e9e;\n}\n\ninput::placeholder {\n  color: #9e9e9e;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvY29uc3VsdGVyLWNsYWltcy9jb25zdWx0ZXItY2xhaW1zLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9kZW1vL2Rhc2hib2FyZC9jb25zdWx0ZXItY2xhaW1zL2NvbnN1bHRlci1jbGFpbXMuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxZQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtBQ0NKOztBREdJO0VBQ0ksWUFBQTtBQ0FSOztBRElBO0VBQ0ksV0FBQTtFQUNBLGVBQUE7QUNESjs7QURJQTtFQUNJLFdBQUE7QUNESjs7QURLQSxzREFBQTs7QUFFQTtFQUNJLGtCQUFBO0VBQ0EscUJBQUE7RUFDQSxpQkFBQTtBQ0hKOztBRE9BOzs7Ozs7Ozs7RUFBQTs7QUFZQTs7Ozs7Ozs7Ozs7Ozs7O0VBQUE7O0FBaUJBO0VBQ0ksc0JBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSx5QkFBQTtFQUNBLGlCQUFBO0VBQ0EsaUJBQUE7RUFDQSxjQUFBO0VBQ0EseUJBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7QUNQSjs7QURVQTtFQUNJLFlBQUE7RUFFQSxxQkFBQTtFQUNBLGNBQUE7QUNSSjs7QURXQTtFQUNJLHNCQUFBO0FDUko7O0FEV0E7RUFDSSxjQUFBO0FDUko7O0FEV0E7RUFDSSxvQkFBQTtFQUFBLGFBQUE7RUFDQSxlQUFBO0VBQ0EseUJBQUE7VUFBQSxtQkFBQTtFQUNBLFlBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0FDUko7O0FEV0U7RUFDRSxvQkFBQTtFQUFBLGFBQUE7RUFDQSx5QkFBQTtVQUFBLG1CQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSx5QkFBQTtFQUNBLG1CQUFBO0VBQ0EsZUFBQTtFQUNBLGtEQUFBO0VBQ0EsOEJBQUE7RUFBQSw2QkFBQTtVQUFBLG1CQUFBO0VBQ0EsNkRBQUE7RUFDQSxlQUFBO0FDUko7O0FEV0U7RUFDRSxpQkFBQTtFQUNBLFdBQUE7RUFDQSxnQkFBQTtFQUFrQixtRUFBQTtBQ1B0Qjs7QURVRTtFQUNFLGNBQUE7RUFDQSxnQkFBQTtFQUFrQiw2REFBQTtBQ050Qjs7QURVRTtFQUNFLGdCQUFBO0VBQ0EsaUJBQUE7RUFDQSxlQUFBO0FDUEo7O0FEVUU7RUFDRSxZQUFBO0VBQ0EsYUFBQTtFQUNBLFlBQUE7RUFDQSxXQUFBO0VBQ0EsbUJBQUE7VUFBQSxZQUFBO0FDUEo7O0FEVUU7RUFDRSxjQUFBO0FDUEo7O0FETUU7RUFDRSxjQUFBO0FDUEo7O0FETUU7RUFDRSxjQUFBO0FDUEo7O0FETUU7RUFDRSxjQUFBO0FDUEoiLCJmaWxlIjoic3JjL2FwcC9kZW1vL2Rhc2hib2FyZC9jb25zdWx0ZXItY2xhaW1zL2NvbnN1bHRlci1jbGFpbXMuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJpIHtcbiAgICBjb2xvcjogYmxhY2s7XG4gICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuXG4uYXBwLWFsZXJ0IHtcbiAgICAmLmFsZXJ0IHtcbiAgICAgICAgY29sb3I6IGJsYWNrO1xuICAgIH1cbn1cblxuaW1nIHtcbiAgICB3aWR0aDogMjVweDtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5yb3cge1xuICAgIG1hcmdpbjogMHB4O1xufVxuXG5cbi8qID09PT09PT09PT09PT09PT09PT09IGF1dG9jb21wbGV0ZSA9PT09PT09PT09PT09PT09Ki9cblxuLmRyb3Bkb3duIHtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICAgIG1hcmdpbi1sZWZ0OiAwLjUlO1xufVxuXG5cbi8qXG4uZHJvcGRvd24tY29udGVudCB7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2Y2ZjZmNjtcbiAgICBtaW4td2lkdGg6IDIzMHB4O1xuICAgIG92ZXJmbG93OiBhdXRvO1xuICAgIGJvcmRlcjogMXB4IHNvbGlkICNkZGQ7XG4gICAgei1pbmRleDogMTtcbn0qL1xuXG5cbi8qXG4jbmV3c2VhcmNoIHtcbiAgICB3aWR0aDogMTAwMnB4O1xuICAgIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gICAgYmFja2dyb3VuZC1wb3NpdGlvbjogMTRweCAxMnB4O1xuICAgIGJhY2tncm91bmQtcmVwZWF0OiBuby1yZXBlYXQ7XG4gICAgZm9udC1zaXplOiAxNnB4O1xuICAgIC8vYm9yZGVyLXJhZGl1czogNXB4O1xuICAgIC8vYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNkZGQ7XG4gICAgcGFkZGluZy1ib3R0b206IDEwcHg7XG4gICAgYm9yZGVyOiAycHggc29saWQgI2JiYmJiYjtcbiAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgZm9udC1mYW1pbHk6IEdlb3JnaWEsICdUaW1lcyBOZXcgUm9tYW4nLCBUaW1lcywgc2VyaWY7XG4gICAgbWFyZ2luLWJvdHRvbTogMTBweDtcbiAgICAvL3BhZGRpbmc6IDE0cHggNzcwcHggMTJweCA0NXB4O1xufSovXG5cbi5kcm9wZG93bi1jb250ZW50IHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZGRkO1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmNmY2ZjY7XG4gICAgbWFyZ2luLWxlZnQ6IDEwcHg7XG4gICAgbWFyZ2luLXRvcDogLTEwcHg7XG4gICAgb3ZlcmZsb3c6IGF1dG87XG4gICAgYm9yZGVyOiAycHggc29saWQgI2JiYmJiYjtcbiAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgei1pbmRleDogMTtcbn1cblxuLmRyb3Bkb3duLWNvbnRlbnQgZHQge1xuICAgIGNvbG9yOiBibGFjaztcbiAgICAvL3BhZGRpbmc6IDEycHggMTZweDtcbiAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gICAgZGlzcGxheTogYmxvY2s7XG59XG5cbi5kcm9wZG93biBkdDpob3ZlciB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2RkZDtcbn1cblxuLnNob3cge1xuICAgIGRpc3BsYXk6IGJsb2NrO1xufVxuXG4uc2VhcmNoLWZpbHRlciB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LXdyYXA6IHdyYXA7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBwYWRkaW5nOiA4cHg7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZjtcbiAgICBib3JkZXItcmFkaXVzOiAxNnB4O1xuICB9XG4gIFxuICAuZmlsdGVyLWNoaXAge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBtYXJnaW46IDRweDtcbiAgICBwYWRkaW5nOiA4cHg7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2UwZTBlMDtcbiAgICBib3JkZXItcmFkaXVzOiAxNnB4O1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICAvKiBDaGFuZ2VkIHRvIHJvdyB0byBhbGlnbiBjaGlsZHJlbiBob3Jpem9udGFsbHkgKi9cbiAgICBmbGV4LWRpcmVjdGlvbjogcm93OyBcbiAgICAvKiBBZGQgd3JhcCBpbiBjYXNlIHRoZSBjb250ZW50cyBkbyBub3QgZml0IGluIGEgc2luZ2xlIHJvdyAqL1xuICAgIGZsZXgtd3JhcDogd3JhcDsgXG4gIH1cbiAgXG4gIC5kZXNjcmlwdGlvbiB7XG4gICAgZm9udC1zaXplOiAwLjlyZW07XG4gICAgY29sb3I6ICM2NjY7XG4gICAgbWFyZ2luLWxlZnQ6IDhweDsgLyogQWRkIHNvbWUgc3BhY2luZyBiZXR3ZWVuIHRoZSBkZXNjcmlwdGlvbiBhbmQgcHJlY2VkaW5nIGNvbnRlbnQgKi9cbiAgfVxuICBcbiAgLnN0YXJzIHtcbiAgICBjb2xvcjogI2QyYjMwMDtcbiAgICBtYXJnaW4tbGVmdDogOHB4OyAvKiBBZGQgc29tZSBzcGFjaW5nIGJldHdlZW4gdGhlIHN0YXJzIGFuZCBwcmVjZWRpbmcgY29udGVudCAqL1xuICB9XG4gIFxuICBcbiAgLmNsb3NlLWJ0biB7XG4gICAgbWFyZ2luLWxlZnQ6IDhweDtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gIH1cbiAgXG4gIGlucHV0IHtcbiAgICBib3JkZXI6IG5vbmU7XG4gICAgb3V0bGluZTogbm9uZTtcbiAgICBwYWRkaW5nOiA4cHg7XG4gICAgbWFyZ2luOiA0cHg7XG4gICAgZmxleC1ncm93OiAxO1xuICB9XG4gIFxuICBpbnB1dDo6cGxhY2Vob2xkZXIge1xuICAgIGNvbG9yOiAjOWU5ZTllO1xuICB9IiwiaSB7XG4gIGNvbG9yOiBibGFjaztcbiAgZm9udC1zdHlsZTogbm9ybWFsO1xuICBmb250LXdlaWdodDogYm9sZDtcbn1cblxuLmFwcC1hbGVydC5hbGVydCB7XG4gIGNvbG9yOiBibGFjaztcbn1cblxuaW1nIHtcbiAgd2lkdGg6IDI1cHg7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLnJvdyB7XG4gIG1hcmdpbjogMHB4O1xufVxuXG4vKiA9PT09PT09PT09PT09PT09PT09PSBhdXRvY29tcGxldGUgPT09PT09PT09PT09PT09PSovXG4uZHJvcGRvd24ge1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgbWFyZ2luLWxlZnQ6IDAuNSU7XG59XG5cbi8qXG4uZHJvcGRvd24tY29udGVudCB7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2Y2ZjZmNjtcbiAgICBtaW4td2lkdGg6IDIzMHB4O1xuICAgIG92ZXJmbG93OiBhdXRvO1xuICAgIGJvcmRlcjogMXB4IHNvbGlkICNkZGQ7XG4gICAgei1pbmRleDogMTtcbn0qL1xuLypcbiNuZXdzZWFyY2gge1xuICAgIHdpZHRoOiAxMDAycHg7XG4gICAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiAxNHB4IDEycHg7XG4gICAgYmFja2dyb3VuZC1yZXBlYXQ6IG5vLXJlcGVhdDtcbiAgICBmb250LXNpemU6IDE2cHg7XG4gICAgLy9ib3JkZXItcmFkaXVzOiA1cHg7XG4gICAgLy9ib3JkZXItYm90dG9tOiAxcHggc29saWQgI2RkZDtcbiAgICBwYWRkaW5nLWJvdHRvbTogMTBweDtcbiAgICBib3JkZXI6IDJweCBzb2xpZCAjYmJiYmJiO1xuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICBmb250LWZhbWlseTogR2VvcmdpYSwgJ1RpbWVzIE5ldyBSb21hbicsIFRpbWVzLCBzZXJpZjtcbiAgICBtYXJnaW4tYm90dG9tOiAxMHB4O1xuICAgIC8vcGFkZGluZzogMTRweCA3NzBweCAxMnB4IDQ1cHg7XG59Ki9cbi5kcm9wZG93bi1jb250ZW50IHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2RkZDtcbiAgZGlzcGxheTogbm9uZTtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjZmNmY2O1xuICBtYXJnaW4tbGVmdDogMTBweDtcbiAgbWFyZ2luLXRvcDogLTEwcHg7XG4gIG92ZXJmbG93OiBhdXRvO1xuICBib3JkZXI6IDJweCBzb2xpZCAjYmJiYmJiO1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIHotaW5kZXg6IDE7XG59XG5cbi5kcm9wZG93bi1jb250ZW50IGR0IHtcbiAgY29sb3I6IGJsYWNrO1xuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gIGRpc3BsYXk6IGJsb2NrO1xufVxuXG4uZHJvcGRvd24gZHQ6aG92ZXIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZGRkO1xufVxuXG4uc2hvdyB7XG4gIGRpc3BsYXk6IGJsb2NrO1xufVxuXG4uc2VhcmNoLWZpbHRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtd3JhcDogd3JhcDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgcGFkZGluZzogOHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmO1xuICBib3JkZXItcmFkaXVzOiAxNnB4O1xufVxuXG4uZmlsdGVyLWNoaXAge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBtYXJnaW46IDRweDtcbiAgcGFkZGluZzogOHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZTBlMGUwO1xuICBib3JkZXItcmFkaXVzOiAxNnB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIC8qIENoYW5nZWQgdG8gcm93IHRvIGFsaWduIGNoaWxkcmVuIGhvcml6b250YWxseSAqL1xuICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAvKiBBZGQgd3JhcCBpbiBjYXNlIHRoZSBjb250ZW50cyBkbyBub3QgZml0IGluIGEgc2luZ2xlIHJvdyAqL1xuICBmbGV4LXdyYXA6IHdyYXA7XG59XG5cbi5kZXNjcmlwdGlvbiB7XG4gIGZvbnQtc2l6ZTogMC45cmVtO1xuICBjb2xvcjogIzY2NjtcbiAgbWFyZ2luLWxlZnQ6IDhweDtcbiAgLyogQWRkIHNvbWUgc3BhY2luZyBiZXR3ZWVuIHRoZSBkZXNjcmlwdGlvbiBhbmQgcHJlY2VkaW5nIGNvbnRlbnQgKi9cbn1cblxuLnN0YXJzIHtcbiAgY29sb3I6ICNkMmIzMDA7XG4gIG1hcmdpbi1sZWZ0OiA4cHg7XG4gIC8qIEFkZCBzb21lIHNwYWNpbmcgYmV0d2VlbiB0aGUgc3RhcnMgYW5kIHByZWNlZGluZyBjb250ZW50ICovXG59XG5cbi5jbG9zZS1idG4ge1xuICBtYXJnaW4tbGVmdDogOHB4O1xuICBmb250LXdlaWdodDogYm9sZDtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG5pbnB1dCB7XG4gIGJvcmRlcjogbm9uZTtcbiAgb3V0bGluZTogbm9uZTtcbiAgcGFkZGluZzogOHB4O1xuICBtYXJnaW46IDRweDtcbiAgZmxleC1ncm93OiAxO1xufVxuXG5pbnB1dDo6cGxhY2Vob2xkZXIge1xuICBjb2xvcjogIzllOWU5ZTtcbn0iXX0= */");

/***/ }),

/***/ "./src/app/demo/dashboard/consulter-claims/consulter-claims.component.ts":
/*!*******************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-claims/consulter-claims.component.ts ***!
  \*******************************************************************************/
/*! exports provided: ConsulterClaimsComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterClaimsComponent", function() { return ConsulterClaimsComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _ClaimsService__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./ClaimsService */ "./src/app/demo/dashboard/consulter-claims/ClaimsService.ts");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var src_Models_ContributionsModel__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/Models/ContributionsModel */ "./src/Models/ContributionsModel.ts");
/* harmony import */ var src_Models_ClaimTags__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/Models/ClaimTags */ "./src/Models/ClaimTags.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");










var ConsulterClaimsComponent = /** @class */ (function () {
    function ConsulterClaimsComponent(http, titleService) {
        this.http = http;
        this.titleService = titleService;
        this.reclamations = [];
        this.filteredreclamations = [];
        this.listeClaimBytype = [];
        this.listeType = [];
        this.ClaimBytype = [];
        this.DemandeBytype = [];
        this.window = window;
        this.type = '';
        this.alertText = '';
        this.ValueCalim = '';
        this.reclamationColor = [];
        this.clickedIndex = -1;
        this.searching = false;
        this.typeExiste = false;
        this.clickedRec = new src_Models_ContributionsModel__WEBPACK_IMPORTED_MODULE_6__["ContributionsModel"]();
        this.initClaims = false;
        this.isModerateur = false;
        this.excludeNumbers = ["+22236326160", "+22232441431", "+22243568938", "+22248371158", "+22247328182", "+22222229134", "+22241948445", "36326160", "47328182"];
        this.mycontributions = [];
        this.ClickedClaimUrl = "";
        this.ClickedClaimPosUrl = "";
        this.TagsClaim = [];
        this.isloading = false;
        this.adminGotTheRoleofTrait = false;
        this.isSearching = false;
        this.searchInput = new _angular_forms__WEBPACK_IMPORTED_MODULE_8__["FormControl"]('');
        this.adminsuser = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["Constants"].admin.administration;
    }
    ConsulterClaimsComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.titleService.setTitle('Consulter les Réclamations');
        this.initilaseClaims();
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["RolesId"].Rec_Traitement)) {
            this.adminGotTheRoleofTrait = true;
        }
        else {
            this.adminGotTheRoleofTrait = false;
        }
        this.searchInput.valueChanges.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_9__["debounceTime"])(100), // Add debounce time to avoid too many calls
        Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_9__["distinctUntilChanged"])()).subscribe(function (value) {
            _this.filterclaim(value);
        });
        // ClaimService.getData().subscribe(item => {
        //   if (item.initClaims) {
        //     this.initilaseClaims();
        //   } else if (item.process) {
        //     this.reclamations.splice(item.index, 1);
        //     this.reclamationColor.fill('light');
        //     this.clickedIndex = -1;
        //   }
        // });
    };
    ConsulterClaimsComponent.prototype.filterclaim = function (query) {
        console.log("filteeer");
        if (!query) {
            this.filteredreclamations = this.reclamations;
        }
        else {
            console.log(" filtred " + this.filteredreclamations.length);
            this.filteredreclamations = this.reclamations.filter(function (rec) { return rec.numero && rec.numero.toString().includes(query); });
        }
    };
    /*async initilaseClaims() {
      this.initClaims = true;
      let result = (await ClaimService.getClaims(this.http))
      if (result.status) {
        this.reclamationColor = [];
        this.reclamations = result.claims;
        //console.log("claim: "+this.reclamations);
        this.clickedIndex = -1;
        for(let i=0;i<this.reclamations.length;i++){
          if(this.reclamations[i].type ==1){
            console.log(this.reclamations[i]);
  
          }
  
        }
        console.log(this.reclamations.find(c => c.type ==1));
  
  
      }
  
      this.initClaims = false
    }*/
    ConsulterClaimsComponent.prototype.myFunction = function () {
        document.getElementById('myDropdown').classList.toggle('show');
        var x = document.getElementById('contenuUtlisateur');
        if (x.style.display === 'none') {
            x.style.display = 'block';
        }
        else {
            x.style.display = 'none';
        }
    };
    ConsulterClaimsComponent.prototype.getStars = function (starCount) {
        return new Array(starCount);
    };
    ConsulterClaimsComponent.prototype.getStatus = function (status) {
        var st = "Non traitée ";
        if (status == 1) {
            st = "En Cours";
        }
        else if (status == 2) {
            st = "traitée";
        }
        return st;
    };
    ConsulterClaimsComponent.prototype.clickRec = function (claim) {
        this.clickedRec = claim;
        if (this.clickedRec.url) {
            this.ClickedClaimUrl = this.clickedRec.url.toString().substring(this.clickedRec.url.indexOf(']') + 1, this.clickedRec.url.length);
        }
        if (this.clickedRec.positionUser) {
            this.ClickedClaimPosUrl =
                'https://www.google.com/maps?q=' +
                    this.clickedRec.positionUser.lat +
                    ',' +
                    this.clickedRec.positionUser.lon;
        }
        this.TagsClaim = [];
        for (var i = 0; i < this.clickedRec.tags.length; i++) {
            var include = this.clickedRec.tags[i].includes("-");
            console.log("inculde " + this.clickedRec.tags[i].includes("-"));
            if (include) {
                var c = new src_Models_ClaimTags__WEBPACK_IMPORTED_MODULE_7__["ClaimTags"]();
                var t = this.clickedRec.tags[i].split("-");
                console.log("st " + t[2]);
                c.nom = t[0];
                c.description = t[1];
                c.stars = t[2] == "null" ? 6 : Number(t[2]);
                c.color = t[3] == 'null' ? "#e0e0e0" : Number(t[3]) == 1 ? "#7FFFD4" : "#E27F7F";
                c.ordre = t[4];
                this.TagsClaim.push(c);
            }
            else {
                var c = new src_Models_ClaimTags__WEBPACK_IMPORTED_MODULE_7__["ClaimTags"]();
                c.nom = this.clickedRec.tags[i];
                c.description = undefined;
                c.stars = 6;
                c.color = "#e0e0e0";
                c.ordre = undefined;
                this.TagsClaim.push(c);
            }
        }
        _ClaimsService__WEBPACK_IMPORTED_MODULE_3__["ClaimService"].setClaim(this.clickedRec);
        console.log("pos " + this.clickedRec.status);
    };
    ConsulterClaimsComponent.prototype.Updaterec = function (status) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var idUser, result, e_1;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.isloading = true;
                        console.log("updatee rec " + status);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        idUser = this.clickedRec.idUser != null ? this.clickedRec.idUser : "";
                        console.log("idddd " + idUser);
                        return [4 /*yield*/, _ClaimsService__WEBPACK_IMPORTED_MODULE_3__["ClaimService"].UpdateClaim(this.http, idUser, this.clickedRec.idClaim, status, this.clickedRec.Adminnom, this.timestampToDate(this.clickedRec.date), this.clickedRec.numero)];
                    case 2:
                        result = (_a.sent());
                        this.showAlert("success", "Les informations ont été modifiées avec succès");
                        this.isloading = false;
                        this.clickedRec.status = this.clickedRec.status + 1;
                        return [3 /*break*/, 4];
                    case 3:
                        e_1 = _a.sent();
                        this.showAlert("danger", "Une ereur est survenue");
                        this.isloading = false;
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterClaimsComponent.prototype.Archiver = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.isloading = true;
                        return [4 /*yield*/, _ClaimsService__WEBPACK_IMPORTED_MODULE_3__["ClaimService"].Archiver(this.http, this.clickedRec)];
                    case 1:
                        result = (_a.sent());
                        console.log("st " + result.status);
                        try {
                            if (result.status) {
                                this.isloading = false;
                                this.clickedIndex = -1;
                                this.showAlert("success", "Les informations ont été modifiées avec succès");
                                this.initilaseClaims();
                            }
                            else {
                                this.isloading = false;
                                this.showAlert("danger", "Une ereur est survenue !");
                            }
                        }
                        catch (e) {
                            this.isloading = false;
                            this.showAlert("danger", "Une ereur est survenue !");
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterClaimsComponent.prototype.timestampToDate = function (timestamp) {
        var date = new Date(timestamp);
        return this.valueOf(date.getDate()) + '/' + this.valueOf(date.getMonth().valueOf() + 1) + '/' + date.getFullYear() + ' - ' + this.valueOf(date.getHours()) + ':' + this.valueOf(date.getMinutes()) + ':' + this.valueOf(date.getSeconds());
    };
    ConsulterClaimsComponent.prototype.valueOf = function (i) {
        if (i < 10) {
            return '0' + i;
        }
        return i.toString();
    };
    ConsulterClaimsComponent.prototype.hoverOn = function (claimIndex) {
        this.reclamationColor[claimIndex] = 'dark';
    };
    ConsulterClaimsComponent.prototype.hoverOff = function (claimIndex) {
        if (claimIndex === this.clickedIndex) {
            this.reclamationColor[claimIndex] = 'primary';
        }
        else {
            this.reclamationColor[claimIndex] = 'light';
        }
    };
    ConsulterClaimsComponent.prototype.filterFunction = function () {
        var input, output, filter, ul, li, a, i, administrations, j;
        input = document.getElementById('newsearch');
        // output=document.getElementById("choix");
        filter = input.value.toUpperCase();
        var div = document.getElementById('myDropdown');
        i = div.getElementsByTagName('dt');
        for (j = 0; j < i.length; j++) {
            var txtValue = i[j].textContent || i[j].innerText;
            if (txtValue.toUpperCase().indexOf(filter) > -1) {
                i[j].style.display = '';
                // output=i[j]
            }
            else {
                i[j].style.display = 'none';
                // output=i[j]
            }
        }
    };
    /* ============== clencheur  du recherch =================== */
    /*async getCalimType(type) {
      
        this.typeExiste = false
        //this.reclamations.splice(0,this.reclamations.length)
        this.listeClaimBytype=[]
        console.log(this.listeClaimBytype);
        
        console.log(type);
        
        for(let i=0;i<this.ClaimBytype.length;i++){x
          if(this.ClaimBytype[i].type=type){
            //console.log(this.ClaimBytype[i]);
            this.listeClaimBytype.push(this.ClaimBytype[i])
            const x = JSON.stringify(this.ClaimBytype ); // pour verif si array est vide
            console.log(x.length); // x.length =2 donc array est  vide
            if (x.length == 2) {
            this.typeExiste = false; // affiche app-card du html vide
            } else {
              this.typeExiste = true;
            }
          }
        console.log(this.listeClaimBytype);
        console.log(this.reclamations);
        
        
        //this.reclamations.push(this.ClaimBytype.find(c =>c.type=type))
      
      this.initClaims = false;
    }
    */
    /* =============== resulta du recherche ================== */
    /* =========================== type by demande ============= */
    /* =========================== type by demande ============= */
    ConsulterClaimsComponent.prototype.showAlert = function (type, text) {
        this.type = type;
        this.alertText = text;
        if (document.getElementById("alert"))
            document.getElementById("alert").hidden = false;
    };
    ConsulterClaimsComponent.prototype.checkstp = function (numero) {
        if (!src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["Constants"].admin.administration.includes('stp') && !this.excludeNumbers.includes(numero)) {
            return true;
        }
        else {
            return false;
        }
    };
    ConsulterClaimsComponent.prototype.initilaseClaims = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var administration, result, administration_1, i, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.initClaims = true;
                        console.log(" is modrateur " + src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["RolesId"].moderateur));
                        administration = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["Constants"].admin.administration;
                        console.log("myadminnn " + this.adminsuser);
                        if (!(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["RolesId"].moderateur) != -1)) return [3 /*break*/, 2];
                        this.isModerateur = true;
                        return [4 /*yield*/, _ClaimsService__WEBPACK_IMPORTED_MODULE_3__["ClaimService"].getAllClaims(this.http)];
                    case 1:
                        result = (_a.sent());
                        console.log("res " + result);
                        this.ClaimBytype = (result.contributions ? Object.values(result.contributions) : []);
                        this.reclamations = this.ClaimBytype;
                        this.reclamations.sort(function (a, b) {
                            var dateA = a.date || 0;
                            var dateB = b.date || 0;
                            return dateB - dateA;
                        });
                        this.filteredreclamations = this.reclamations;
                        this.typeExiste = true; // affiche les details
                        this.initClaims = false;
                        console.log("totaaal " + this.reclamations.length);
                        return [3 /*break*/, 7];
                    case 2:
                        console.log("hoon ");
                        administration_1 = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["Constants"].admin.administration;
                        console.log("myadminnn " + administration_1);
                        i = 0;
                        _a.label = 3;
                    case 3:
                        if (!(i < administration_1.length)) return [3 /*break*/, 6];
                        console.log("myadminnn " + administration_1[i]);
                        return [4 /*yield*/, _ClaimsService__WEBPACK_IMPORTED_MODULE_3__["ClaimService"].getTypeClaims(this.http, administration_1[i])];
                    case 4:
                        result = (_a.sent());
                        console.log("res " + result);
                        this.ClaimBytype = (result.contributions ? Object.values(result.contributions) : []).concat(this.ClaimBytype);
                        _a.label = 5;
                    case 5:
                        i++;
                        return [3 /*break*/, 3];
                    case 6:
                        this.reclamations = this.ClaimBytype;
                        this.typeExiste = true;
                        this.reclamations.sort(function (a, b) {
                            var dateA = a.date || 0;
                            var dateB = b.date || 0;
                            return dateB - dateA;
                        });
                        this.filteredreclamations = this.reclamations;
                        this.initClaims = false;
                        console.log("totaaal " + this.reclamations.length);
                        _a.label = 7;
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterClaimsComponent.prototype.endSearch = function () {
        this.isSearching = false;
    };
    ConsulterClaimsComponent.prototype.GetClaimsBynum = function (numero) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.isSearching = true;
                console.log("nuuuum " + numero);
                this.isSearching;
                this.initClaims = true;
                this.reclamations = this.reclamations.filter(function (reclamation) { return reclamation.numero === "+222" + numero; });
                // let administration=Constants.admin.administration;
                // for(let i=0; i<administration.length ;i++){
                // const result = (await ClaimService.getClaimsByNum(this.http,administration[i],"+222"+numero));
                // console.log("res "+result)
                // this.ClaimBytype = (result.contributions ? Object.values(result.contributions) : []).concat(this.ClaimBytype);
                // }
                // this.reclamations = this.ClaimBytype;
                //console.log(this.ClaimBytype);
                this.typeExiste = true; // affiche les details
                // this.reclamations = this.ClaimBytype.reverse();
                this.initClaims = false;
                console.log("totaaal " + this.reclamations.length);
                this.isSearching = false;
                return [2 /*return*/];
            });
        });
    };
    ConsulterClaimsComponent.ctorParameters = function () { return [
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"] },
        { type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_4__["Title"] }
    ]; };
    ConsulterClaimsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-consulter-claims',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./consulter-claims.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-claims/consulter-claims.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./consulter-claims.component.scss */ "./src/app/demo/dashboard/consulter-claims/consulter-claims.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"],
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_4__["Title"]])
    ], ConsulterClaimsComponent);
    return ConsulterClaimsComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-claims/consulter-claims.module.ts":
/*!****************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-claims/consulter-claims.module.ts ***!
  \****************************************************************************/
/*! exports provided: ConsulterClaimsModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterClaimsModule", function() { return ConsulterClaimsModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var _consulter_claims_routing_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./consulter-claims-routing.module */ "./src/app/demo/dashboard/consulter-claims/consulter-claims-routing.module.ts");
/* harmony import */ var _consulter_claims_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./consulter-claims.component */ "./src/app/demo/dashboard/consulter-claims/consulter-claims.component.ts");
/* harmony import */ var _claim_details_claim_details_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./claim-details/claim-details.module */ "./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.module.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");










var ConsulterClaimsModule = /** @class */ (function () {
    function ConsulterClaimsModule() {
    }
    ConsulterClaimsModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _consulter_claims_routing_module__WEBPACK_IMPORTED_MODULE_6__["ConsulterClaimsRoutingModule"],
                _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__["SharedModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ReactiveFormsModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbProgressbarModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbTabsetModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbCollapseModule"],
                _claim_details_claim_details_module__WEBPACK_IMPORTED_MODULE_8__["ClaimDetailsModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_9__["HttpClientModule"],
            ],
            declarations: [
                _consulter_claims_component__WEBPACK_IMPORTED_MODULE_7__["ConsulterClaimsComponent"],
            ],
            providers: [],
        })
    ], ConsulterClaimsModule);
    return ConsulterClaimsModule;
}());



/***/ })

}]);
//# sourceMappingURL=consulter-claims-consulter-claims-module.js.map