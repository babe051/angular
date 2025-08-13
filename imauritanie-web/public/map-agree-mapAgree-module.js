(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["map-agree-mapAgree-module"],{

/***/ "./node_modules/@angular/fire/functions/functions.js":
/*!***********************************************************!*\
  !*** ./node_modules/@angular/fire/functions/functions.js ***!
  \***********************************************************/
/*! exports provided: FunctionsRegionToken, FUNCTIONS_REGION, FUNCTIONS_ORIGIN, ORIGIN, REGION, AngularFireFunctions */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FunctionsRegionToken", function() { return FunctionsRegionToken; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FUNCTIONS_REGION", function() { return FUNCTIONS_REGION; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FUNCTIONS_ORIGIN", function() { return FUNCTIONS_ORIGIN; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ORIGIN", function() { return ORIGIN; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "REGION", function() { return REGION; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AngularFireFunctions", function() { return AngularFireFunctions; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ "./node_modules/rxjs/_esm5/index.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");
/* harmony import */ var _angular_fire__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/fire */ "./node_modules/@angular/fire/index.js");
var __decorate = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (undefined && undefined.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (undefined && undefined.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};





var FunctionsRegionToken = new _angular_core__WEBPACK_IMPORTED_MODULE_0__["InjectionToken"]('angularfire2.functions.region');
var FUNCTIONS_REGION = FunctionsRegionToken;
var FUNCTIONS_ORIGIN = new _angular_core__WEBPACK_IMPORTED_MODULE_0__["InjectionToken"]('angularfire2.functions.origin');
var ORIGIN = FUNCTIONS_ORIGIN;
var REGION = FunctionsRegionToken;
var AngularFireFunctions = (function () {
    function AngularFireFunctions(options, nameOrConfig, platformId, zone, region, origin) {
        this.schedulers = new _angular_fire__WEBPACK_IMPORTED_MODULE_3__["ɵAngularFireSchedulers"](zone);
        this.functions = zone.runOutsideAngular(function () {
            var app = Object(_angular_fire__WEBPACK_IMPORTED_MODULE_3__["_firebaseAppFactory"])(options, zone, nameOrConfig);
            return app.functions(region || undefined);
        });
        if (origin) {
            this.functions.useFunctionsEmulator(origin);
        }
    }
    AngularFireFunctions.prototype.httpsCallable = function (name) {
        var _this = this;
        var callable = this.functions.httpsCallable(name);
        return function (data) {
            var callable$ = Object(rxjs__WEBPACK_IMPORTED_MODULE_1__["from"])(callable(data));
            return callable$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["observeOn"])(_this.schedulers.outsideAngular), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["map"])(function (r) { return r.data; }));
        };
    };
    AngularFireFunctions = __decorate([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["Injectable"])(),
        __param(0, Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["Inject"])(_angular_fire__WEBPACK_IMPORTED_MODULE_3__["FIREBASE_OPTIONS"])),
        __param(1, Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["Optional"])()), __param(1, Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["Inject"])(_angular_fire__WEBPACK_IMPORTED_MODULE_3__["FIREBASE_APP_NAME"])),
        __param(2, Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["Inject"])(_angular_core__WEBPACK_IMPORTED_MODULE_0__["PLATFORM_ID"])),
        __param(4, Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["Optional"])()), __param(4, Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["Inject"])(REGION)),
        __param(5, Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["Optional"])()), __param(5, Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["Inject"])(ORIGIN)),
        __metadata("design:paramtypes", [Object, Object, Object,
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["NgZone"], Object, Object])
    ], AngularFireFunctions);
    return AngularFireFunctions;
}());

//# sourceMappingURL=functions.js.map

/***/ }),

/***/ "./node_modules/@angular/fire/functions/functions.module.js":
/*!******************************************************************!*\
  !*** ./node_modules/@angular/fire/functions/functions.module.js ***!
  \******************************************************************/
/*! exports provided: AngularFireFunctionsModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AngularFireFunctionsModule", function() { return AngularFireFunctionsModule; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _functions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./functions */ "./node_modules/@angular/fire/functions/functions.js");
/* harmony import */ var firebase_functions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! firebase/functions */ "./node_modules/firebase/functions/dist/index.esm.js");
var __decorate = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};



