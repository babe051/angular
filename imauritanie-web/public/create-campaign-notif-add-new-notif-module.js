(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["create-campaign-notif-add-new-notif-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/create-campaign-notif/add-new-notif.component.html":
/*!*************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/create-campaign-notif/add-new-notif.component.html ***!
  \*************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<app-alert type=\"{{type}}\" dismiss=\"true\" class=\"alert\" id=\"alert\" hidden>{{alertText}}</app-alert>\n<div class=\"row\">\n    <div class=\"col-sm-12\">\n        <app-card [options]=\"false\" cardTitle=\"Information de la notification\">\n            <form autocomplete=\"off\" [formGroup]=\"AddForm\">\n                <label >Type de notifications</label>\n\n                <div class=\"row mb-3\">\n                    <div class=\"col-sm-4\">\n                        <div class=\"custom-control custom-switch\">\n                            <input type=\"checkbox\" class=\"custom-control-input\" id=\"isQrcode\" \n                                [checked]=\"isQrcode\" (change)=\"onNotificationTypeChange('qrcode')\">\n                            <label class=\"custom-control-label\" for=\"isQrcode\">Qrcode</label>\n                        </div>\n                    </div>\n                    <div class=\"col-sm-4\">\n                        <div class=\"custom-control custom-switch\">\n                            <input type=\"checkbox\" class=\"custom-control-input\" id=\"isImage\" \n                                [checked]=\"isImage\" (change)=\"onNotificationTypeChange('image')\">\n                            <label class=\"custom-control-label\" for=\"isImage\">Image</label>\n                        </div>\n                    </div>\n                    <div class=\"col-sm-4\">\n                        <div class=\"custom-control custom-switch\">\n                            <input type=\"checkbox\" class=\"custom-control-input\" id=\"isText\" \n                                [checked]=\"isText\" (change)=\"onNotificationTypeChange('text')\">\n                            <label class=\"custom-control-label\" for=\"isText\">Texte</label>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"custom-control custom-switch mb-3\" *ngIf=\"haveRoleTopic\">\n                    <input type=\"checkbox\" class=\"custom-control-input\" id=\"NumberOrAll\" [disabled]=\"isSubmitted\"\n                        [checked]=\"NumberOrAll\" (change)=\"isNumberOrAll()\">\n                    <label class=\"custom-control-label\" for=\"NumberOrAll\">\n                     Tous les utilisateurs</label>\n                </div>\n                <div class=\"column\">\n                    <div class=\"col-md-12\" *ngIf=\"!NumberOrAll\">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputNumTel1\">Numéro Téléphone</label>\n                            <input type=\"tel\" class=\"form-control\" formControlName=\"phoneNumber\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-12\">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputEmail1\">Message ar</label>\n                            <input type=\"text\" class=\"form-control\" formControlName=\"messagear\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-12\">\n                        <div class=\"form-group\">\n                            <label style=\"font: bold;\">Message fr</label>\n                            <input type=\"text\" class=\"form-control\" formControlName=\"messagefr\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-12\">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputNom1\">Titre</label>\n                            <input type=\"text\" class=\"form-control\" formControlName=\"titre\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-12\" *ngIf=\"isQrcode\">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputNumTel1\">Administration</label>\n                            <select class=\"form-control\" formControlName=\"selectedOption\" required>\n                                <option *ngFor=\"let option of options\" [value]=\"option.value\">{{ option.label }}</option>\n                            </select>\n                        </div>\n                    </div>\n                    <div class=\"col-md-12\" *ngIf=\"isImage\">\n                        <input type=\"file\" id=\"file-input\" (change)=\"onFileSelected($event)\" accept=\"image/*\">\n                        <label class=\"upload-button\" for=\"file-input\">Select Image</label>\n                        <div id=\"selected-image\" *ngIf=\"selectedFile\">\n                            <img *ngIf=\"selectedFile\" [src]=\"selectedFileUrl\" alt=\"Selected Image\">\n                        </div>\n                    </div>\n              \n                </div>\n            </form>\n        </app-card>\n    </div>\n    <div class=\"col-sm-12\" style=\"margin-bottom: 20px;\">\n        <div style=\"float: right;\">\n            <button class=\"btn btn-secondary\" style=\"margin-right: 5px;\" [disabled]=\"isSubmitted\" (click)=\"resetPage()\">Réinitialiser la page</button>\n            <button class=\"btn btn-primary\" (click)=\"SendNotif()\" type=\"button\" [disabled]=\"isSubmitted\">Envoyer Notification</button>\n        </div>\n    </div>\n</div>\n");

/***/ }),

