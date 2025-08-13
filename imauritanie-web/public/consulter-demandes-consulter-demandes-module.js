(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["consulter-demandes-consulter-demandes-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-demandes/consulter-demandes.component.html":
/*!***************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-demandes/consulter-demandes.component.html ***!
  \***************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"row\" style=\"margin-left: -15px;\">\n   \n    <div class=\"col-sm-12 m-b-15\">\n        <div id=\"main-search\" class=\"main-search open\">\n            <div class=\"input-group\">\n                <input type=\"text\" id=\"m-search\" class=\"form-control\" #searchInput placeholder=\"Chercher une demande par le numéro de téléphone d'un utilisateur\" autocomplete=\"off\" onkeydown = \"if (event.keyCode == 13)\n                document.getElementById('click-search').click()\">\n                <!-- (keyup)=\"verifyingSearch($event)\"  -->\n                <span id=\"click-search\" class=\"input-group-append search-btn btn btn-primary feather icon-search input-group-text\" (click)=\"Search(searchInput.value)\">\n                </span>\n                <span class=\"input-group-append search-btn btn btn-primary feather icon-cancel input-group-text\" [hidden]=\"!isSearching\" (click)=\"endSearch()\">\n                    <span aria-hidden=\"true\">×</span>\n                </span>\n            </div>\n        </div>\n        <div *ngIf=\"nexitdemande\">\n            <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\" id=\"no-search\">\n                <h6>Aucune résultat trouvée</h6>\n            </app-alert>\n        </div>\n\n\n\n    </div>\n    <div *ngIf=\"isSearching && !exitdemande && !nexitdemande\" class=\"col-md-12\" style=\"margin-top: 50px;display: flex;justify-content: center;\">\n        <div class=\"spinner-border\" role=\"status\" >\n            <span class=\"sr-only\">Loading...</span>\n        </div>            \n    \n    </div>\n    <div class=\"col-md-4\" *ngIf=\"exitdemande\">\n        <app-card [options]=\"false\" cardTitle=\"Liste des Demandes\">\n            \n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-350)+'px'\" [style.min-height]=\"(window.innerHeight-350)+'px'\">\n                <div class=\"text-center\" *ngIf=\"initDemande\">\n                    <div class=\"spinner-border\" role=\"status\">\n                        <span class=\"sr-only\">Loading...</span>\n                    </div>\n                </div>\n                <ng-container *ngFor=\"let demande of demandes;let demandeIndex=index\">\n                    <app-alert style=\"cursor: pointer;\" [type]=\"demandesColor[demandeIndex]\" (mouseenter)=\"hoverOn(demandeIndex)\" (mouseleave)=\"hoverOff(demandeIndex)\" (click)=\"demClicked(demandeIndex)\">\n                        <div class=\"row\" id=\"listeDemande\" style=\"align-items: center;\">\n                            <i class=\"col-md-12\">{{demande.typeDemande}}</i>\n                        </div>\n                    </app-alert>\n                </ng-container>\n            </perfect-scrollbar>\n        </app-card>\n    </div>\n    <div class=\"col-md-8\" *ngIf=\"clickedDemandeIndex!==-1\">\n        <app-details-demande></app-details-demande>\n    </div>\n</div>");

/***/ }),

/***/ "./src/Models/Justification.ts":
/*!*************************************!*\
  !*** ./src/Models/Justification.ts ***!
  \*************************************/
