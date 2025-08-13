(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["dashboard-traceability-dashboard-traceability-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability.component.html":
/*!***********************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability.component.html ***!
  \***********************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<!-- <div id=\"main-search\" class=\"main-search open col-sm-12  m-b-15\">\n    <div class=\"input-group\">\n        <input type=\"text\" id=\"m-search\" class=\"form-control\" placeholder=\"Chercher\" #search>\n        <span\n            class=\"input-group-append search-btn btn btn-primary feather icon-search input-group-text\"\n            (click)=\"search(search.value)\">\n        </span>\n    </div>\n</div> -->\n<div *ngIf=\"!adminGotTheRole\" class=\"col-sm-12\">\n    <app-alert type=\"danger\" dismiss=\"false\" class=\"alert\">\n        <h3>Vous ne posséde pas la permission de consulter les Traces et journaux!<br>\n            Veuillez contacter votre administrateur pour cette permission</h3>\n    </app-alert>\n</div>\n<div *ngIf=\"adminGotTheRole\">\n    <div class=\"col-sm-12 m-b-15\">\n\n        <div style=\"margin-bottom: 30px;\">\n            <select class=\"form-control\" (change)=\"changeCollapsed()\">\n                <option><i>Tous les traces</i></option>\n                <option>Les traces d'un administrateur</option>\n            </select>\n        </div>\n    </div>\n    <div id=\"collapseExample\" class=\"col-sm-12\" *ngIf=\"!isCollapsed\">\n        <app-card [hidHeader]=\"true\" [options]=\"false\">\n            <div class=\"text-center\" *ngIf=\"initAdmins\">\n                <div class=\"spinner-border\" role=\"status\">\n                    <span class=\"sr-only\">Loading...</span>\n                </div>\n            </div>\n            <div class=\"col-sm-12\" *ngIf=\"!initAdmins\">\n                <perfect-scrollbar [style.max-height]=\"(130)+'px'\">\n                    <ng-container *ngFor=\"let admin of admins;let adminIndex=index;\">\n                        <app-alert style=\"cursor: pointer;\" [type]=\"adminsColor[adminIndex]\"\n                            (mouseenter)=\"hoverOn(adminIndex)\" (mouseleave)=\"hoverOff(adminIndex)\"\n                            (click)=\"adminClicked(adminIndex)\">\n                            <div class=\"col-sm-12\" style=\"margin-left: -20px;margin-right: -10px;\">\n                                <i class=\"col-md-12 text-left\">{{admin.userName}} </i>\n                            </div>\n                        </app-alert>\n                    </ng-container>\n                </perfect-scrollbar>\n            </div>\n\n        </app-card>\n    </div>\n    <div class=\"col-sm-12 m-b-15\">\n        <app-card [options]=\"false\" [hidHeader]=\"true\">\n            <!-- <div style=\"margin-bottom: 30px;\">\n                <select class=\"form-control\" (change)=\"changeCollapsed()\">\n                    <option>Tous les traces</option>\n                    <option>Les traces d'un administrateur</option>\n                </select>\n            </div> -->\n\n            <app-card [hidHeader]=\"true\" [options]=\"false\">\n                <div class=\"text-center\" hidden>\n                    <div class=\"spinner-border\" role=\"status\">\n                        <span class=\"sr-only\">Loading...</span>\n                    </div>\n                </div>\n                <div class=\"table-responsive\">\n                    <table class=\"table\">\n                        <thead>\n                            <tr>\n                                <th>Date</th>\n                                <th>Administrateur</th>\n                                <th>Description</th>\n                                <th></th>\n                            </tr>\n                        </thead>\n                        <tbody>\n                            <tr *ngIf=\"initTraces && !selectingAdmin\">\n                                <th colspan=\"4\">\n                                    <div class=\"text-center\">\n                                        <div class=\"spinner-border\" role=\"status\">\n                                            <span class=\"sr-only\">Loading...</span>\n                                        </div>\n                                    </div>\n                                </th>\n                            </tr>\n                            <ng-container *ngIf=\"!initTraces && !selectingAdmin\">\n                                <ng-container *ngFor=\"let trace of traces;let traceIndex=index\">\n                                    <tr>\n                                        <th>{{timestampToDate(trace.created)}}</th>\n                                        <th>{{trace.adminUserName}}</th>\n                                        <th>{{trace.description}}</th>\n                                        <th><a (click)=\"openDetail(traceIndex,$event);voirPlusNewRoles=false;\">Voir\n                                                Plus</a>\n                                        </th>\n                                    </tr>\n                                    <tr *ngIf=\"openDetails[traceIndex]\">\n                                        <th colspan=\"8\">\n                                            <i>Details :</i>\n                                            <table class=\"detailsTable\">\n                                                <tr>\n                                                    <th><i>Id</i></th>\n                                                    <th>{{trace.id}}</th>\n                                                </tr>\n                                                <tr>\n                                                    <th><i>Date</i></th>\n                                                    <th>{{timestampToDate(trace.created)}}</th>\n                                                </tr>\n                                                <tr>\n                                                    <th><i>Id de l'Administrateur</i></th>\n                                                    <th>{{trace.idAdmin}}</th>\n                                                </tr>\n                                                <tr>\n                                                    <th><i>Administrateur</i></th>\n                                                    <th>{{trace.adminUserName}}</th>\n                                                </tr>\n                                                <!-- <tr>\n                                                    <th><i>Addresse IP</i></th>\n                                                    <th>{{trace.ipAdresse}}</th>\n                                                </tr> -->\n                                                <tr>\n                                                    <th><i>Type</i></th>\n                                                    <th>{{trace.type}}</th>\n                                                </tr>\n                                                <tr>\n                                                    <th><i>Interface</i></th>\n                                                    <th>{{trace.interface}}</th>\n                                                </tr>\n                                                <tr>\n                                                    <th><i>Description</i></th>\n                                                    <th>{{trace.description}}</th>\n                                                </tr>\n                                                <tr *ngIf=\"trace.justification\">\n                                                    <th><i>Justification</i></th>\n                                                    <th>{{trace.justification}}</th>\n                                                </tr>\n                                                <tr>\n                                                    <th><i>Paramètre</i></th>\n                                                    <th>\n                                                        <ng-container *ngFor=\"let obj of object;let objectIndex=index\">\n                                                            <ng-container\n                                                                *ngIf=\"objectName[objectIndex]=='Rôles affectés'\">\n                                                                <i>Rôles affectés : </i>\n                                                                <a (click)=\"voirPlusNewRoles=!voirPlusNewRoles\">Voir\n                                                                    Plus</a>\n                                                                <br>\n                                                                <table *ngIf=\"voirPlusNewRoles\">\n                                                                    <tr\n                                                                        *ngFor=\"let subObject of object[objectIndex];let roleIndex=index\">\n                                                                        <th>{{subObject.role}}</th>\n                                                                        <th>{{subObject.status}}</th>\n                                                                    </tr>\n                                                                </table>\n                                                            </ng-container>\n                                                            <ng-container\n                                                                *ngIf=\"objectName[objectIndex]!=='Rôles affectés'\">\n                                                                <i>{{objectName[objectIndex]}}</i> :\n                                                                {{object[objectIndex]}}\n                                                            </ng-container>\n                                                            <br>\n                                                        </ng-container>\n                                                    </th>\n                                                </tr>\n                                            </table>\n                                        </th>\n                                    </tr>\n                                </ng-container>\n                            </ng-container>\n\n\n                        </tbody>\n                    </table>\n                </div>\n            </app-card>\n        </app-card>\n    </div>\n</div>");

/***/ }),