/***/ "./src/app/demo/dashboard/create-campaign-notif/Add-New-Notif-Service.ts":
/*!*******************************************************************************!*\
  !*** ./src/app/demo/dashboard/create-campaign-notif/Add-New-Notif-Service.ts ***!
  \*******************************************************************************/
/*! exports provided: CreateNotifService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CreateNotifService", function() { return CreateNotifService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");



var CreateNotifService = /** @class */ (function () {
    function CreateNotifService() {
    }
    CreateNotifService.createNewAdmin = function (http, admin, isAuth) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_2__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__["URLS"].createNewAdmin, {
                                "admin": admin,
                                "isAuth": isAuth,
                            }, options).toPromise()];
                    case 2:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    CreateNotifService.getAllAdministration = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_2__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__["URLS"].getAlladminstartion, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    CreateNotifService.SendNotifications = function (http, messagear, messagefr, numero, titre, isqr, data) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_2__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__["URLS"].sendNotification, {
                                "messagear": messagear,
                                "messagefr": messagefr,
                                "numero": numero,
                                "titre": titre,
                                "isqr": isqr,
                                "data": data,
                            }, options).toPromise()];
                    case 2:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    return CreateNotifService;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/create-campaign-notif/add-new-notif-routing.module.ts":
/*!**************************************************************************************!*\
  !*** ./src/app/demo/dashboard/create-campaign-notif/add-new-notif-routing.module.ts ***!
  \**************************************************************************************/
/*! exports provided: CreateNotifRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CreateNotifRoutingModule", function() { return CreateNotifRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _add_new_notif_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./add-new-notif.component */ "./src/app/demo/dashboard/create-campaign-notif/add-new-notif.component.ts");




var routes = [
    {
        path: '',
        component: _add_new_notif_component__WEBPACK_IMPORTED_MODULE_3__["CreateNotifComponent"]
    }
];
var CreateNotifRoutingModule = /** @class */ (function () {
    function CreateNotifRoutingModule() {
    }
    CreateNotifRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], CreateNotifRoutingModule);
    return CreateNotifRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/create-campaign-notif/add-new-notif.component.scss":