/*! exports provided: JustificationObject, Justification */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JustificationObject", function() { return JustificationObject; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Justification", function() { return Justification; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");


var JustificationObject = /** @class */ (function () {
    function JustificationObject() {
    }
    return JustificationObject;
}());

var Justification = /** @class */ (function () {
    function Justification() {
        var time = new Date().getTime();
        this.idAdmin = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__["Constants"].admin.id;
        this.adminUserName = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__["Constants"].admin.userName;
        this.id = "Trace_" + time;
        this.created = time;
        this.object = new JustificationObject();
    }
    return Justification;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-demandes/consulter-demandes-routing.module.ts":
/*!****************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-demandes/consulter-demandes-routing.module.ts ***!
  \****************************************************************************************/
/*! exports provided: ConsulterDemandesRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterDemandesRoutingModule", function() { return ConsulterDemandesRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _consulter_demandes_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./consulter-demandes.component */ "./src/app/demo/dashboard/consulter-demandes/consulter-demandes.component.ts");




var routes = [
    {
        path: '',
        component: _consulter_demandes_component__WEBPACK_IMPORTED_MODULE_3__["ConsulterDemandesComponent"]
    }
];
var ConsulterDemandesRoutingModule = /** @class */ (function () {
    function ConsulterDemandesRoutingModule() {
    }
    ConsulterDemandesRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], ConsulterDemandesRoutingModule);
    return ConsulterDemandesRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-demandes/consulter-demandes.component.scss":
/*!*************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-demandes/consulter-demandes.component.scss ***!
  \*************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("i {\n  color: black;\n  font-style: normal;\n  font-weight: bold;\n}\n\n.app-alert.alert {\n  color: black;\n}\n\nimg {\n  width: 15px;\n  cursor: pointer;\n}\n\n.row {\n  margin: 0px;\n}\n\n/* ==================== autocomplete ================*/\n\n.dropdown {\n  position: relative;\n  display: inline-block;\n  margin-left: 0.5%;\n}\n\n/*\n.dropdown-content {\n    display: none;\n    position: relative;\n    background-color: #f6f6f6;\n    min-width: 230px;\n    overflow: auto;\n    border: 1px solid #ddd;\n    z-index: 1;\n}*/\n\n/*\n#newsearch {\n    width: 1002px;\n    box-sizing: border-box;\n    background-position: 14px 12px;\n    background-repeat: no-repeat;\n    font-size: 16px;\n    //border-radius: 5px;\n    //border-bottom: 1px solid #ddd;\n    padding-bottom: 10px;\n    border: 2px solid #bbbbbb;\n    border-radius: 8px;\n    font-family: Georgia, 'Times New Roman', Times, serif;\n    margin-bottom: 10px;\n    //padding: 14px 770px 12px 45px;\n}*/\n\n.dropdown-content {\n  background-color: #ddd;\n  display: none;\n  position: absolute;\n  background-color: #f6f6f6;\n  margin-left: 10px;\n  margin-top: -10px;\n  overflow: auto;\n  border: 2px solid #bbbbbb;\n  border-radius: 8px;\n  z-index: 1;\n}\n\n.dropdown-content dt {\n  color: black;\n  text-decoration: none;\n  display: block;\n}\n\n.dropdown dt:hover {\n  background-color: #ddd;\n}\n\n.show {\n  display: block;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvY29uc3VsdGVyLWRlbWFuZGVzL2NvbnN1bHRlci1kZW1hbmRlcy5jb21wb25lbnQuc2NzcyIsInNyYy9hcHAvZGVtby9kYXNoYm9hcmQvY29uc3VsdGVyLWRlbWFuZGVzL2NvbnN1bHRlci1kZW1hbmRlcy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGlCQUFBO0FDQ0o7O0FER0k7RUFDSSxZQUFBO0FDQVI7O0FESUE7RUFDSSxXQUFBO0VBQ0EsZUFBQTtBQ0RKOztBRElBO0VBQ0ksV0FBQTtBQ0RKOztBREtBLHNEQUFBOztBQUVBO0VBQ0ksa0JBQUE7RUFDQSxxQkFBQTtFQUNBLGlCQUFBO0FDSEo7O0FET0E7Ozs7Ozs7OztFQUFBOztBQVlBOzs7Ozs7Ozs7Ozs7Ozs7RUFBQTs7QUFpQkE7RUFDSSxzQkFBQTtFQUNBLGFBQUE7RUFDQSxrQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUJBQUE7RUFDQSxpQkFBQTtFQUNBLGNBQUE7RUFDQSx5QkFBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtBQ1BKOztBRFVBO0VBQ0ksWUFBQTtFQUVBLHFCQUFBO0VBQ0EsY0FBQTtBQ1JKOztBRFdBO0VBQ0ksc0JBQUE7QUNSSjs7QURXQTtFQUNJLGNBQUE7QUNSSiIsImZpbGUiOiJzcmMvYXBwL2RlbW8vZGFzaGJvYXJkL2NvbnN1bHRlci1kZW1hbmRlcy9jb25zdWx0ZXItZGVtYW5kZXMuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJpIHtcbiAgICBjb2xvcjogYmxhY2s7XG4gICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuXG4uYXBwLWFsZXJ0IHtcbiAgICAmLmFsZXJ0IHtcbiAgICAgICAgY29sb3I6IGJsYWNrO1xuICAgIH1cbn1cblxuaW1nIHtcbiAgICB3aWR0aDogMTVweDtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5yb3cge1xuICAgIG1hcmdpbjogMHB4O1xufVxuXG5cbi8qID09PT09PT09PT09PT09PT09PT09IGF1dG9jb21wbGV0ZSA9PT09PT09PT09PT09PT09Ki9cblxuLmRyb3Bkb3duIHtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICAgIG1hcmdpbi1sZWZ0OiAwLjUlO1xufVxuXG5cbi8qXG4uZHJvcGRvd24tY29udGVudCB7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2Y2ZjZmNjtcbiAgICBtaW4td2lkdGg6IDIzMHB4O1xuICAgIG92ZXJmbG93OiBhdXRvO1xuICAgIGJvcmRlcjogMXB4IHNvbGlkICNkZGQ7XG4gICAgei1pbmRleDogMTtcbn0qL1xuXG5cbi8qXG4jbmV3c2VhcmNoIHtcbiAgICB3aWR0aDogMTAwMnB4O1xuICAgIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gICAgYmFja2dyb3VuZC1wb3NpdGlvbjogMTRweCAxMnB4O1xuICAgIGJhY2tncm91bmQtcmVwZWF0OiBuby1yZXBlYXQ7XG4gICAgZm9udC1zaXplOiAxNnB4O1xuICAgIC8vYm9yZGVyLXJhZGl1czogNXB4O1xuICAgIC8vYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNkZGQ7XG4gICAgcGFkZGluZy1ib3R0b206IDEwcHg7XG4gICAgYm9yZGVyOiAycHggc29saWQgI2JiYmJiYjtcbiAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgZm9udC1mYW1pbHk6IEdlb3JnaWEsICdUaW1lcyBOZXcgUm9tYW4nLCBUaW1lcywgc2VyaWY7XG4gICAgbWFyZ2luLWJvdHRvbTogMTBweDtcbiAgICAvL3BhZGRpbmc6IDE0cHggNzcwcHggMTJweCA0NXB4O1xufSovXG5cbi5kcm9wZG93bi1jb250ZW50IHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZGRkO1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmNmY2ZjY7XG4gICAgbWFyZ2luLWxlZnQ6IDEwcHg7XG4gICAgbWFyZ2luLXRvcDogLTEwcHg7XG4gICAgb3ZlcmZsb3c6IGF1dG87XG4gICAgYm9yZGVyOiAycHggc29saWQgI2JiYmJiYjtcbiAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgei1pbmRleDogMTtcbn1cblxuLmRyb3Bkb3duLWNvbnRlbnQgZHQge1xuICAgIGNvbG9yOiBibGFjaztcbiAgICAvL3BhZGRpbmc6IDEycHggMTZweDtcbiAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gICAgZGlzcGxheTogYmxvY2s7XG59XG5cbi5kcm9wZG93biBkdDpob3ZlciB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2RkZDtcbn1cblxuLnNob3cge1xuICAgIGRpc3BsYXk6IGJsb2NrO1xufSIsImkge1xuICBjb2xvcjogYmxhY2s7XG4gIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG5cbi5hcHAtYWxlcnQuYWxlcnQge1xuICBjb2xvcjogYmxhY2s7XG59XG5cbmltZyB7XG4gIHdpZHRoOiAxNXB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5yb3cge1xuICBtYXJnaW46IDBweDtcbn1cblxuLyogPT09PT09PT09PT09PT09PT09PT0gYXV0b2NvbXBsZXRlID09PT09PT09PT09PT09PT0qL1xuLmRyb3Bkb3duIHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gIG1hcmdpbi1sZWZ0OiAwLjUlO1xufVxuXG4vKlxuLmRyb3Bkb3duLWNvbnRlbnQge1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmNmY2ZjY7XG4gICAgbWluLXdpZHRoOiAyMzBweDtcbiAgICBvdmVyZmxvdzogYXV0bztcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjZGRkO1xuICAgIHotaW5kZXg6IDE7XG59Ki9cbi8qXG4jbmV3c2VhcmNoIHtcbiAgICB3aWR0aDogMTAwMnB4O1xuICAgIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gICAgYmFja2dyb3VuZC1wb3NpdGlvbjogMTRweCAxMnB4O1xuICAgIGJhY2tncm91bmQtcmVwZWF0OiBuby1yZXBlYXQ7XG4gICAgZm9udC1zaXplOiAxNnB4O1xuICAgIC8vYm9yZGVyLXJhZGl1czogNXB4O1xuICAgIC8vYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNkZGQ7XG4gICAgcGFkZGluZy1ib3R0b206IDEwcHg7XG4gICAgYm9yZGVyOiAycHggc29saWQgI2JiYmJiYjtcbiAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgZm9udC1mYW1pbHk6IEdlb3JnaWEsICdUaW1lcyBOZXcgUm9tYW4nLCBUaW1lcywgc2VyaWY7XG4gICAgbWFyZ2luLWJvdHRvbTogMTBweDtcbiAgICAvL3BhZGRpbmc6IDE0cHggNzcwcHggMTJweCA0NXB4O1xufSovXG4uZHJvcGRvd24tY29udGVudCB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNkZGQ7XG4gIGRpc3BsYXk6IG5vbmU7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2Y2ZjZmNjtcbiAgbWFyZ2luLWxlZnQ6IDEwcHg7XG4gIG1hcmdpbi10b3A6IC0xMHB4O1xuICBvdmVyZmxvdzogYXV0bztcbiAgYm9yZGVyOiAycHggc29saWQgI2JiYmJiYjtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICB6LWluZGV4OiAxO1xufVxuXG4uZHJvcGRvd24tY29udGVudCBkdCB7XG4gIGNvbG9yOiBibGFjaztcbiAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xuICBkaXNwbGF5OiBibG9jaztcbn1cblxuLmRyb3Bkb3duIGR0OmhvdmVyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2RkZDtcbn1cblxuLnNob3cge1xuICBkaXNwbGF5OiBibG9jaztcbn0iXX0= */");

/***/ }),

/***/ "./src/app/demo/dashboard/consulter-demandes/consulter-demandes.component.ts":
/*!***********************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-demandes/consulter-demandes.component.ts ***!
  \***********************************************************************************/
/*! exports provided: ConsulterDemandesComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterDemandesComponent", function() { return ConsulterDemandesComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var src_Models_demande__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Models/demande */ "./src/Models/demande.ts");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");
/* harmony import */ var _Consulter_Demandes_Service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Consulter-Demandes.Service */ "./src/app/demo/dashboard/consulter-demandes/Consulter-Demandes.Service.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");