/***/ "./src/app/demo/dashboard/dashboard-traceability/DashboardTraceabilityService.ts":
/*!***************************************************************************************!*\
  !*** ./src/app/demo/dashboard/dashboard-traceability/DashboardTraceabilityService.ts ***!
  \***************************************************************************************/
/*! exports provided: DashboardTraceabilityService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DashboardTraceabilityService", function() { return DashboardTraceabilityService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var _admins_list_AdminListService__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../admins-list/AdminListService */ "./src/app/demo/dashboard/admins-list/AdminListService.ts");




var DashboardTraceabilityService = /** @class */ (function () {
    function DashboardTraceabilityService() {
    }
    DashboardTraceabilityService.getTraces = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getTraces, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    DashboardTraceabilityService.getAllAdmins = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _admins_list_AdminListService__WEBPACK_IMPORTED_MODULE_3__["AdminListService"].getAdminsAndRefs(http)];
                    case 1:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    DashboardTraceabilityService.getTracesByAdminId = function (http, idAdmin) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, id, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        id = { idAdmin: idAdmin };
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getTracesByAdminId, id, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    return DashboardTraceabilityService;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability-routing.module.ts":
/*!************************************************************************************************!*\
  !*** ./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability-routing.module.ts ***!
  \************************************************************************************************/
/*! exports provided: DashboardTraceabilityAnalyticsRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DashboardTraceabilityAnalyticsRoutingModule", function() { return DashboardTraceabilityAnalyticsRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _dashboard_traceability_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./dashboard-traceability.component */ "./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability.component.ts");