var AngularFireFunctionsModule = (function () {
    function AngularFireFunctionsModule() {
    }
    AngularFireFunctionsModule = __decorate([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["NgModule"])({
            providers: [_functions__WEBPACK_IMPORTED_MODULE_1__["AngularFireFunctions"]]
        })
    ], AngularFireFunctionsModule);
    return AngularFireFunctionsModule;
}());

//# sourceMappingURL=functions.module.js.map

/***/ }),

/***/ "./node_modules/@angular/fire/functions/index.js":
/*!*******************************************************!*\
  !*** ./node_modules/@angular/fire/functions/index.js ***!
  \*******************************************************/
/*! exports provided: FunctionsRegionToken, FUNCTIONS_REGION, FUNCTIONS_ORIGIN, ORIGIN, REGION, AngularFireFunctions, AngularFireFunctionsModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _public_api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./public_api */ "./node_modules/@angular/fire/functions/public_api.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FunctionsRegionToken", function() { return _public_api__WEBPACK_IMPORTED_MODULE_0__["FunctionsRegionToken"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FUNCTIONS_REGION", function() { return _public_api__WEBPACK_IMPORTED_MODULE_0__["FUNCTIONS_REGION"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FUNCTIONS_ORIGIN", function() { return _public_api__WEBPACK_IMPORTED_MODULE_0__["FUNCTIONS_ORIGIN"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ORIGIN", function() { return _public_api__WEBPACK_IMPORTED_MODULE_0__["ORIGIN"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "REGION", function() { return _public_api__WEBPACK_IMPORTED_MODULE_0__["REGION"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "AngularFireFunctions", function() { return _public_api__WEBPACK_IMPORTED_MODULE_0__["AngularFireFunctions"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "AngularFireFunctionsModule", function() { return _public_api__WEBPACK_IMPORTED_MODULE_0__["AngularFireFunctionsModule"]; });


//# sourceMappingURL=index.js.map

/***/ }),

/***/ "./node_modules/@angular/fire/functions/public_api.js":
/*!************************************************************!*\
  !*** ./node_modules/@angular/fire/functions/public_api.js ***!
  \************************************************************/
/*! exports provided: FunctionsRegionToken, FUNCTIONS_REGION, FUNCTIONS_ORIGIN, ORIGIN, REGION, AngularFireFunctions, AngularFireFunctionsModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _functions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./functions */ "./node_modules/@angular/fire/functions/functions.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FunctionsRegionToken", function() { return _functions__WEBPACK_IMPORTED_MODULE_0__["FunctionsRegionToken"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FUNCTIONS_REGION", function() { return _functions__WEBPACK_IMPORTED_MODULE_0__["FUNCTIONS_REGION"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FUNCTIONS_ORIGIN", function() { return _functions__WEBPACK_IMPORTED_MODULE_0__["FUNCTIONS_ORIGIN"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ORIGIN", function() { return _functions__WEBPACK_IMPORTED_MODULE_0__["ORIGIN"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "REGION", function() { return _functions__WEBPACK_IMPORTED_MODULE_0__["REGION"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "AngularFireFunctions", function() { return _functions__WEBPACK_IMPORTED_MODULE_0__["AngularFireFunctions"]; });

/* harmony import */ var _functions_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./functions.module */ "./node_modules/@angular/fire/functions/functions.module.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "AngularFireFunctionsModule", function() { return _functions_module__WEBPACK_IMPORTED_MODULE_1__["AngularFireFunctionsModule"]; });



//# sourceMappingURL=public_api.js.map

/***/ }),

/***/ "./node_modules/firebase/functions/dist/index.esm.js":
/*!***********************************************************!*\
  !*** ./node_modules/firebase/functions/dist/index.esm.js ***!
  \***********************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _firebase_functions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @firebase/functions */ "./node_modules/@firebase/functions/dist/index.cjs.js");
/* harmony import */ var _firebase_functions__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_firebase_functions__WEBPACK_IMPORTED_MODULE_0__);

//# sourceMappingURL=index.esm.js.map


/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/map-agree/mapAgree.component.html":
/*!********************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/map-agree/mapAgree.component.html ***!
  \********************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div *ngIf=\"!adminGotTheRole\" class=\"col-sm-12\">\n  <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\">\n    <h3>Vous ne posséde pas la permission de consulter les agréés!<br>\n      Veusillez contacter votre administrateur pour cette permission</h3>\n  </app-alert>\n</div>\n<div *ngIf=\"adminGotTheRole\" class=\"row\">\n  <div class=\"col-sm-12 m-b-15\">\n    <div id=\"main-search\" class=\"main-search open\">\n      <div class=\"input-group\">\n        <input type=\"text\" id=\"m-search\" class=\"form-control\" placeholder=\"Chercher les positions d'une machine par son numéro de téléphone\" [style.width]=\"'130px'\"\n          #searchInput autocomplete=\"off\" onkeydown = \"if (event.keyCode == 13)\n          document.getElementById('click-search').click()\">\n        \n        <span id=\"click-search\" class=\"input-group-append search-btn btn btn-primary feather icon-search input-group-text\"\n          (click)=\"search(searchInput.value)\">\n        </span>\n        <span class=\"input-group-append search-btn btn btn-primary feather icon-cancel input-group-text\"\n          [hidden]=\"!isSearching\" (click)=\"endSearch()\">\n          <span aria-hidden=\"true\">×</span>\n        </span>\n      </div>\n    </div>\n        \n  </div>\n  <div class=\"col-sm-12\" *ngIf=\"nexitlocation\">\n    <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\" id=\"no-search\" >\n      <h6>Aucune résultat trouvée</h6>\n    </app-alert>\n  </div>\n  <div class=\"col-sm-12\" *ngIf=\"isSearching && !nexitlocation && !exitlocation\">\n    <div class=\"text-center\">\n      <div class=\"spinner-border\" role=\"status\">\n        <span class=\"sr-only\">Loading...</span>\n      </div>\n    </div>\n  </div>\n  \n  <div class=\"{{clickedIndex!==-1 ? 'col-sm-7' : 'col-sm-12'}}\" >\n    <app-map></app-map>\n  </div>\n  <div class=\"col-sm-5\" *ngIf=\"clickedIndex!==-1\">\n    <app-agree-details></app-agree-details>\n  </div>\n</div>");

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

/***/ "./src/app/demo/dashboard/map-agree/mapAgree-routing.module.ts":
/*!*********************************************************************!*\
  !*** ./src/app/demo/dashboard/map-agree/mapAgree-routing.module.ts ***!
  \*********************************************************************/
/*! exports provided: MapAgreeRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MapAgreeRoutingModule", function() { return MapAgreeRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _mapAgree_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./mapAgree.component */ "./src/app/demo/dashboard/map-agree/mapAgree.component.ts");




var routes = [
    {
        path: '',
        component: _mapAgree_component__WEBPACK_IMPORTED_MODULE_3__["MapAgreeComponent"]
    }
];
var MapAgreeRoutingModule = /** @class */ (function () {
    function MapAgreeRoutingModule() {
    }
    MapAgreeRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], MapAgreeRoutingModule);
    return MapAgreeRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/map-agree/mapAgree.component.scss":
/*!******************************************************************!*\
  !*** ./src/app/demo/dashboard/map-agree/mapAgree.component.scss ***!
  \******************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".map-border {\n  position: relative;\n  height: 662px;\n}\n\n#map {\n  height: 100%;\n}\n\ni {\n  color: black;\n  font-style: normal;\n  font-weight: bold;\n}\n\n.app-alert.alert {\n  color: black;\n}\n\nimg {\n  width: 25px;\n  cursor: pointer;\n}\n\n.row {\n  margin: 0px;\n}\n\n.alert-border {\n  border: solid lightgrey 1px;\n  border-radius: 10px;\n  padding: 2px;\n}\n\n.card.ng-star-inserted {\n  margin-bottom: 0px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvbWFwLWFncmVlL21hcEFncmVlLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9kZW1vL2Rhc2hib2FyZC9tYXAtYWdyZWUvbWFwQWdyZWUuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUU7RUFDQSxrQkFBQTtFQUNBLGFBQUE7QUNDRjs7QURFRTtFQUNFLFlBQUE7QUNDSjs7QURHQTtFQUNJLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGlCQUFBO0FDQUo7O0FER0k7RUFDSSxZQUFBO0FDQVI7O0FES0E7RUFDRyxXQUFBO0VBQ0EsZUFBQTtBQ0ZIOztBRElBO0VBQ0ksV0FBQTtBQ0RKOztBREdBO0VBQ0ksMkJBQUE7RUFDQSxtQkFBQTtFQUNBLFlBQUE7QUNBSjs7QURHSTtFQUNJLGtCQUFBO0FDQVIiLCJmaWxlIjoic3JjL2FwcC9kZW1vL2Rhc2hib2FyZC9tYXAtYWdyZWUvbWFwQWdyZWUuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIgIC5tYXAtYm9yZGVyIHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBoZWlnaHQ6IDY2MnB4O1xuICB9XG4gIFxuICAjbWFwIHtcbiAgICBoZWlnaHQ6IDEwMCU7XG4gIH1cbiBcblxuaXtcbiAgICBjb2xvcjpibGFjaztcbiAgICBmb250LXN0eWxlOiBub3JtYWw7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG4uYXBwLWFsZXJ0e1xuICAgICYuYWxlcnR7XG4gICAgICAgIGNvbG9yOmJsYWNrO1xuICAgICAgICBcbiAgICB9XG4gICAgXG59XG5pbWcge1xuICAgd2lkdGg6MjVweDsgXG4gICBjdXJzb3I6IHBvaW50ZXI7XG59XG4ucm93e1xuICAgIG1hcmdpbjogMHB4O1xufVxuLmFsZXJ0LWJvcmRlcntcbiAgICBib3JkZXI6IHNvbGlkIGxpZ2h0Z3JleSAxcHg7XG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgICBwYWRkaW5nOiAycHg7XG59XG4uY2FyZCB7XG4gICAgJi5uZy1zdGFyLWluc2VydGVke1xuICAgICAgICBtYXJnaW4tYm90dG9tOiAwcHg7XG4gICAgfVxufSIsIi5tYXAtYm9yZGVyIHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBoZWlnaHQ6IDY2MnB4O1xufVxuXG4jbWFwIHtcbiAgaGVpZ2h0OiAxMDAlO1xufVxuXG5pIHtcbiAgY29sb3I6IGJsYWNrO1xuICBmb250LXN0eWxlOiBub3JtYWw7XG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuXG4uYXBwLWFsZXJ0LmFsZXJ0IHtcbiAgY29sb3I6IGJsYWNrO1xufVxuXG5pbWcge1xuICB3aWR0aDogMjVweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4ucm93IHtcbiAgbWFyZ2luOiAwcHg7XG59XG5cbi5hbGVydC1ib3JkZXIge1xuICBib3JkZXI6IHNvbGlkIGxpZ2h0Z3JleSAxcHg7XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gIHBhZGRpbmc6IDJweDtcbn1cblxuLmNhcmQubmctc3Rhci1pbnNlcnRlZCB7XG4gIG1hcmdpbi1ib3R0b206IDBweDtcbn0iXX0= */");

/***/ }),