/*!***********************************************************************************!*\
  !*** ./src/app/demo/dashboard/create-campaign-notif/add-new-notif.component.scss ***!
  \***********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/* styles.css */\n.container {\n  max-width: 600px;\n  margin: auto;\n  padding: 20px;\n  text-align: center;\n}\n.dropdown {\n  width: 100%;\n  padding: 8px 10px;\n  margin-bottom: 20px;\n  font-size: 16px;\n  border: 2px solid #007bff;\n  border-radius: 4px;\n}\n.item-list {\n  list-style-type: none;\n  padding: 0;\n}\n.item-list li {\n  background-color: #f2f2f2;\n  margin-bottom: 10px;\n  padding: 10px;\n  border-radius: 4px;\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-pack: justify;\n          justify-content: space-between;\n  -webkit-box-align: center;\n          align-items: center;\n}\n.delete-button {\n  background-color: #dc3545;\n  color: white;\n  border: none;\n  padding: 6px 12px;\n  border-radius: 4px;\n  cursor: pointer;\n}\n.delete-button:hover {\n  background-color: #c82333;\n}\n/* Style for the file input */\ninput[type=file] {\n  display: none;\n  /* Hide the file input itself */\n}\nlabel.upload-button {\n  display: inline-block;\n  background-color: #007bff;\n  color: #fff;\n  padding: 10px 20px;\n  cursor: pointer;\n  border: none;\n  border-radius: 5px;\n}\n/* Style for the selected image container */\n#selected-image {\n  width: 300px;\n  /* Adjust the width as needed */\n  height: auto;\n  margin-top: 20px;\n  border: 1px solid #ddd;\n  padding: 10px;\n  border-radius: 5px;\n}\n#selected-image img {\n  max-width: 100%;\n  height: auto;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvY3JlYXRlLWNhbXBhaWduLW5vdGlmL2FkZC1uZXctbm90aWYuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL2RlbW8vZGFzaGJvYXJkL2NyZWF0ZS1jYW1wYWlnbi1ub3RpZi9hZGQtbmV3LW5vdGlmLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLGVBQUE7QUFFQTtFQUNJLGdCQUFBO0VBQ0EsWUFBQTtFQUNBLGFBQUE7RUFDQSxrQkFBQTtBQ0FKO0FER0U7RUFDRSxXQUFBO0VBQ0EsaUJBQUE7RUFDQSxtQkFBQTtFQUNBLGVBQUE7RUFDQSx5QkFBQTtFQUNBLGtCQUFBO0FDQUo7QURHRTtFQUNFLHFCQUFBO0VBQ0EsVUFBQTtBQ0FKO0FER0U7RUFDRSx5QkFBQTtFQUNBLG1CQUFBO0VBQ0EsYUFBQTtFQUNBLGtCQUFBO0VBQ0Esb0JBQUE7RUFBQSxhQUFBO0VBQ0EseUJBQUE7VUFBQSw4QkFBQTtFQUNBLHlCQUFBO1VBQUEsbUJBQUE7QUNBSjtBREdFO0VBQ0UseUJBQUE7RUFDQSxZQUFBO0VBQ0EsWUFBQTtFQUNBLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxlQUFBO0FDQUo7QURHRTtFQUNFLHlCQUFBO0FDQUo7QURFRSw2QkFBQTtBQUNGO0VBQ0UsYUFBQTtFQUFlLCtCQUFBO0FDRWpCO0FEQ0E7RUFDRSxxQkFBQTtFQUNBLHlCQUFBO0VBQ0EsV0FBQTtFQUNBLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtBQ0VGO0FEQ0EsMkNBQUE7QUFDQTtFQUNFLFlBQUE7RUFBYywrQkFBQTtFQUNkLFlBQUE7RUFDQSxnQkFBQTtFQUNBLHNCQUFBO0VBQ0EsYUFBQTtFQUNBLGtCQUFBO0FDR0Y7QURBQTtFQUNFLGVBQUE7RUFDQSxZQUFBO0FDR0YiLCJmaWxlIjoic3JjL2FwcC9kZW1vL2Rhc2hib2FyZC9jcmVhdGUtY2FtcGFpZ24tbm90aWYvYWRkLW5ldy1ub3RpZi5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi8qIHN0eWxlcy5jc3MgKi9cblxuLmNvbnRhaW5lciB7XG4gICAgbWF4LXdpZHRoOiA2MDBweDtcbiAgICBtYXJnaW46IGF1dG87XG4gICAgcGFkZGluZzogMjBweDtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIH1cbiAgXG4gIC5kcm9wZG93biB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgcGFkZGluZzogOHB4IDEwcHg7XG4gICAgbWFyZ2luLWJvdHRvbTogMjBweDtcbiAgICBmb250LXNpemU6IDE2cHg7XG4gICAgYm9yZGVyOiAycHggc29saWQgIzAwN2JmZjtcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XG4gIH1cbiAgXG4gIC5pdGVtLWxpc3Qge1xuICAgIGxpc3Qtc3R5bGUtdHlwZTogbm9uZTtcbiAgICBwYWRkaW5nOiAwO1xuICB9XG4gIFxuICAuaXRlbS1saXN0IGxpIHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjJmMmYyO1xuICAgIG1hcmdpbi1ib3R0b206IDEwcHg7XG4gICAgcGFkZGluZzogMTBweDtcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgfVxuICBcbiAgLmRlbGV0ZS1idXR0b24ge1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNkYzM1NDU7XG4gICAgY29sb3I6IHdoaXRlO1xuICAgIGJvcmRlcjogbm9uZTtcbiAgICBwYWRkaW5nOiA2cHggMTJweDtcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICB9XG4gIFxuICAuZGVsZXRlLWJ1dHRvbjpob3ZlciB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2M4MjMzMztcbiAgfVxuICAvKiBTdHlsZSBmb3IgdGhlIGZpbGUgaW5wdXQgKi9cbmlucHV0W3R5cGU9XCJmaWxlXCJdIHtcbiAgZGlzcGxheTogbm9uZTsgLyogSGlkZSB0aGUgZmlsZSBpbnB1dCBpdHNlbGYgKi9cbn1cblxubGFiZWwudXBsb2FkLWJ1dHRvbiB7XG4gIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgYmFja2dyb3VuZC1jb2xvcjogIzAwN2JmZjtcbiAgY29sb3I6ICNmZmY7XG4gIHBhZGRpbmc6IDEwcHggMjBweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBib3JkZXI6IG5vbmU7XG4gIGJvcmRlci1yYWRpdXM6IDVweDtcbn1cblxuLyogU3R5bGUgZm9yIHRoZSBzZWxlY3RlZCBpbWFnZSBjb250YWluZXIgKi9cbiNzZWxlY3RlZC1pbWFnZSB7XG4gIHdpZHRoOiAzMDBweDsgLyogQWRqdXN0IHRoZSB3aWR0aCBhcyBuZWVkZWQgKi9cbiAgaGVpZ2h0OiBhdXRvO1xuICBtYXJnaW4tdG9wOiAyMHB4O1xuICBib3JkZXI6IDFweCBzb2xpZCAjZGRkO1xuICBwYWRkaW5nOiAxMHB4O1xuICBib3JkZXItcmFkaXVzOiA1cHg7XG59XG5cbiNzZWxlY3RlZC1pbWFnZSBpbWcge1xuICBtYXgtd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogYXV0bztcbn1cbiIsIi8qIHN0eWxlcy5jc3MgKi9cbi5jb250YWluZXIge1xuICBtYXgtd2lkdGg6IDYwMHB4O1xuICBtYXJnaW46IGF1dG87XG4gIHBhZGRpbmc6IDIwcHg7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuLmRyb3Bkb3duIHtcbiAgd2lkdGg6IDEwMCU7XG4gIHBhZGRpbmc6IDhweCAxMHB4O1xuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xuICBmb250LXNpemU6IDE2cHg7XG4gIGJvcmRlcjogMnB4IHNvbGlkICMwMDdiZmY7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbn1cblxuLml0ZW0tbGlzdCB7XG4gIGxpc3Qtc3R5bGUtdHlwZTogbm9uZTtcbiAgcGFkZGluZzogMDtcbn1cblxuLml0ZW0tbGlzdCBsaSB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmMmYyZjI7XG4gIG1hcmdpbi1ib3R0b206IDEwcHg7XG4gIHBhZGRpbmc6IDEwcHg7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgZGlzcGxheTogZmxleDtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4uZGVsZXRlLWJ1dHRvbiB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNkYzM1NDU7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgYm9yZGVyOiBub25lO1xuICBwYWRkaW5nOiA2cHggMTJweDtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5kZWxldGUtYnV0dG9uOmhvdmVyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2M4MjMzMztcbn1cblxuLyogU3R5bGUgZm9yIHRoZSBmaWxlIGlucHV0ICovXG5pbnB1dFt0eXBlPWZpbGVdIHtcbiAgZGlzcGxheTogbm9uZTtcbiAgLyogSGlkZSB0aGUgZmlsZSBpbnB1dCBpdHNlbGYgKi9cbn1cblxubGFiZWwudXBsb2FkLWJ1dHRvbiB7XG4gIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgYmFja2dyb3VuZC1jb2xvcjogIzAwN2JmZjtcbiAgY29sb3I6ICNmZmY7XG4gIHBhZGRpbmc6IDEwcHggMjBweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBib3JkZXI6IG5vbmU7XG4gIGJvcmRlci1yYWRpdXM6IDVweDtcbn1cblxuLyogU3R5bGUgZm9yIHRoZSBzZWxlY3RlZCBpbWFnZSBjb250YWluZXIgKi9cbiNzZWxlY3RlZC1pbWFnZSB7XG4gIHdpZHRoOiAzMDBweDtcbiAgLyogQWRqdXN0IHRoZSB3aWR0aCBhcyBuZWVkZWQgKi9cbiAgaGVpZ2h0OiBhdXRvO1xuICBtYXJnaW4tdG9wOiAyMHB4O1xuICBib3JkZXI6IDFweCBzb2xpZCAjZGRkO1xuICBwYWRkaW5nOiAxMHB4O1xuICBib3JkZXItcmFkaXVzOiA1cHg7XG59XG5cbiNzZWxlY3RlZC1pbWFnZSBpbWcge1xuICBtYXgtd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogYXV0bztcbn0iXX0= */");

/***/ }),