var routes = [
    {
        path: '',
        component: _dashboard_traceability_component__WEBPACK_IMPORTED_MODULE_3__["DashboardTraceabilityComponent"]
    }
];
var DashboardTraceabilityAnalyticsRoutingModule = /** @class */ (function () {
    function DashboardTraceabilityAnalyticsRoutingModule() {
    }
    DashboardTraceabilityAnalyticsRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], DashboardTraceabilityAnalyticsRoutingModule);
    return DashboardTraceabilityAnalyticsRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability.component.scss":
/*!*********************************************************************************************!*\
  !*** ./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability.component.scss ***!
  \*********************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("a {\n  cursor: pointer;\n  text-decoration: underline;\n}\n\n.detailsTable {\n  width: 100%;\n}\n\n.detailsTable tr {\n  cursor: auto;\n}\n\n.detailsTable tr th {\n  width: 25%;\n  padding: 5px;\n}\n\ni {\n  color: black;\n  font-style: normal;\n  font-weight: bold;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvZGFzaGJvYXJkLXRyYWNlYWJpbGl0eS9kYXNoYm9hcmQtdHJhY2VhYmlsaXR5LmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9kZW1vL2Rhc2hib2FyZC9kYXNoYm9hcmQtdHJhY2VhYmlsaXR5L2Rhc2hib2FyZC10cmFjZWFiaWxpdHkuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxlQUFBO0VBQ0EsMEJBQUE7QUNDSjs7QURFQTtFQUNJLFdBQUE7QUNDSjs7QURBSTtFQUNJLFlBQUE7QUNFUjs7QUREUTtFQUNJLFVBQUE7RUFDQSxZQUFBO0FDR1o7O0FERUE7RUFDSSxZQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtBQ0NKIiwiZmlsZSI6InNyYy9hcHAvZGVtby9kYXNoYm9hcmQvZGFzaGJvYXJkLXRyYWNlYWJpbGl0eS9kYXNoYm9hcmQtdHJhY2VhYmlsaXR5LmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiYXtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgdGV4dC1kZWNvcmF0aW9uOiB1bmRlcmxpbmU7XG59XG5cbi5kZXRhaWxzVGFibGUge1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIHRyIHtcbiAgICAgICAgY3Vyc29yOiBhdXRvO1xuICAgICAgICB0aCB7XG4gICAgICAgICAgICB3aWR0aDogMjUlO1xuICAgICAgICAgICAgcGFkZGluZzogNXB4O1xuICAgICAgICB9XG4gICAgfVxuICAgIFxufVxuaSB7XG4gICAgY29sb3I6YmxhY2s7XG4gICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuIiwiYSB7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgdGV4dC1kZWNvcmF0aW9uOiB1bmRlcmxpbmU7XG59XG5cbi5kZXRhaWxzVGFibGUge1xuICB3aWR0aDogMTAwJTtcbn1cbi5kZXRhaWxzVGFibGUgdHIge1xuICBjdXJzb3I6IGF1dG87XG59XG4uZGV0YWlsc1RhYmxlIHRyIHRoIHtcbiAgd2lkdGg6IDI1JTtcbiAgcGFkZGluZzogNXB4O1xufVxuXG5pIHtcbiAgY29sb3I6IGJsYWNrO1xuICBmb250LXN0eWxlOiBub3JtYWw7XG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xufSJdfQ== */");