/***/ "./src/app/demo/dashboard/map-agree/mapAgree.component.ts":
/*!****************************************************************!*\
  !*** ./src/app/demo/dashboard/map-agree/mapAgree.component.ts ***!
  \****************************************************************/
/*! exports provided: MapAgreeComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MapAgreeComponent", function() { return MapAgreeComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _MapAgreeService__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./MapAgreeService */ "./src/app/demo/dashboard/map-agree/MapAgreeService.ts");
/* harmony import */ var _map_MapServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../map/MapServices */ "./src/app/demo/dashboard/map/MapServices.ts");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");







var MapAgreeComponent = /** @class */ (function () {
    function MapAgreeComponent(http, titleService) {
        this.http = http;
        this.titleService = titleService;
        this.window = window;
        this.agrees = [];
        this.locations = [];
        this.displayAgrees = [];
        this.displayLocations = [];
        this.clickedIndex = -1;
        this.nexitlocation = false;
        this.exitlocation = true;
        this.icon1Url = "assets/images/markers/blue.png";
        this.icon0Url = "assets/images/markers/depart.png";
        this.iconNUrl = "assets/images/markers/point.png";
        this.adminGotTheRole = false;
        this.isSearching = false;
        this.initLocation = false;
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_6__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_6__["RolesId"].consulter_agree) !== -1) {
            this.adminGotTheRole = true;
        }
    }
    MapAgreeComponent.prototype.ngOnInit = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.titleService.setTitle("Consulter les Machines");
                //  this.initializeAgrees()
                _MapAgreeService__WEBPACK_IMPORTED_MODULE_4__["MapAgreeService"].get().subscribe(function (item) {
                    if (item.agreeClicked) {
                        _this.agreeClick(item.index, item.marker);
                    }
                    else if (item.fermerAgreeDetails) {
                        _this.fermerAgreeDetails();
                        _this.resize();
                    }
                });
                return [2 /*return*/];
            });
        });
    };
    MapAgreeComponent.prototype.agreeClick = function (index, marker) {
        var _this = this;
        //let clickedAgree = this.displayAgrees[index];
        console.log("aaaaaaaaaaaaaaaaa index " + index);
        var clickedLocation = this.locations[index]; // mettre ce ligne au lieu de ligne 54 pour que agreeClick fonctionne (moetez)
        setTimeout(function () { _MapAgreeService__WEBPACK_IMPORTED_MODULE_4__["MapAgreeService"].setAgree(_this.locations[index]); }, 200);
        // console.log("hhhhhhhhhhhhhhh "+ clickedLocation.lat);
        console.log("aaaaaaaaaaaaaaaaaa " + this.timestampToDate(clickedLocation.time));
        this.clickedIndex = index;
        _map_MapServices__WEBPACK_IMPORTED_MODULE_5__["MapServices"].setNewView([
            clickedLocation.lat,
            clickedLocation.lon,
        ], 18, marker);
        this.resize();
    };
    MapAgreeComponent.prototype.fermerAgreeDetails = function () {
        this.clickedIndex = -1;
    };
    MapAgreeComponent.prototype.initializeAgrees = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.initLocation = true;
                        this.locations = [];
                        return [4 /*yield*/, _MapAgreeService__WEBPACK_IMPORTED_MODULE_4__["MapAgreeService"].getLocation(this.http).then(function (result) {
                                //console.log("aaaaaaaaaaaaaa "+result.locations);
                                var locations = result.locations;
                                var displayLocations = result.displayLocations;
                                _this.locations = (locations ? Object.values(locations) : []);
                                //console.log("aaaaaaaaaaaaaa "+this.locations[0]);
                                displayLocations = (displayLocations ? Object.values(displayLocations) : []);
                                for (var i = 0; i < _this.locations.length; i++) {
                                    //this.displayAgrees[i] = this.createNewBlankAgree(displayAgrees[i]);// mettre se ligne en commentaire pour que la les marckeur s'affiche 
                                    //console.log("aaaaaaaaaaaaaa "+this.locations[i].lat);
                                    _map_MapServices__WEBPACK_IMPORTED_MODULE_5__["MapServices"].addMarker([
                                        _this.locations[i].lat,
                                        _this.locations[i].lon,
                                    ], [
                                        0
                                    ], _this.locations[i].id, false, i, 0, _this.iconNUrl);
                                }
                            })];
                    case 1:
                        _a.sent();
                        this.initLocation = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    // createNewBlankAgree(agree: Agree) {
    //   agree.phoneNumber = "***************";
    //   return agree;
    // }
    MapAgreeComponent.prototype.ngAfterViewInit = function () {
        this.resize();
    };
    MapAgreeComponent.prototype.resize = function () {
        setTimeout(function () { _map_MapServices__WEBPACK_IMPORTED_MODULE_5__["MapServices"].resize(); }, 400);
    };
    MapAgreeComponent.prototype.timestampToDate = function (timestamp) {
        var date = new Date(timestamp);
        return this.valueOf(date.getDate()) + "/" + this.valueOf(date.getMonth().valueOf() + 1) + "/" + date.getFullYear() + " - " + this.valueOf(date.getHours()) + ":" + this.valueOf(date.getMinutes()) + ":" + this.valueOf(date.getSeconds());
    };
    MapAgreeComponent.prototype.valueOf = function (i) {
        if (i < 10) {
            return "0" + i;
        }
        return i.toString();
    };
    MapAgreeComponent.prototype.myFunction = function () {
        document.getElementById("myDropdown").classList.toggle("show");
    };
    MapAgreeComponent.prototype.filterFunctionAdministration = function () {
        var input, output, filter, ul, li, a, i, administrations, j;
        input = document.getElementById("newsearch");
        filter = input.value.toUpperCase();
        var div = document.getElementById("myDropdown");
        i = div.getElementsByTagName("dt");
        for (j = 0; j < i.length; j++) {
            var txtValue = i[j].textContent || i[j].innerText;
            if (txtValue.toUpperCase().indexOf(filter) > -1) {
                i[j].style.display = "";
            }
            else {
                i[j].style.display = "none";
            }
        }
    };
    MapAgreeComponent.prototype.search = function (search) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var startAt, endAt, res, locations, displayLocations, i, phone, datep, id, cordinatelat, cordinatelon, hour_1, t_1, t_2, phoneN, datepN, t, hour, idN;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(search !== "")) return [3 /*break*/, 2];
                        this.initLocation = true;
                        this.isSearching = true;
                        this.exitlocation = false;
                        _map_MapServices__WEBPACK_IMPORTED_MODULE_5__["MapServices"].removeAllMarkers();
                        _MapAgreeService__WEBPACK_IMPORTED_MODULE_4__["MapAgreeService"].closeAgreeDetails();
                        if (search.length == 8) {
                            search = "222" + search;
                        }
                        else {
                            search = search;
                        }
                        startAt = 1654159051047;
                        endAt = 1654162135858;
                        return [4 /*yield*/, _MapAgreeService__WEBPACK_IMPORTED_MODULE_4__["MapAgreeService"].getLocationById(this.http, search, startAt, endAt)];
                    case 1:
                        res = _a.sent();
                        if (res.locations) {
                            this.exitlocation = true;
                            this.nexitlocation = false;
                            locations = Object.values(res.locations);
                            displayLocations = Object.values(res.displayLocations);
                            this.locations = locations;
                            this.displayLocations = displayLocations;
                            for (i = 0; i < this.locations.length - 1; i++) {
                                phone = "+" + parseInt((this.locations[i].id.substring(8)), 36);
                                datep = this.timestampToDate(this.locations[i].time);
                                id = "Id: " + phone + "<br/>Date: " + datep;
                                cordinatelat = 0;
                                cordinatelon = 0;
                                hour_1 = 0;
                                if (i != 0) {
                                    t_1 = Number.parseInt(this.locations[i].time) - Number.parseInt(this.locations[i - 1].time);
                                    hour_1 = t_1 / 3600000;
                                    cordinatelat = this.locations[i - 1].lat;
                                    cordinatelon = this.locations[i - 1].lon;
                                }
                                else {
                                    t_2 = Number.parseInt(this.locations[i].time) - Number.parseInt(this.locations[i].time);
                                    hour_1 = t_2 / 3600000;
                                    cordinatelat = this.locations[i].lat;
                                    cordinatelon = this.locations[i].lon;
                                }
                                _map_MapServices__WEBPACK_IMPORTED_MODULE_5__["MapServices"].addMarker([
                                    this.locations[i].lat,
                                    this.locations[i].lon,
                                ], [
                                    cordinatelat,
                                    cordinatelon,
                                ], id, true, i, hour_1, this.iconNUrl);
                            }
                            phoneN = "+" + parseInt((this.locations[this.locations.length - 1].id.substring(8)), 36);
                            datepN = this.timestampToDate(this.locations[this.locations.length - 1].time);
                            t = Number.parseInt(this.locations[this.locations.length - 1].time) - Number.parseInt(this.locations[this.locations.length - 2].time);
                            hour = t / 3600000;
                            idN = "ID: " + phoneN + "<br/>Date: " + datepN;
                            _map_MapServices__WEBPACK_IMPORTED_MODULE_5__["MapServices"].addMarker([
                                this.locations[this.locations.length - 1].lat,
                                this.locations[this.locations.length - 1].lon,
                            ], [
                                this.locations[this.locations.length - 2].lat,
                                this.locations[this.locations.length - 2].lon,
                            ], idN, true, this.locations.length - 1, hour, this.icon1Url);
                            //fin..
                        }
                        else {
                            this.nexitlocation = true;
                        }
                        this.initLocation = false;
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    MapAgreeComponent.prototype.endSearch = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.isSearching = false;
                this.nexitlocation = false;
                this.exitlocation = true;
                //@ts-ignore
                document.getElementById("m-search").value = "";
                _map_MapServices__WEBPACK_IMPORTED_MODULE_5__["MapServices"].removeAllMarkers();
                _MapAgreeService__WEBPACK_IMPORTED_MODULE_4__["MapAgreeService"].closeAgreeDetails();
                return [2 /*return*/];
            });
        });
    };
    MapAgreeComponent.ctorParameters = function () { return [
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_3__["HttpClient"] },
        { type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_2__["Title"] }
    ]; };
    MapAgreeComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-map-agree',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./mapAgree.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/map-agree/mapAgree.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./mapAgree.component.scss */ "./src/app/demo/dashboard/map-agree/mapAgree.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_3__["HttpClient"],
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_2__["Title"]])
    ], MapAgreeComponent);
    return MapAgreeComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/map-agree/mapAgree.module.ts":