/***/ "./src/app/demo/dashboard/create-campaign-notif/add-new-notif.component.ts":
/*!*********************************************************************************!*\
  !*** ./src/app/demo/dashboard/create-campaign-notif/add-new-notif.component.ts ***!
  \*********************************************************************************/
/*! exports provided: CreateNotifComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CreateNotifComponent", function() { return CreateNotifComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_fire_auth__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/fire/auth */ "./node_modules/@angular/fire/auth/index.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var _Add_New_Notif_Service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Add-New-Notif-Service */ "./src/app/demo/dashboard/create-campaign-notif/Add-New-Notif-Service.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _roles_RoleService__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../roles/RoleService */ "./src/app/demo/dashboard/roles/RoleService.ts");
/* harmony import */ var _angular_fire_storage__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/fire/storage */ "./node_modules/@angular/fire/storage/index.js");









var CreateNotifComponent = /** @class */ (function () {
    function CreateNotifComponent(AUTH, formBuilder, http, storage) {
        this.AUTH = AUTH;
        this.formBuilder = formBuilder;
        this.http = http;
        this.storage = storage;
        this.type = "";
        this.alertText = "";
        this.adminRoles = [];
        this.isQrcode = true;
        this.NumberOrAll = false;
        this.isSubmitted = false;
        this.adminGotTheRole = false;
        this.adminCanSeeRoles = false;
        this.administrations = [];
        this.selectedFileUrl = null;
        this.isImage = false;
        this.isText = false;
        this.options = [];
        this.listofSelectedAdmin = [];
        // Add more options as needed
        this.selectedOption = ''; // This variable will hold the selected option value
        this.haveRoleTopic = false;
    }
    CreateNotifComponent.prototype.ngOnInit = function () {
        this.AddForm = this.formBuilder.group({
            messagear: ['',],
            messagefr: [''],
            titre: [''],
            phoneNumber: [''],
            selectedOption: ['']
        });
        this.initializeAdministration();
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["RolesId"].send_topic) != -1) {
            this.haveRoleTopic = true;
        }
    };
    CreateNotifComponent.prototype.ngAfterViewInit = function () {
    };
    CreateNotifComponent.prototype.isNumberOrAll = function () {
        this.NumberOrAll = !this.NumberOrAll;
    };
    CreateNotifComponent.prototype.initializeAdministration = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var adminid, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        adminid = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["Constants"].admin.administration;
                        console.log("myadminnn " + adminid + " " + src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["RolesId"].send_topic));
                        return [4 /*yield*/, _Add_New_Notif_Service__WEBPACK_IMPORTED_MODULE_5__["CreateNotifService"].getAllAdministration(this.http)];
                    case 1:
                        result = _a.sent();
                        console.log("res " + result);
                        if (adminid.toString() != "all") {
                            this.administrations = result.administration
                                ? Object.values(result.administration).filter(function (admin) { return adminid.includes(admin.id || ''); })
                                : [];
                        }
                        else {
                            console.log("hereee");
                            this.administrations = result.administration
                                ? Object.values(result.administration)
                                : [];
                        }
                        this.options = this.administrations.map(function (admin) { return ({
                            value: admin.id,
                            label: admin.nomfr,
                        }); });
                        return [2 /*return*/];
                }
            });
        });
    };
    CreateNotifComponent.prototype.onNotificationTypeChange = function (type) {
        if (type === 'qrcode') {
            this.isQrcode = !this.isQrcode;
            if (this.isQrcode) {
                this.isImage = false;
                this.isText = false;
            }
        }
        else if (type === 'image') {
            this.isImage = !this.isImage;
            if (this.isImage) {
                this.isQrcode = false;
                this.isText = false;
            }
        }
        else if (type === 'text') {
            this.isText = !this.isText;
            if (this.isText) {
                this.isQrcode = false;
                this.isImage = false;
            }
        }
    };
    CreateNotifComponent.prototype.previewFile = function () {
        var _this = this;
        var reader = new FileReader();
        reader.onload = function (e) {
            _this.selectedFileUrl = e.target.result;
        };
        reader.readAsDataURL(this.selectedFile);
    };
    CreateNotifComponent.prototype.showAlert = function (type, text) {
        this.type = type;
        this.alertText = text;
        if (document.getElementById("alert"))
            document.getElementById("alert").hidden = false;
    };
    CreateNotifComponent.prototype.resetPage = function () {
        this.AddForm.reset();
        this.isSubmitted = false;
        _roles_RoleService__WEBPACK_IMPORTED_MODULE_7__["RoleService"].resetPage();
        this.isQrcode = false;
    };
    CreateNotifComponent.prototype.onFileSelected = function (event) {
        this.file = event.target.files[0];
        if (this.file) {
            this.selectedFile = this.file;
            this.previewFile();
        }
    };
    CreateNotifComponent.prototype.uploadImage = function (file) {
        var filePath = "images/" + Date.now() + "_" + file.name;
        var storageRef = this.storage.ref(filePath);
        var uploadTask = storageRef.put(file);
        return new Promise(function (resolve, reject) {
            uploadTask.then(function (snapshot) {
                snapshot.ref.getDownloadURL().then(function (downloadURL) {
                    resolve(downloadURL);
                });
            }).catch(function (error) {
                reject(error);
            });
        });
    };
    CreateNotifComponent.prototype.MakeQrcode = function () {
        var str = {
            "c": this.selectedAdmin.categorie,
            "s": this.selectedAdmin.id,
            "a": this.selectedAdmin.frnomapp,
            "v": 1,
            "h": 123456889098
        };
        console.log("qrcode " + JSON.stringify(str));
        var result = this.objectToBase64String(str);
        return result;
    };
    CreateNotifComponent.prototype.objectToBase64String = function (obj) {
        // Step 1: Convert the JavaScript object to a JSON string
        var jsonString = JSON.stringify(obj);
        // Step 2: Encode the JSON string to Base64
        var encodedString = encodeURIComponent(jsonString);
        console.log("qrcode str " + JSON.stringify(encodedString));
        var base64String = btoa(unescape(encodedString));
        return base64String;
    };
    CreateNotifComponent.prototype.SendNotif = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                try {
                    if (this.isQrcode) {
                        this.SendQrnotif();
                    }
                    else if (this.isImage) {
                        this.SendImgnotif();
                    }
                    else {
                        this.SendTextnotif();
                    }
                }
                catch (e) {
                    console.log("erooor " + JSON.stringify(e));
                }
                return [2 /*return*/];
            });
        });
    };
    CreateNotifComponent.prototype.SendQrnotif = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var data, adminid, result;
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.isSubmitted = true;
                        this.showAlert("info", "Envoi de la notification . . .");
                        data = '';
                        adminid = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["Constants"].admin.administration;
                        this.selectedAdmin = this.administrations.find(function (admin) { return admin.id === _this.AddForm.value.selectedOption; });
                        data = this.MakeQrcode();
                        return [4 /*yield*/, _Add_New_Notif_Service__WEBPACK_IMPORTED_MODULE_5__["CreateNotifService"].SendNotifications(this.http, this.AddForm.value.messagear, this.AddForm.value.messagefr, this.NumberOrAll ?
                                adminid.toString() == "all"
                                    ? "imauritanie" :
                                    this.administrations
                                : this.AddForm.value.phoneNumber, this.AddForm.value.titre, true, data)];
                    case 1:
                        result = _a.sent();
                        //@ts-ignore
                        if (result.status) {
                            this.showAlert("success", "Notification envoyée");
                            this.resetPage();
                        }
                        else {
                            //@ts-ignore
                            this.showAlert("danger", "Notificartion n'a pas été envoyée");
                        }
                        this.isSubmitted = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    CreateNotifComponent.prototype.SendImgnotif = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var adminid;
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.isSubmitted = true;
                        this.showAlert("info", "Envoie  de la notification . . .");
                        adminid = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["Constants"].admin.administration;
                        if (!this.selectedFile) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.uploadImage(this.selectedFile)
                                .then(function (downloadURL) { return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](_this, void 0, void 0, function () {
                                var result;
                                return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            console.log('Image uploaded. Download URL:', downloadURL);
                                            return [4 /*yield*/, _Add_New_Notif_Service__WEBPACK_IMPORTED_MODULE_5__["CreateNotifService"].SendNotifications(this.http, this.AddForm.value.messagear, this.AddForm.value.messagefr, this.NumberOrAll ?
                                                    adminid.toString() == "all"
                                                        ? "imauritanie" :
                                                        this.administrations
                                                    : this.AddForm.value.phoneNumber, this.AddForm.value.titre, false, downloadURL)];
                                        case 1:
                                            result = _a.sent();
                                            //@ts-ignore
                                            if (result.status) {
                                                this.showAlert("success", "Notification envoyée");
                                                // this.resetPage();
                                            }
                                            else {
                                                //@ts-ignore
                                                this.showAlert("danger", "Notificartion n'a pas été envoyée");
                                            }
                                            this.isSubmitted = false;
                                            return [2 /*return*/];
                                    }
                                });
                            }); })
                                .catch(function (error) {
                                console.error('Error uploading image:', error);
                                _this.showAlert("danger", "Une ereur est survenue");
                            })];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        this.showAlert("danger", "Sélectionner une image");
                        _a.label = 3;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    CreateNotifComponent.prototype.SendTextnotif = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var data, adminid, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.isSubmitted = true;
                        this.showAlert("info", "Envoi de la notification . . .");
                        data = 'text';
                        adminid = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["Constants"].admin.administration;
                        return [4 /*yield*/, _Add_New_Notif_Service__WEBPACK_IMPORTED_MODULE_5__["CreateNotifService"].SendNotifications(this.http, this.AddForm.value.messagear, this.AddForm.value.messagefr, this.NumberOrAll ?
                                adminid.toString() == "all"
                                    ? "imauritanie" :
                                    this.administrations
                                : this.AddForm.value.phoneNumber, this.AddForm.value.titre, false, data)];
                    case 1:
                        result = _a.sent();
                        //@ts-ignore
                        if (result.status) {
                            this.showAlert("success", "Notification envoyée");
                            this.resetPage();
                        }
                        else {
                            //@ts-ignore
                            this.showAlert("danger", "Notificartion n'a pas été envoyée");
                        }
                        this.isSubmitted = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    CreateNotifComponent.ctorParameters = function () { return [
        { type: _angular_fire_auth__WEBPACK_IMPORTED_MODULE_2__["AngularFireAuth"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"] },
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_6__["HttpClient"] },
        { type: _angular_fire_storage__WEBPACK_IMPORTED_MODULE_8__["AngularFireStorage"] }
    ]; };
    CreateNotifComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-create-notif',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./add-new-notif.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/create-campaign-notif/add-new-notif.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./add-new-notif.component.scss */ "./src/app/demo/dashboard/create-campaign-notif/add-new-notif.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_fire_auth__WEBPACK_IMPORTED_MODULE_2__["AngularFireAuth"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"],
            _angular_common_http__WEBPACK_IMPORTED_MODULE_6__["HttpClient"],
            _angular_fire_storage__WEBPACK_IMPORTED_MODULE_8__["AngularFireStorage"]])
    ], CreateNotifComponent);
    return CreateNotifComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/create-campaign-notif/add-new-notif.module.ts":