/***/ }),

/***/ "./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability.component.ts":
/*!*******************************************************************************************!*\
  !*** ./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability.component.ts ***!
  \*******************************************************************************************/
/*! exports provided: DashboardTraceabilityComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DashboardTraceabilityComponent", function() { return DashboardTraceabilityComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _DashboardTraceabilityService__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./DashboardTraceabilityService */ "./src/app/demo/dashboard/dashboard-traceability/DashboardTraceabilityService.ts");
/* harmony import */ var src_Models_Administrateur__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/Models/Administrateur */ "./src/Models/Administrateur.ts");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");






var DashboardTraceabilityComponent = /** @class */ (function () {
    function DashboardTraceabilityComponent(http) {
        this.http = http;
        this.isCollapsed = true;
        this.openDetails = [];
        this.clickedTraceIndex = -1;
        this.traces = [];
        this.object = [];
        this.objectName = [];
        this.initTraces = true;
        this.initAdmins = true;
        this.admins = [];
        this.clickedAdmin = new src_Models_Administrateur__WEBPACK_IMPORTED_MODULE_4__["Administrateur"]();
        this.clickedAdminIndex = -1;
        this.adminsColor = [];
        this.selectingAdmin = false;
        this.attributName = ["id", "idUser", "attribute", "emailUser", "affectedRoles", "phoneNumber", "email"];
        this.attributDescription = ["Id", "Id utilisateur", "Attribut vue", "Adresse email", "Rôles affectés", "Numéro de téléphone", "Adresse email"];
        this.adminGotTheRole = true;
    }
    DashboardTraceabilityComponent.prototype.ngOnInit = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["RolesId"].Dashbord_Traceability)) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.getAllTraces()];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        this.adminGotTheRole = false;
                        _a.label = 3;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    DashboardTraceabilityComponent.prototype.getAllTraces = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _DashboardTraceabilityService__WEBPACK_IMPORTED_MODULE_3__["DashboardTraceabilityService"].getTraces(this.http)];
                    case 1:
                        result = _a.sent();
                        result.status == true ? this.traces = (result.traces ? Object.values(result.traces) : []) : [];
                        this.openDetails.length = this.traces.length;
                        this.openDetails.fill(false);
                        this.initTraces = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    DashboardTraceabilityComponent.prototype.changeCollapsed = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.isCollapsed = !this.isCollapsed;
                        if (!this.isCollapsed) return [3 /*break*/, 2];
                        this.initTraces = true;
                        this.selectingAdmin = false;
                        return [4 /*yield*/, this.getAllTraces()];
                    case 1:
                        _a.sent();
                        this.initTraces = false;
                        return [3 /*break*/, 4];
                    case 2:
                        this.selectingAdmin = true;
                        this.clickedAdminIndex = -1;
                        return [4 /*yield*/, this.getAllAdmin()];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    DashboardTraceabilityComponent.prototype.openDetail = function (index, event) {
        this.object = [];
        this.objectName = [];
        if (this.clickedTraceIndex !== -1)
            event.target.parentElement.parentElement.parentElement.children[this.clickedTraceIndex].children[3].children[0].innerHTML = "Voir Plus";
        if (this.clickedTraceIndex !== index) {
            this.openDetails.fill(false);
            this.clickedTraceIndex = index;
        }
        for (var i in this.traces[index].object) {
            this.object[this.object.length] = this.getDescriptionFromAttribute(this.traces[index].object[i]);
            this.objectName[this.objectName.length] = this.getDescriptionFromAttribute(i);
        }
        this.openDetails[index] = !this.openDetails[index];
        this.openDetails[index] ? event.target.innerHTML = "Voir Moins" : event.target.innerHTML = "Voir Plus";
    };
    DashboardTraceabilityComponent.prototype.getDescriptionFromAttribute = function (i) {
        var index = this.attributName.indexOf(i);
        return index != -1 ? this.attributDescription[index] : i;
    };
    DashboardTraceabilityComponent.prototype.getAllAdmin = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.initAdmins = true;
                        return [4 /*yield*/, _DashboardTraceabilityService__WEBPACK_IMPORTED_MODULE_3__["DashboardTraceabilityService"].getAllAdmins(this.http)];
                    case 1:
                        result = _a.sent();
                        if (result.status) {
                            this.admins = result.administrateurs ? Object.values(result.administrateurs) : [];
                            this.adminsColor.length = this.admins.length;
                            this.adminsColor.fill("light");
                        }
                        this.initAdmins = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    DashboardTraceabilityComponent.prototype.adminClicked = function (index) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(this.clickedAdminIndex !== index)) return [3 /*break*/, 2];
                        this.clickedAdmin = this.admins[index];
                        this.clickedAdminIndex = index;
                        this.adminsColor.fill("light");
                        this.adminsColor[index] = "primary";
                        this.selectingAdmin = false;
                        return [4 /*yield*/, this.getTracesByAdminId(this.admins[index].id)];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    DashboardTraceabilityComponent.prototype.getTracesByAdminId = function (id) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.initTraces = true;
                        return [4 /*yield*/, _DashboardTraceabilityService__WEBPACK_IMPORTED_MODULE_3__["DashboardTraceabilityService"].getTracesByAdminId(this.http, id)];
                    case 1:
                        result = _a.sent();
                        result.status == true ? this.traces = (result.traces ? Object.values(result.traces) : []) : [];
                        this.initTraces = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    DashboardTraceabilityComponent.prototype.timestampToDate = function (timestamp) {
        var date = new Date(timestamp);
        return this.valueOf(date.getDate()) + "/" + this.valueOf(date.getMonth().valueOf() + 1) + "/" + date.getFullYear() + " - " + this.valueOf(date.getHours()) + ":" + this.valueOf(date.getMinutes()) + ":" + this.valueOf(date.getSeconds());
    };
    DashboardTraceabilityComponent.prototype.valueOf = function (i) {
        if (i < 10) {
            return "0" + i;
        }
        return i.toString();
    };
    DashboardTraceabilityComponent.prototype.hoverOn = function (adminIndex) {
        if (adminIndex !== this.clickedAdminIndex)
            this.adminsColor[adminIndex] = "dark";
    };
    DashboardTraceabilityComponent.prototype.hoverOff = function (adminIndex) {
        if (adminIndex === this.clickedAdminIndex) {
            this.adminsColor[adminIndex] = "primary";
        }
        else {
            this.adminsColor[adminIndex] = "light";
        }
    };
    DashboardTraceabilityComponent.ctorParameters = function () { return [
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"] }
    ]; };
    DashboardTraceabilityComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-dashboard-traceability',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./dashboard-traceability.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./dashboard-traceability.component.scss */ "./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"]])
    ], DashboardTraceabilityComponent);
    return DashboardTraceabilityComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability.module.ts":