var ConsulterDemandesComponent = /** @class */ (function () {
    function ConsulterDemandesComponent(titleService, http) {
        this.titleService = titleService;
        this.http = http;
        this.initializing = false;
        this.demandeType = ['Devenir Agréé', 'Vérification du compte', 'changer type Portefeuille'];
        this.demandesColor = [];
        this.clickedIndex = -1;
        this.clickedDemandeIndex = -1;
        this.isSearching = false;
        this.initDemande = false;
        this.exitdemande = false;
        this.nexitdemande = false;
        this.clickedtypeindex = -1;
        this.demandes = [];
        this.listedemande = [];
        this.listedemandebytype = [];
        this.displayDemandes = [];
        this.DemandeBytype = [];
        this.cantrite = false;
        this.window = window;
    }
    ConsulterDemandesComponent.prototype.ngOnInit = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                //this.hello()
                this.titleService.setTitle('Consulter les Demandes');
                return [2 /*return*/];
            });
        });
    };
    /* =========================== type by demande ============= */
    ConsulterDemandesComponent.prototype.initializeDemandes = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result, i;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.initializing = true;
                        return [4 /*yield*/, _Consulter_Demandes_Service__WEBPACK_IMPORTED_MODULE_4__["ConsulterDemandesServices"].getTypeDemande(this.http)];
                    case 1:
                        result = (_a.sent());
                        //console.log(result);
                        this.listedemande = (result.TypeDmande ? Object.values(result.TypeDmande) : []);
                        this.demandes = this.listedemande;
                        //console.log(this.demandes);
                        this.initializing = false;
                        this.clickedIndex = -1;
                        this.demandesColor = [];
                        for (i = 0; i < this.demandes.length; i++) {
                            this.demandes[i] = this.createNewBlankDemande(this.demandes[i]);
                            this.demandesColor[i] = 'light';
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterDemandesComponent.prototype.getDemandeType = function (typeDemande) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var i;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                //console.log(typeDemande);
                this.demandes = [];
                this.listedemandebytype = [];
                //console.log(this.demandes);
                this.clickedtypeindex = typeDemande;
                this.clickedtype = this.demandeType[typeDemande];
                for (i = 0; i < this.listedemande.length; i++) {
                    if (this.listedemande[i].typeDemande == typeDemande) {
                        this.listedemandebytype.push(this.listedemande[i]);
                    }
                }
                this.demandes = this.listedemandebytype;
                //console.log(this.demandes);
                this.myFunction();
                return [2 /*return*/];
            });
        });
    };
    /* =========================== type by demande ============= */
    ConsulterDemandesComponent.prototype.ngAfterViewInit = function () { };
    ConsulterDemandesComponent.prototype.createNewBlankDemande = function (demande) {
        var dem = new src_Models_demande__WEBPACK_IMPORTED_MODULE_2__["Demande"]();
        dem = demande;
        if (dem.parametreDemande.email) {
            dem.parametreDemande.email = '***************';
        }
        if (dem.parametreDemande.phoneNumber) {
            dem.parametreDemande.phoneNumber = '***************';
        }
        if (demande.status) {
            dem.traitedBy = '***************';
        }
        return dem;
    };
    ConsulterDemandesComponent.prototype.demClicked = function (demindex) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var clickedDisplayDemande, clickedDemande;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.demandesColor.fill('light');
                this.demandesColor[demindex] = 'primary';
                this.clickedIndex = demindex;
                clickedDisplayDemande = this.displayDemandes[demindex];
                clickedDemande = this.demandes[demindex];
                //console.log(Constants.admin.rolesGroupe);
                //console.log(Constants.admin.rolesGroupe.indexOf(RolesId.Dem_Traitement));
                if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_6__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_6__["RolesId"].Dem_Traitement) != -1) {
                    this.cantrite = true;
                }
                _Consulter_Demandes_Service__WEBPACK_IMPORTED_MODULE_4__["ConsulterDemandesServices"].setDemande(clickedDemande, demindex, this.cantrite);
                return [2 /*return*/];
            });
        });
    };
    ConsulterDemandesComponent.prototype.timestampToDate = function (timestamp) {
        var date = new Date(timestamp);
        return this.valueOf(date.getDate()) + '/' + this.valueOf(date.getMonth().valueOf() + 1) + '/' + date.getFullYear() + ' - ' + this.valueOf(date.getHours()) + ':' + this.valueOf(date.getMinutes()) + ':' + this.valueOf(date.getSeconds());
    };
    ConsulterDemandesComponent.prototype.valueOf = function (i) {
        if (i < 10) {
            return '0' + i;
        }
        return i.toString();
    };
    ConsulterDemandesComponent.prototype.hoverOn = function (demindex) {
        if (demindex !== this.clickedIndex) {
            this.demandesColor[demindex] = 'dark';
        }
    };
    ConsulterDemandesComponent.prototype.hoverOff = function (demindex) {
        if (demindex === this.clickedIndex) {
            this.demandesColor[demindex] = 'primary';
        }
        else {
            this.demandesColor[demindex] = 'light';
        }
    };
    ConsulterDemandesComponent.prototype.filterFunction = function () {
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
    ConsulterDemandesComponent.prototype.myFunction = function () {
        document.getElementById('myDropdown').classList.toggle('show');
    };
    ConsulterDemandesComponent.prototype.Search = function (search) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var res, demandes;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(search !== '')) return [3 /*break*/, 2];
                        this.demandesColor.fill('light');
                        this.clickedDemandeIndex = -1;
                        this.demandes = [];
                        this.isSearching = true;
                        this.initDemande = true;
                        if (search.length == 8) {
                            search = "222" + search;
                        }
                        else {
                            search = search;
                        }
                        this.nsearch = "+" + search;
                        return [4 /*yield*/, _Consulter_Demandes_Service__WEBPACK_IMPORTED_MODULE_4__["ConsulterDemandesServices"].getUserIndicator(this.http, search)];
                    case 1:
                        res = _a.sent();
                        if (res.demandes) {
                            this.exitdemande = true;
                            this.nexitdemande = false;
                            demandes = Object.values(res.demandes);
                            this.demandes = demandes;
                        }
                        else {
                            this.exitdemande = false;
                            this.nexitdemande = true;
                        }
                        this.initDemande = false;
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterDemandesComponent.prototype.endSearch = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.isSearching = false;
                this.exitdemande = false;
                this.nexitdemande = false;
                this.clickedDemandeIndex = -1;
                this.demandesColor.fill('light');
                //@ts-ignore
                document.getElementById("m-search").value = "";
                return [2 /*return*/];
            });
        });
    };
    ConsulterDemandesComponent.ctorParameters = function () { return [
        { type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["Title"] },
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_5__["HttpClient"] }
    ]; };
    ConsulterDemandesComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-consulter-demandes',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./consulter-demandes.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-demandes/consulter-demandes.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./consulter-demandes.component.scss */ "./src/app/demo/dashboard/consulter-demandes/consulter-demandes.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["Title"],
            _angular_common_http__WEBPACK_IMPORTED_MODULE_5__["HttpClient"]])
    ], ConsulterDemandesComponent);
    return ConsulterDemandesComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-demandes/consulter-demandes.module.ts":