/*!*************************************************************!*\
  !*** ./src/app/demo/dashboard/map-agree/mapAgree.module.ts ***!
  \*************************************************************/
/*! exports provided: MapAgreeModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MapAgreeModule", function() { return MapAgreeModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var angular_webstorage_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! angular-webstorage-service */ "./node_modules/angular-webstorage-service/bundles/angular-webstorage-service.es5.js");
/* harmony import */ var _mapAgree_routing_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./mapAgree-routing.module */ "./src/app/demo/dashboard/map-agree/mapAgree-routing.module.ts");
/* harmony import */ var _mapAgree_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./mapAgree.component */ "./src/app/demo/dashboard/map-agree/mapAgree.component.ts");
/* harmony import */ var _map_map_module__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../map/map.module */ "./src/app/demo/dashboard/map/map.module.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _angular_fire_functions__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/fire/functions */ "./node_modules/@angular/fire/functions/index.js");
/* harmony import */ var _agree_details_agree_details_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./agree-details/agree-details.module */ "./src/app/demo/dashboard/map-agree/agree-details/agree-details.module.ts");













var MapAgreeModule = /** @class */ (function () {
    function MapAgreeModule() {
    }
    MapAgreeModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _mapAgree_routing_module__WEBPACK_IMPORTED_MODULE_7__["MapAgreeRoutingModule"],
                _map_map_module__WEBPACK_IMPORTED_MODULE_9__["MapModule"],
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__["SharedModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ReactiveFormsModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbProgressbarModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbTabsetModule"],
                angular_webstorage_service__WEBPACK_IMPORTED_MODULE_6__["StorageServiceModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbCollapseModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbAccordionModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_10__["HttpClientModule"],
                _angular_fire_functions__WEBPACK_IMPORTED_MODULE_11__["AngularFireFunctionsModule"],
                _agree_details_agree_details_module__WEBPACK_IMPORTED_MODULE_12__["AgreeDetailsModule"],
            ],
            declarations: [
                _mapAgree_component__WEBPACK_IMPORTED_MODULE_8__["MapAgreeComponent"],
            ],
            providers: [],
        })
    ], MapAgreeModule);
    return MapAgreeModule;
}());



/***/ })

}]);
//# sourceMappingURL=map-agree-mapAgree-module.js.map