/*!******************************************************************************!*\
  !*** ./src/app/demo/dashboard/create-campaign-notif/add-new-notif.module.ts ***!
  \******************************************************************************/
/*! exports provided: CreateNNotifModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CreateNNotifModule", function() { return CreateNNotifModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var angular_webstorage_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! angular-webstorage-service */ "./node_modules/angular-webstorage-service/bundles/angular-webstorage-service.es5.js");
/* harmony import */ var _roles_roles_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../roles/roles.module */ "./src/app/demo/dashboard/roles/roles.module.ts");
/* harmony import */ var _add_new_notif_routing_module__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./add-new-notif-routing.module */ "./src/app/demo/dashboard/create-campaign-notif/add-new-notif-routing.module.ts");
/* harmony import */ var _add_new_notif_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./add-new-notif.component */ "./src/app/demo/dashboard/create-campaign-notif/add-new-notif.component.ts");











var CreateNNotifModule = /** @class */ (function () {
    function CreateNNotifModule() {
    }
    CreateNNotifModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _add_new_notif_routing_module__WEBPACK_IMPORTED_MODULE_9__["CreateNotifRoutingModule"],
                _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__["SharedModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ReactiveFormsModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbProgressbarModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbTabsetModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_6__["HttpClientModule"],
                angular_webstorage_service__WEBPACK_IMPORTED_MODULE_7__["StorageServiceModule"],
                _roles_roles_module__WEBPACK_IMPORTED_MODULE_8__["RolesModule"],
            ],
            declarations: [
                _add_new_notif_component__WEBPACK_IMPORTED_MODULE_10__["CreateNotifComponent"],
            ],
            providers: [
                _angular_common_http__WEBPACK_IMPORTED_MODULE_6__["HttpClient"]
            ]
        })
    ], CreateNNotifModule);
    return CreateNNotifModule;
}());



/***/ })

}]);
//# sourceMappingURL=create-campaign-notif-add-new-notif-module.js.map