/*!****************************************************************************************!*\
  !*** ./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability.module.ts ***!
  \****************************************************************************************/
/*! exports provided: DashboardTraceabilityModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DashboardTraceabilityModule", function() { return DashboardTraceabilityModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _dashboard_traceability_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./dashboard-traceability.component */ "./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability.component.ts");
/* harmony import */ var _dashboard_traceability_routing_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./dashboard-traceability-routing.module */ "./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability-routing.module.ts");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var src_app_theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");








var DashboardTraceabilityModule = /** @class */ (function () {
    function DashboardTraceabilityModule() {
    }
    DashboardTraceabilityModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            declarations: [_dashboard_traceability_component__WEBPACK_IMPORTED_MODULE_3__["DashboardTraceabilityComponent"]],
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _dashboard_traceability_routing_module__WEBPACK_IMPORTED_MODULE_4__["DashboardTraceabilityAnalyticsRoutingModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbDropdownModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbCollapseModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbAccordionModule"],
                src_app_theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_6__["SharedModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_7__["HttpClientModule"],
            ], exports: [_dashboard_traceability_component__WEBPACK_IMPORTED_MODULE_3__["DashboardTraceabilityComponent"]]
        })
    ], DashboardTraceabilityModule);
    return DashboardTraceabilityModule;
}());



/***/ })

}]);
//# sourceMappingURL=dashboard-traceability-dashboard-traceability-module.js.map