/*!********************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-demandes/consulter-demandes.module.ts ***!
  \********************************************************************************/
/*! exports provided: ConsulterDemandesModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterDemandesModule", function() { return ConsulterDemandesModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var angular_webstorage_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! angular-webstorage-service */ "./node_modules/angular-webstorage-service/bundles/angular-webstorage-service.es5.js");
/* harmony import */ var _consulter_demandes_routing_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./consulter-demandes-routing.module */ "./src/app/demo/dashboard/consulter-demandes/consulter-demandes-routing.module.ts");
/* harmony import */ var _consulter_demandes_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./consulter-demandes.component */ "./src/app/demo/dashboard/consulter-demandes/consulter-demandes.component.ts");
/* harmony import */ var _map_map_module__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../map/map.module */ "./src/app/demo/dashboard/map/map.module.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _details_demande_details_demande_module__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./details-demande/details-demande.module */ "./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.module.ts");












var ConsulterDemandesModule = /** @class */ (function () {
    function ConsulterDemandesModule() {
    }
    ConsulterDemandesModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _consulter_demandes_routing_module__WEBPACK_IMPORTED_MODULE_7__["ConsulterDemandesRoutingModule"],
                _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__["SharedModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ReactiveFormsModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbProgressbarModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbTabsetModule"],
                angular_webstorage_service__WEBPACK_IMPORTED_MODULE_6__["StorageServiceModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbCollapseModule"],
                _map_map_module__WEBPACK_IMPORTED_MODULE_9__["MapModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_10__["HttpClientModule"],
                _details_demande_details_demande_module__WEBPACK_IMPORTED_MODULE_11__["DetailsDemandeModule"]
            ],
            declarations: [
                _consulter_demandes_component__WEBPACK_IMPORTED_MODULE_8__["ConsulterDemandesComponent"],
            ],
            providers: [],
        })
    ], ConsulterDemandesModule);
    return ConsulterDemandesModule;
}());



/***/ })

}]);
//# sourceMappingURL=consulter-demandes-consulter-demandes-module.js.map