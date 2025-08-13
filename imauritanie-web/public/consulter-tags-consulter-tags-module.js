(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["consulter-tags-consulter-tags-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-tags/consulter-tags.component.html":
/*!*******************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-tags/consulter-tags.component.html ***!
  \*******************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"row\" style=\"margin-left: -15px;\">\n    <div class=\"col-sm-12 m-b-15\">\n        <div id=\"main-search\" class=\"main-search open\">\n            <!-- <div class=\"input-group\">\n                <input type=\"text\" id=\"m-search\" class=\"form-control\" #searchInput placeholder=\"Chercher une réclamation par le numéro de téléphone de l'utilisateur\" autocomplete=\"off\" onkeydown = \"if (event.keyCode == 13)\n                document.getElementById('click-search').click()\"> -->\n\n<div class=\"input-group\">\n    <input \n    type=\"text\" \n    id=\"searchInput\" \n    class=\"form-control\" \n    [formControl]=\"searchInput\" \n    placeholder=\"Chercher un tag par son nom\" \n    autocomplete=\"true\"\n  >\n\n\n                <!-- (keyup)=\"verifyingSearch($event)\"  -->\n                <!-- <input type=\"date\" id=\"createdDate\" #searchInputdate required=\"required\"> -->\n                <!-- <span id=\"click-search\" class=\"input-group-append search-btn btn btn-primary feather icon-search input-group-text\" (click)=\"GetClaimsBynum(searchInput.value)\" >\n                </span>\n                <span class=\"input-group-append search-btn btn btn-primary feather icon-cancel input-group-text\" [hidden]=\"isSearching\" (click)=\"endSearch()\">\n                    <span aria-hidden=\"true\">×</span>\n                </span> -->\n            </div>\n        </div>\n        <div *ngIf=\"nexitticket\">\n            <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\" id=\"no-search\">\n                <h6>Aucune résultat trouvée</h6>\n            </app-alert>\n        </div>\n        \n    </div>\n    <div class=\"col-md-4\">\n        <app-card [options]=\"false\" cardTitle=\"Liste Des Tags\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-350)+'px'\" [style.min-height]=\"(window.innerHeight-350)+'px'\">\n                <div class=\"text-center\" *ngIf=\"initClaims\">\n                    <div class=\"spinner-border\" role=\"status\">\n                        <span class=\"sr-only\">Loading...</span>\n                    </div>\n                </div>\n                <ng-container *ngFor=\"let tag of filtredtags;let claimsindex=index\">\n                    <app-alert (mouseenter)=\"hoverOn(claimsindex)\" (mouseleave)=\"hoverOff(claimsindex)\" (click)=\"clickRec(tag)\" style=\"cursor: pointer;\" [type]=\"reclamationColor[claimsindex]\">\n                     \n                            <i class=\"col-md-6\"> {{tag.libell}}</i>\n                           \n                     \n                    </app-alert>\n                </ng-container>\n            </perfect-scrollbar>\n        </app-card>\n    </div>\n    <!-- <div class=\"col-md-8\" *ngIf=\"typeExiste\">\n\n        <app-claim-details></app-claim-details>\n    </div>\n    <div class=\"col-md-8\" *ngIf=\"!typeExiste\">\n        \n        <app-card [options]=\"false\" cardTitle=\"Details de la Reclamation\">\n            <div style=\"height: 316px;\"></div>\n        </app-card>\n\n    </div> -->\n    <div class=\"col-md-8\" *ngIf=\"clickedTags.id\">\n        <app-card [options]=\"false\" cardTitle=\"Détails du Tag\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-380)+'px'\" [style.min-height]=\"(window.innerHeight-380)+'px'\">\n            \n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedTags.id\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Id du tag</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedTags.id}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedTags.libell\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Nom fr</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedTags.libell}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedTags.libellAr\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Nom ar</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedTags.libellAr}}</i></app-alert>\n                    </div>\n                    \n                </div>\n            \n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedTags.urlt\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>url icon</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i><a href=\"{{clickedTags.urlt}}\">cliquer ici</a></i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedTags.maxchar\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Maximum caractères</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedTags.maxchar}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedTags.comment\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Commentaire</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedTags.comment}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedTags.commentAr\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Commentaire Ar</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedTags.commentAr}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                \n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedTags.inPutType\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Type</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{getType(clickedTags.inPutType)}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row \" style=\"width: 100%\">\n                    <div class=\"custom-control custom-switch mb-3\" *ngFor=\"let flag of flags;let index=index;\">\n                    <input type=\"checkbox\" class=\"custom-control-input\" id=\"{{flags[index]}}\"   [checked]=\"roleCheck(flag)\" disabled>\n                    <label class=\"custom-control-label\" for=\"{{flag}}\">\n                        {{flag}}</label>\n                        &nbsp; &nbsp; &nbsp;\n                      \n                </div>\n          \n\n                  <div class=\"phone-container\"  *ngIf=\"clickedTags.formFields\">\n                    <div class=\"phone-header\">\n                      <h2>Sondage</h2>\n                    </div>\n                    <div class=\"phone-body\">\n                      <div *ngFor=\"let field of clickedTags.formFields\" class=\"form-field\">\n                        <label>\n                          <span>{{ field.labelFr }}</span>\n                          <span *ngIf=\"field.required\" class=\"required\">*</span>\n                        </label>\n                  \n                        <!-- Display Hint Text (French and Arabic) -->\n                        <small *ngIf=\"field.hintTextFr\">{{ field.hintTextFr }}</small>\n                        <small *ngIf=\"field.hintTextAr\">{{ field.hintTextAr }}</small>\n                  \n                        <!-- Input Type: Text -->\n                        <input\n                          *ngIf=\"field.inputType === 0\" \n                          type=\"text\" \n                          [placeholder]=\"field.hintTextFr\" \n                          [maxLength]=\"field.maxLength\"\n                        />\n                  \n                        <!-- Input Type: Number -->\n                        <input\n                          *ngIf=\"field.inputType === 1\" \n                          type=\"number\" \n                          [placeholder]=\"field.hintTextFr\" \n                          [maxLength]=\"field.maxLength\"\n                        />\n                  \n                        <!-- Input Type: Dropdown -->\n                        <select *ngIf=\"field.inputType === 2\">\n                          <option *ngFor=\"let option of field.optionsFr\">{{ option }}</option>\n                        </select>\n                        <select *ngIf=\"field.inputType === 2\">\n                          <option *ngFor=\"let option of field.optionsAr\">{{ option }}</option>\n                        </select>\n                  \n                        <!-- Input Type: Switch -->\n                        <label *ngIf=\"field.inputType === 3\" class=\"switch\">\n                          <input type=\"checkbox\">\n                          <span class=\"slider\"></span>\n                        </label>\n                  \n                        <!-- Input Type: Checkbox -->\n                        <label *ngIf=\"field.inputType === 4\">\n                          <input type=\"checkbox\"> {{ field.hintTextFr }}\n                        </label>\n                        <label *ngIf=\"field.inputType === 4\">\n                          <input type=\"checkbox\"> {{ field.hintTextAr }}\n                        </label>\n                  \n                        <!-- Input Type: DatePicker -->\n                        <input\n                          *ngIf=\"field.inputType === 5\" \n                          type=\"date\" \n                          [placeholder]=\"field.hintTextFr\"\n                        />\n                      </div>\n                    </div>\n                  </div>\n                  \n                  \n\n              \n                  \n            </div>\n               \n                \n            \n            </perfect-scrollbar>\n            <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" id=\"closeAdd\" (click)=\"ModifyTags.show();ShowModifyTags()\">Modifier</button>\n\n        <br>\n           \n        </app-card>\n    </div>\n\n</div>\n\n<app-ui-modal #ModifyTags [dialogClass]=\"'modal-lg'\" [containerClick]=\"false\">\n    <div class=\"app-modal-body\">\n      <div class=\"text-center\" *ngIf=\"isSubmitted\">\n        <div class=\"spinner-border\" role=\"status\">\n          <span class=\"sr-only\">Loading...</span>\n        </div>\n      </div>\n      <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n        <form autocomplete=\"off\" [formGroup]=\"ModifyForm\">\n          <!-- Existing fields -->\n          <div>\n            <label for=\"exampleInputEmail1\">Nom fr</label>\n            <textarea class=\"form-control\" formControlName=\"nomfr\" required [readonly]=\"isSubmitted\"></textarea>\n          </div>\n          <div>\n            <label style=\"font: bold;\">Nom ar</label>\n            <textarea class=\"form-control\" formControlName=\"nomar\" required [readonly]=\"isSubmitted\"></textarea>\n          </div>\n          <div>\n            <label style=\"font: bold;\">Maximum character</label>\n            <textarea class=\"form-control\" formControlName=\"maxchar\" required [readonly]=\"isSubmitted\"></textarea>\n          </div>\n          <div>\n            <label style=\"font: bold;\">Commentaire Fr (afficher si le tags open)</label>\n            <textarea class=\"form-control\" formControlName=\"commentaire\" required [readonly]=\"isSubmitted\"></textarea>\n          </div>\n          <div>\n            <label style=\"font: bold;\">Commentaire Ar(afficher si le tags open)</label>\n            <textarea class=\"form-control\" formControlName=\"commentaireAr\" required [readonly]=\"isSubmitted\"></textarea>\n          </div>\n          <div class=\"col-md-3\">\n            <div class=\"form-group\">\n              <label for=\"exampleInputNumTel1\">Type de tags</label>\n              <select class=\"form-control\" formControlName=\"selectedOption\" required [disabled]=\"isSubmitted\">\n                <option *ngFor=\"let option of tagsOptionInput\" [value]=\"option.value\">{{ option.label }}</option>\n              </select>\n            </div>\n          </div>\n  \n      \n\n       \n\n          <div formArrayName=\"formFields\">\n            <div *ngFor=\"let field of formFields.controls; let i = index\" [formGroupName]=\"i\" class=\"card mb-3\">\n              <div class=\"card-body\">\n                <div class=\"form-row\">\n                  <div class=\"form-group col-md-6\">\n                    <label for=\"id\">Field ID</label>\n                    <input class=\"form-control\" formControlName=\"id\" id=\"id\" />\n                    <div *ngIf=\"isTgasSubmitted && field.get('id').invalid\" class=\"text-danger\">\n                      Field ID is required.\n                    </div>\n                  </div>\n                  <div class=\"form-group col-md-6\">\n                    <label for=\"labelAr\">Label (Arabic)</label>\n                    <input class=\"form-control\" formControlName=\"labelAr\" id=\"labelAr\" />\n                    <div *ngIf=\"isTgasSubmitted && field.get('labelAr').invalid\" class=\"text-danger\">\n                      Field Label Ar is required.\n                    </div>\n                  </div>\n                  <div class=\"form-group col-md-6\">\n                    <label for=\"labelFr\">Label (French)</label>\n                    <input class=\"form-control\" formControlName=\"labelFr\" id=\"labelFr\" />\n                    <div *ngIf=\"isTgasSubmitted && field.get('labelFr').invalid\" class=\"text-danger\">\n                      Field Label Fr is required.\n                    </div>\n                  </div>\n                  <div class=\"form-group col-md-6\">\n                    <label for=\"inputType\">Input Type</label>\n                    <select class=\"form-control\" formControlName=\"inputType\" id=\"inputType\">\n                      <option value=\"0\">Text</option>\n                      <option value=\"1\">Number</option>\n                      <option value=\"2\">Dropdown</option>\n                      <option value=\"3\">Switch</option>\n                      <option value=\"4\">Checkbox</option>\n                      <option value=\"5\">Date Picker</option>\n                    </select>\n                    <div *ngIf=\"isTgasSubmitted && field.get('inputType').invalid\" class=\"text-danger\">\n                      Field Input Type is required.\n                    </div>\n                  </div>\n                </div>\n                <div class=\"form-row\">\n                  <div class=\"form-group col-md-6\">\n                    <label for=\"required\">Required</label>\n                    <div class=\"custom-control custom-checkbox\">\n                      <input type=\"checkbox\" class=\"custom-control-input\" formControlName=\"required\" id=\"required\" />\n                      <label class=\"custom-control-label\" for=\"required\">Required</label>\n                    </div>\n                  </div>\n                  <div class=\"form-group col-md-6\">\n                    <label for=\"maxLength\">Max Length</label>\n                    <input type=\"number\" class=\"form-control\" formControlName=\"maxLength\" id=\"maxLength\" />\n                  </div>\n                </div>\n                <div class=\"form-row\">\n                  <div class=\"form-group col-md-6\">\n                    <label for=\"hintTextAr\">Hint Text (Arabic)</label>\n                    <input class=\"form-control\" formControlName=\"hintTextAr\" id=\"hintTextAr\" />\n                  </div>\n                  <div class=\"form-group col-md-6\">\n                    <label for=\"hintTextFr\">Hint Text (French)</label>\n                    <input class=\"form-control\" formControlName=\"hintTextFr\" id=\"hintTextFr\" />\n                  </div>\n                </div>\n                <div class=\"form-row\">\n                  <div class=\"form-group col-md-6\">\n                    <label for=\"optionsAr\">Options (Arabic)</label>\n                    <input class=\"form-control\" formControlName=\"optionsAr\" id=\"optionsAr\" />\n                  </div>\n                  <div class=\"form-group col-md-6\">\n                    <label for=\"optionsFr\">Options (French)</label>\n                    <input class=\"form-control\" formControlName=\"optionsFr\" id=\"optionsFr\" />\n                  </div>\n                </div>\n                <button type=\"button\" class=\"btn btn-danger\" (click)=\"removeField(i)\">Remove Field</button>\n              </div>\n            </div>\n          </div>\n\n\n          \n          <button type=\"button\" (click)=\"addField()\">Add Field</button>\n          <br><br>\n          <input type=\"file\" (change)=\"uploadImage($event)\"/>\n          <br><br>\n          <div class=\"custom-control custom-switch mb-3\" *ngFor=\"let flag of flags; let index = index;\">\n            <input type=\"checkbox\" class=\"custom-control-input\" id=\"{{flags[index].substr(1)}}\" (change)=\"updateSelectedFlags(flag)\" [checked]=\"roleCheck(flag)\">\n            <label class=\"custom-control-label\" for=\"{{flag.substr(1)}}\">\n              {{flag}}\n            </label>\n            &nbsp; &nbsp; &nbsp;\n          </div>\n        </form>\n      </perfect-scrollbar>\n    </div>\n    <div class=\"app-modal-footer\">\n      <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\" style=\"margin-right: 10px;\" id=\"closeAddTgs\" (click)=\"ModifyTags.hide()\">Fermer</button>&nbsp;&nbsp;\n      <button class=\"btn btn-primary\" (click)=\"ModiferTags()\" type=\"button\" [disabled]=\"isSubmitted\">Modifier</button>\n    </div>\n  </app-ui-modal>\n  ");

/***/ }),

/***/ "./src/Models/Tags.ts":
/*!****************************!*\
  !*** ./src/Models/Tags.ts ***!
  \****************************/
/*! exports provided: Tags */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Tags", function() { return Tags; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");

var Tags = /** @class */ (function () {
    function Tags() {
    }
    return Tags;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-tags/TagsService.ts":
/*!**************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-tags/TagsService.ts ***!
  \**************************************************************/
/*! exports provided: TagsService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TagsService", function() { return TagsService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");




var TagsService = /** @class */ (function () {
    function TagsService() {
    }
    TagsService.SetTags = function (tag) {
        this.fire.emit({ tag: tag });
    };
    TagsService.processClaim = function (index) {
        this.fire.emit({ process: true, index: index });
    };
    TagsService.getData = function () {
        return this.fire;
    };
    TagsService.initClaims = function () {
        this.fire.emit({ initClaims: true });
    };
    TagsService.getAllTags = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getAllTags, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    TagsService.ModifyTags = function (http, tags) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].ModifyTags, {
                                "tags": tags,
                            }, options).toPromise()];
                    case 2:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    TagsService.fire = new _angular_core__WEBPACK_IMPORTED_MODULE_3__["EventEmitter"]();
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Output"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", _angular_core__WEBPACK_IMPORTED_MODULE_3__["EventEmitter"])
    ], TagsService, "fire", void 0);
    TagsService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Injectable"])()
    ], TagsService);
    return TagsService;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-tags/consulter-tags-routing.module.ts":
/*!********************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-tags/consulter-tags-routing.module.ts ***!
  \********************************************************************************/
/*! exports provided: ConsulterClaimsRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterClaimsRoutingModule", function() { return ConsulterClaimsRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _consulter_tags_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./consulter-tags.component */ "./src/app/demo/dashboard/consulter-tags/consulter-tags.component.ts");




var routes = [
    {
        path: '',
        component: _consulter_tags_component__WEBPACK_IMPORTED_MODULE_3__["ConsulterTagsComponent"]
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

/***/ "./src/app/demo/dashboard/consulter-tags/consulter-tags.component.scss":
/*!*****************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-tags/consulter-tags.component.scss ***!
  \*****************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("i {\n  color: black;\n  font-style: normal;\n  font-weight: bold;\n}\n\n.app-alert.alert {\n  color: black;\n}\n\nimg {\n  width: 25px;\n  cursor: pointer;\n}\n\n.row {\n  margin: 0px;\n}\n\n/* ==================== autocomplete ================*/\n\n.dropdown {\n  position: relative;\n  display: inline-block;\n  margin-left: 0.5%;\n}\n\n/*\n.dropdown-content {\n    display: none;\n    position: relative;\n    background-color: #f6f6f6;\n    min-width: 230px;\n    overflow: auto;\n    border: 1px solid #ddd;\n    z-index: 1;\n}*/\n\n/*\n#newsearch {\n    width: 1002px;\n    box-sizing: border-box;\n    background-position: 14px 12px;\n    background-repeat: no-repeat;\n    font-size: 16px;\n    //border-radius: 5px;\n    //border-bottom: 1px solid #ddd;\n    padding-bottom: 10px;\n    border: 2px solid #bbbbbb;\n    border-radius: 8px;\n    font-family: Georgia, 'Times New Roman', Times, serif;\n    margin-bottom: 10px;\n    //padding: 14px 770px 12px 45px;\n}*/\n\n.dropdown-content {\n  background-color: #ddd;\n  display: none;\n  position: absolute;\n  background-color: #f6f6f6;\n  margin-left: 10px;\n  margin-top: -10px;\n  overflow: auto;\n  border: 2px solid #bbbbbb;\n  border-radius: 8px;\n  z-index: 1;\n}\n\n.dropdown-content dt {\n  color: black;\n  text-decoration: none;\n  display: block;\n}\n\n.dropdown dt:hover {\n  background-color: #ddd;\n}\n\n.show {\n  display: block;\n}\n\n.search-filter {\n  display: -webkit-box;\n  display: flex;\n  flex-wrap: wrap;\n  -webkit-box-align: center;\n          align-items: center;\n  padding: 8px;\n  background-color: #fff;\n  border-radius: 16px;\n}\n\n.filter-chip {\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-align: center;\n          align-items: center;\n  margin: 4px;\n  padding: 8px;\n  background-color: #e0e0e0;\n  border-radius: 16px;\n  cursor: pointer;\n  /* Changed to row to align children horizontally */\n  -webkit-box-orient: horizontal;\n  -webkit-box-direction: normal;\n          flex-direction: row;\n  /* Add wrap in case the contents do not fit in a single row */\n  flex-wrap: wrap;\n}\n\n.description {\n  font-size: 0.9rem;\n  color: #666;\n  margin-left: 8px;\n  /* Add some spacing between the description and preceding content */\n}\n\n.stars {\n  color: #d2b300;\n  margin-left: 8px;\n  /* Add some spacing between the stars and preceding content */\n}\n\n.close-btn {\n  margin-left: 8px;\n  font-weight: bold;\n  cursor: pointer;\n}\n\ninput {\n  border: none;\n  outline: none;\n  padding: 8px;\n  margin: 4px;\n  -webkit-box-flex: 1;\n          flex-grow: 1;\n}\n\ninput::-webkit-input-placeholder {\n  color: #9e9e9e;\n}\n\ninput::-moz-placeholder {\n  color: #9e9e9e;\n}\n\ninput::-ms-input-placeholder {\n  color: #9e9e9e;\n}\n\ninput::placeholder {\n  color: #9e9e9e;\n}\n\n.phone-container {\n  width: 375px;\n  height: 667px;\n  border: 16px solid #ccc;\n  border-top: 60px solid #ccc;\n  border-bottom: 60px solid #ccc;\n  border-radius: 36px;\n  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);\n  margin: 20px auto;\n  background-color: #f7f7f7;\n  overflow: hidden;\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-orient: vertical;\n  -webkit-box-direction: normal;\n          flex-direction: column;\n}\n\n.phone-header {\n  background-color: #4CAF50;\n  color: white;\n  text-align: center;\n  padding: 10px 0;\n  font-size: 18px;\n  font-weight: bold;\n}\n\n.phone-body {\n  padding: 20px;\n  overflow-y: auto;\n  -webkit-box-flex: 1;\n          flex-grow: 1;\n}\n\n.form-field {\n  margin-bottom: 15px;\n}\n\n.form-field label {\n  display: block;\n  font-weight: bold;\n  margin-bottom: 5px;\n}\n\n.form-field .required {\n  color: red;\n}\n\n.form-field small {\n  display: block;\n  color: gray;\n  margin-bottom: 5px;\n}\n\n.form-field input[type=text],\n.form-field input[type=number],\n.form-field select,\n.form-field input[type=date] {\n  width: 100%;\n  padding: 10px;\n  margin-top: 5px;\n  box-sizing: border-box;\n  border: 1px solid #ccc;\n  border-radius: 4px;\n}\n\n.form-field .switch {\n  position: relative;\n  display: inline-block;\n  width: 34px;\n  height: 20px;\n}\n\n.form-field .switch input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.form-field .slider {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #ccc;\n  -webkit-transition: 0.4s;\n  transition: 0.4s;\n  border-radius: 20px;\n}\n\n.form-field .slider:before {\n  position: absolute;\n  content: \"\";\n  height: 14px;\n  width: 14px;\n  left: 3px;\n  bottom: 3px;\n  background-color: white;\n  -webkit-transition: 0.4s;\n  transition: 0.4s;\n  border-radius: 50%;\n}\n\n.form-field input:checked + .slider {\n  background-color: #4CAF50;\n}\n\n.form-field input:checked + .slider:before {\n  -webkit-transform: translateX(14px);\n          transform: translateX(14px);\n}\n\nselect[multiple] {\n  width: 200px;\n  height: 100px;\n  padding: 5px;\n}\n\nbutton {\n  margin-top: 10px;\n  padding: 5px 10px;\n  background-color: #4CAF50;\n  color: white;\n  border: none;\n  border-radius: 4px;\n  cursor: pointer;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvY29uc3VsdGVyLXRhZ3MvY29uc3VsdGVyLXRhZ3MuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL2RlbW8vZGFzaGJvYXJkL2NvbnN1bHRlci10YWdzL2NvbnN1bHRlci10YWdzLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksWUFBQTtFQUNBLGtCQUFBO0VBQ0EsaUJBQUE7QUNDSjs7QURHSTtFQUNJLFlBQUE7QUNBUjs7QURJQTtFQUNJLFdBQUE7RUFDQSxlQUFBO0FDREo7O0FESUE7RUFDSSxXQUFBO0FDREo7O0FES0Esc0RBQUE7O0FBRUE7RUFDSSxrQkFBQTtFQUNBLHFCQUFBO0VBQ0EsaUJBQUE7QUNISjs7QURPQTs7Ozs7Ozs7O0VBQUE7O0FBWUE7Ozs7Ozs7Ozs7Ozs7OztFQUFBOztBQWlCQTtFQUNJLHNCQUFBO0VBQ0EsYUFBQTtFQUNBLGtCQUFBO0VBQ0EseUJBQUE7RUFDQSxpQkFBQTtFQUNBLGlCQUFBO0VBQ0EsY0FBQTtFQUNBLHlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxVQUFBO0FDUEo7O0FEVUE7RUFDSSxZQUFBO0VBRUEscUJBQUE7RUFDQSxjQUFBO0FDUko7O0FEV0E7RUFDSSxzQkFBQTtBQ1JKOztBRFdBO0VBQ0ksY0FBQTtBQ1JKOztBRFdBO0VBQ0ksb0JBQUE7RUFBQSxhQUFBO0VBQ0EsZUFBQTtFQUNBLHlCQUFBO1VBQUEsbUJBQUE7RUFDQSxZQUFBO0VBQ0Esc0JBQUE7RUFDQSxtQkFBQTtBQ1JKOztBRFdFO0VBQ0Usb0JBQUE7RUFBQSxhQUFBO0VBQ0EseUJBQUE7VUFBQSxtQkFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EseUJBQUE7RUFDQSxtQkFBQTtFQUNBLGVBQUE7RUFDQSxrREFBQTtFQUNBLDhCQUFBO0VBQUEsNkJBQUE7VUFBQSxtQkFBQTtFQUNBLDZEQUFBO0VBQ0EsZUFBQTtBQ1JKOztBRFdFO0VBQ0UsaUJBQUE7RUFDQSxXQUFBO0VBQ0EsZ0JBQUE7RUFBa0IsbUVBQUE7QUNQdEI7O0FEVUU7RUFDRSxjQUFBO0VBQ0EsZ0JBQUE7RUFBa0IsNkRBQUE7QUNOdEI7O0FEVUU7RUFDRSxnQkFBQTtFQUNBLGlCQUFBO0VBQ0EsZUFBQTtBQ1BKOztBRFVFO0VBQ0UsWUFBQTtFQUNBLGFBQUE7RUFDQSxZQUFBO0VBQ0EsV0FBQTtFQUNBLG1CQUFBO1VBQUEsWUFBQTtBQ1BKOztBRFVFO0VBQ0UsY0FBQTtBQ1BKOztBRE1FO0VBQ0UsY0FBQTtBQ1BKOztBRE1FO0VBQ0UsY0FBQTtBQ1BKOztBRE1FO0VBQ0UsY0FBQTtBQ1BKOztBRFVFO0VBQ0UsWUFBQTtFQUNBLGFBQUE7RUFDQSx1QkFBQTtFQUNBLDJCQUFBO0VBQ0EsOEJBQUE7RUFDQSxtQkFBQTtFQUNBLHVDQUFBO0VBQ0EsaUJBQUE7RUFDQSx5QkFBQTtFQUNBLGdCQUFBO0VBQ0Esb0JBQUE7RUFBQSxhQUFBO0VBQ0EsNEJBQUE7RUFBQSw2QkFBQTtVQUFBLHNCQUFBO0FDUEo7O0FEVUU7RUFDRSx5QkFBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGVBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7QUNQSjs7QURVRTtFQUNFLGFBQUE7RUFDQSxnQkFBQTtFQUNBLG1CQUFBO1VBQUEsWUFBQTtBQ1BKOztBRFVFO0VBQ0UsbUJBQUE7QUNQSjs7QURVRTtFQUNFLGNBQUE7RUFDQSxpQkFBQTtFQUNBLGtCQUFBO0FDUEo7O0FEVUU7RUFDRSxVQUFBO0FDUEo7O0FEVUU7RUFDRSxjQUFBO0VBQ0EsV0FBQTtFQUNBLGtCQUFBO0FDUEo7O0FEVUU7Ozs7RUFJRSxXQUFBO0VBQ0EsYUFBQTtFQUNBLGVBQUE7RUFDQSxzQkFBQTtFQUNBLHNCQUFBO0VBQ0Esa0JBQUE7QUNQSjs7QURVRTtFQUNFLGtCQUFBO0VBQ0EscUJBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtBQ1BKOztBRFVFO0VBQ0UsVUFBQTtFQUNBLFFBQUE7RUFDQSxTQUFBO0FDUEo7O0FEVUU7RUFDRSxrQkFBQTtFQUNBLGVBQUE7RUFDQSxNQUFBO0VBQ0EsT0FBQTtFQUNBLFFBQUE7RUFDQSxTQUFBO0VBQ0Esc0JBQUE7RUFDQSx3QkFBQTtFQUFBLGdCQUFBO0VBQ0EsbUJBQUE7QUNQSjs7QURVRTtFQUNFLGtCQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxXQUFBO0VBQ0EsU0FBQTtFQUNBLFdBQUE7RUFDQSx1QkFBQTtFQUNBLHdCQUFBO0VBQUEsZ0JBQUE7RUFDQSxrQkFBQTtBQ1BKOztBRFVFO0VBQ0UseUJBQUE7QUNQSjs7QURVRTtFQUNFLG1DQUFBO1VBQUEsMkJBQUE7QUNQSjs7QURTRTtFQUNFLFlBQUE7RUFDQSxhQUFBO0VBQ0EsWUFBQTtBQ05KOztBRFNFO0VBQ0UsZ0JBQUE7RUFDQSxpQkFBQTtFQUNBLHlCQUFBO0VBQ0EsWUFBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGVBQUE7QUNOSiIsImZpbGUiOiJzcmMvYXBwL2RlbW8vZGFzaGJvYXJkL2NvbnN1bHRlci10YWdzL2NvbnN1bHRlci10YWdzLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiaSB7XG4gICAgY29sb3I6IGJsYWNrO1xuICAgIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbn1cblxuLmFwcC1hbGVydCB7XG4gICAgJi5hbGVydCB7XG4gICAgICAgIGNvbG9yOiBibGFjaztcbiAgICB9XG59XG5cbmltZyB7XG4gICAgd2lkdGg6IDI1cHg7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4ucm93IHtcbiAgICBtYXJnaW46IDBweDtcbn1cblxuXG4vKiA9PT09PT09PT09PT09PT09PT09PSBhdXRvY29tcGxldGUgPT09PT09PT09PT09PT09PSovXG5cbi5kcm9wZG93biB7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgICBtYXJnaW4tbGVmdDogMC41JTtcbn1cblxuXG4vKlxuLmRyb3Bkb3duLWNvbnRlbnQge1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmNmY2ZjY7XG4gICAgbWluLXdpZHRoOiAyMzBweDtcbiAgICBvdmVyZmxvdzogYXV0bztcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjZGRkO1xuICAgIHotaW5kZXg6IDE7XG59Ki9cblxuXG4vKlxuI25ld3NlYXJjaCB7XG4gICAgd2lkdGg6IDEwMDJweDtcbiAgICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICAgIGJhY2tncm91bmQtcG9zaXRpb246IDE0cHggMTJweDtcbiAgICBiYWNrZ3JvdW5kLXJlcGVhdDogbm8tcmVwZWF0O1xuICAgIGZvbnQtc2l6ZTogMTZweDtcbiAgICAvL2JvcmRlci1yYWRpdXM6IDVweDtcbiAgICAvL2JvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZGRkO1xuICAgIHBhZGRpbmctYm90dG9tOiAxMHB4O1xuICAgIGJvcmRlcjogMnB4IHNvbGlkICNiYmJiYmI7XG4gICAgYm9yZGVyLXJhZGl1czogOHB4O1xuICAgIGZvbnQtZmFtaWx5OiBHZW9yZ2lhLCAnVGltZXMgTmV3IFJvbWFuJywgVGltZXMsIHNlcmlmO1xuICAgIG1hcmdpbi1ib3R0b206IDEwcHg7XG4gICAgLy9wYWRkaW5nOiAxNHB4IDc3MHB4IDEycHggNDVweDtcbn0qL1xuXG4uZHJvcGRvd24tY29udGVudCB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2RkZDtcbiAgICBkaXNwbGF5OiBub25lO1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjZmNmY2O1xuICAgIG1hcmdpbi1sZWZ0OiAxMHB4O1xuICAgIG1hcmdpbi10b3A6IC0xMHB4O1xuICAgIG92ZXJmbG93OiBhdXRvO1xuICAgIGJvcmRlcjogMnB4IHNvbGlkICNiYmJiYmI7XG4gICAgYm9yZGVyLXJhZGl1czogOHB4O1xuICAgIHotaW5kZXg6IDE7XG59XG5cbi5kcm9wZG93bi1jb250ZW50IGR0IHtcbiAgICBjb2xvcjogYmxhY2s7XG4gICAgLy9wYWRkaW5nOiAxMnB4IDE2cHg7XG4gICAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xuICAgIGRpc3BsYXk6IGJsb2NrO1xufVxuXG4uZHJvcGRvd24gZHQ6aG92ZXIge1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNkZGQ7XG59XG5cbi5zaG93IHtcbiAgICBkaXNwbGF5OiBibG9jaztcbn1cblxuLnNlYXJjaC1maWx0ZXIge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC13cmFwOiB3cmFwO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgcGFkZGluZzogOHB4O1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmY7XG4gICAgYm9yZGVyLXJhZGl1czogMTZweDtcbiAgfVxuICBcbiAgLmZpbHRlci1jaGlwIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgbWFyZ2luOiA0cHg7XG4gICAgcGFkZGluZzogOHB4O1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNlMGUwZTA7XG4gICAgYm9yZGVyLXJhZGl1czogMTZweDtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgLyogQ2hhbmdlZCB0byByb3cgdG8gYWxpZ24gY2hpbGRyZW4gaG9yaXpvbnRhbGx5ICovXG4gICAgZmxleC1kaXJlY3Rpb246IHJvdzsgXG4gICAgLyogQWRkIHdyYXAgaW4gY2FzZSB0aGUgY29udGVudHMgZG8gbm90IGZpdCBpbiBhIHNpbmdsZSByb3cgKi9cbiAgICBmbGV4LXdyYXA6IHdyYXA7IFxuICB9XG4gIFxuICAuZGVzY3JpcHRpb24ge1xuICAgIGZvbnQtc2l6ZTogMC45cmVtO1xuICAgIGNvbG9yOiAjNjY2O1xuICAgIG1hcmdpbi1sZWZ0OiA4cHg7IC8qIEFkZCBzb21lIHNwYWNpbmcgYmV0d2VlbiB0aGUgZGVzY3JpcHRpb24gYW5kIHByZWNlZGluZyBjb250ZW50ICovXG4gIH1cbiAgXG4gIC5zdGFycyB7XG4gICAgY29sb3I6ICNkMmIzMDA7XG4gICAgbWFyZ2luLWxlZnQ6IDhweDsgLyogQWRkIHNvbWUgc3BhY2luZyBiZXR3ZWVuIHRoZSBzdGFycyBhbmQgcHJlY2VkaW5nIGNvbnRlbnQgKi9cbiAgfVxuICBcbiAgXG4gIC5jbG9zZS1idG4ge1xuICAgIG1hcmdpbi1sZWZ0OiA4cHg7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICB9XG4gIFxuICBpbnB1dCB7XG4gICAgYm9yZGVyOiBub25lO1xuICAgIG91dGxpbmU6IG5vbmU7XG4gICAgcGFkZGluZzogOHB4O1xuICAgIG1hcmdpbjogNHB4O1xuICAgIGZsZXgtZ3JvdzogMTtcbiAgfVxuICBcbiAgaW5wdXQ6OnBsYWNlaG9sZGVyIHtcbiAgICBjb2xvcjogIzllOWU5ZTtcbiAgfVxuXG4gIC5waG9uZS1jb250YWluZXIge1xuICAgIHdpZHRoOiAzNzVweDtcbiAgICBoZWlnaHQ6IDY2N3B4O1xuICAgIGJvcmRlcjogMTZweCBzb2xpZCAjY2NjO1xuICAgIGJvcmRlci10b3A6IDYwcHggc29saWQgI2NjYztcbiAgICBib3JkZXItYm90dG9tOiA2MHB4IHNvbGlkICNjY2M7XG4gICAgYm9yZGVyLXJhZGl1czogMzZweDtcbiAgICBib3gtc2hhZG93OiAwIDAgMTBweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG4gICAgbWFyZ2luOiAyMHB4IGF1dG87XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2Y3ZjdmNztcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgfVxuICBcbiAgLnBob25lLWhlYWRlciB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogIzRDQUY1MDtcbiAgICBjb2xvcjogd2hpdGU7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIHBhZGRpbmc6IDEwcHggMDtcbiAgICBmb250LXNpemU6IDE4cHg7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIH1cbiAgXG4gIC5waG9uZS1ib2R5IHtcbiAgICBwYWRkaW5nOiAyMHB4O1xuICAgIG92ZXJmbG93LXk6IGF1dG87XG4gICAgZmxleC1ncm93OiAxO1xuICB9XG4gIFxuICAuZm9ybS1maWVsZCB7XG4gICAgbWFyZ2luLWJvdHRvbTogMTVweDtcbiAgfVxuICBcbiAgLmZvcm0tZmllbGQgbGFiZWwge1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgIG1hcmdpbi1ib3R0b206IDVweDtcbiAgfVxuICBcbiAgLmZvcm0tZmllbGQgLnJlcXVpcmVkIHtcbiAgICBjb2xvcjogcmVkO1xuICB9XG4gIFxuICAuZm9ybS1maWVsZCBzbWFsbCB7XG4gICAgZGlzcGxheTogYmxvY2s7XG4gICAgY29sb3I6IGdyYXk7XG4gICAgbWFyZ2luLWJvdHRvbTogNXB4O1xuICB9XG4gIFxuICAuZm9ybS1maWVsZCBpbnB1dFt0eXBlPVwidGV4dFwiXSxcbiAgLmZvcm0tZmllbGQgaW5wdXRbdHlwZT1cIm51bWJlclwiXSxcbiAgLmZvcm0tZmllbGQgc2VsZWN0LFxuICAuZm9ybS1maWVsZCBpbnB1dFt0eXBlPVwiZGF0ZVwiXSB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgcGFkZGluZzogMTBweDtcbiAgICBtYXJnaW4tdG9wOiA1cHg7XG4gICAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjY2NjO1xuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgfVxuICBcbiAgLmZvcm0tZmllbGQgLnN3aXRjaCB7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgICB3aWR0aDogMzRweDtcbiAgICBoZWlnaHQ6IDIwcHg7XG4gIH1cbiAgXG4gIC5mb3JtLWZpZWxkIC5zd2l0Y2ggaW5wdXQge1xuICAgIG9wYWNpdHk6IDA7XG4gICAgd2lkdGg6IDA7XG4gICAgaGVpZ2h0OiAwO1xuICB9XG4gIFxuICAuZm9ybS1maWVsZCAuc2xpZGVyIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIHRvcDogMDtcbiAgICBsZWZ0OiAwO1xuICAgIHJpZ2h0OiAwO1xuICAgIGJvdHRvbTogMDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjY2NjO1xuICAgIHRyYW5zaXRpb246IDAuNHM7XG4gICAgYm9yZGVyLXJhZGl1czogMjBweDtcbiAgfVxuICBcbiAgLmZvcm0tZmllbGQgLnNsaWRlcjpiZWZvcmUge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBjb250ZW50OiBcIlwiO1xuICAgIGhlaWdodDogMTRweDtcbiAgICB3aWR0aDogMTRweDtcbiAgICBsZWZ0OiAzcHg7XG4gICAgYm90dG9tOiAzcHg7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogd2hpdGU7XG4gICAgdHJhbnNpdGlvbjogMC40cztcbiAgICBib3JkZXItcmFkaXVzOiA1MCU7XG4gIH1cbiAgXG4gIC5mb3JtLWZpZWxkIGlucHV0OmNoZWNrZWQgKyAuc2xpZGVyIHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjNENBRjUwO1xuICB9XG4gIFxuICAuZm9ybS1maWVsZCBpbnB1dDpjaGVja2VkICsgLnNsaWRlcjpiZWZvcmUge1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgxNHB4KTtcbiAgfVxuICBzZWxlY3RbbXVsdGlwbGVdIHtcbiAgICB3aWR0aDogMjAwcHg7XG4gICAgaGVpZ2h0OiAxMDBweDtcbiAgICBwYWRkaW5nOiA1cHg7XG4gIH1cbiAgXG4gIGJ1dHRvbiB7XG4gICAgbWFyZ2luLXRvcDogMTBweDtcbiAgICBwYWRkaW5nOiA1cHggMTBweDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjNENBRjUwO1xuICAgIGNvbG9yOiB3aGl0ZTtcbiAgICBib3JkZXI6IG5vbmU7XG4gICAgYm9yZGVyLXJhZGl1czogNHB4O1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgfVxuICAiLCJpIHtcbiAgY29sb3I6IGJsYWNrO1xuICBmb250LXN0eWxlOiBub3JtYWw7XG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuXG4uYXBwLWFsZXJ0LmFsZXJ0IHtcbiAgY29sb3I6IGJsYWNrO1xufVxuXG5pbWcge1xuICB3aWR0aDogMjVweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4ucm93IHtcbiAgbWFyZ2luOiAwcHg7XG59XG5cbi8qID09PT09PT09PT09PT09PT09PT09IGF1dG9jb21wbGV0ZSA9PT09PT09PT09PT09PT09Ki9cbi5kcm9wZG93biB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICBtYXJnaW4tbGVmdDogMC41JTtcbn1cblxuLypcbi5kcm9wZG93bi1jb250ZW50IHtcbiAgICBkaXNwbGF5OiBub25lO1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjZmNmY2O1xuICAgIG1pbi13aWR0aDogMjMwcHg7XG4gICAgb3ZlcmZsb3c6IGF1dG87XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2RkZDtcbiAgICB6LWluZGV4OiAxO1xufSovXG4vKlxuI25ld3NlYXJjaCB7XG4gICAgd2lkdGg6IDEwMDJweDtcbiAgICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICAgIGJhY2tncm91bmQtcG9zaXRpb246IDE0cHggMTJweDtcbiAgICBiYWNrZ3JvdW5kLXJlcGVhdDogbm8tcmVwZWF0O1xuICAgIGZvbnQtc2l6ZTogMTZweDtcbiAgICAvL2JvcmRlci1yYWRpdXM6IDVweDtcbiAgICAvL2JvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZGRkO1xuICAgIHBhZGRpbmctYm90dG9tOiAxMHB4O1xuICAgIGJvcmRlcjogMnB4IHNvbGlkICNiYmJiYmI7XG4gICAgYm9yZGVyLXJhZGl1czogOHB4O1xuICAgIGZvbnQtZmFtaWx5OiBHZW9yZ2lhLCAnVGltZXMgTmV3IFJvbWFuJywgVGltZXMsIHNlcmlmO1xuICAgIG1hcmdpbi1ib3R0b206IDEwcHg7XG4gICAgLy9wYWRkaW5nOiAxNHB4IDc3MHB4IDEycHggNDVweDtcbn0qL1xuLmRyb3Bkb3duLWNvbnRlbnQge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZGRkO1xuICBkaXNwbGF5OiBub25lO1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmNmY2ZjY7XG4gIG1hcmdpbi1sZWZ0OiAxMHB4O1xuICBtYXJnaW4tdG9wOiAtMTBweDtcbiAgb3ZlcmZsb3c6IGF1dG87XG4gIGJvcmRlcjogMnB4IHNvbGlkICNiYmJiYmI7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgei1pbmRleDogMTtcbn1cblxuLmRyb3Bkb3duLWNvbnRlbnQgZHQge1xuICBjb2xvcjogYmxhY2s7XG4gIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcbiAgZGlzcGxheTogYmxvY2s7XG59XG5cbi5kcm9wZG93biBkdDpob3ZlciB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNkZGQ7XG59XG5cbi5zaG93IHtcbiAgZGlzcGxheTogYmxvY2s7XG59XG5cbi5zZWFyY2gtZmlsdGVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBwYWRkaW5nOiA4cHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmZmY7XG4gIGJvcmRlci1yYWRpdXM6IDE2cHg7XG59XG5cbi5maWx0ZXItY2hpcCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbjogNHB4O1xuICBwYWRkaW5nOiA4cHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNlMGUwZTA7XG4gIGJvcmRlci1yYWRpdXM6IDE2cHg7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgLyogQ2hhbmdlZCB0byByb3cgdG8gYWxpZ24gY2hpbGRyZW4gaG9yaXpvbnRhbGx5ICovXG4gIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gIC8qIEFkZCB3cmFwIGluIGNhc2UgdGhlIGNvbnRlbnRzIGRvIG5vdCBmaXQgaW4gYSBzaW5nbGUgcm93ICovXG4gIGZsZXgtd3JhcDogd3JhcDtcbn1cblxuLmRlc2NyaXB0aW9uIHtcbiAgZm9udC1zaXplOiAwLjlyZW07XG4gIGNvbG9yOiAjNjY2O1xuICBtYXJnaW4tbGVmdDogOHB4O1xuICAvKiBBZGQgc29tZSBzcGFjaW5nIGJldHdlZW4gdGhlIGRlc2NyaXB0aW9uIGFuZCBwcmVjZWRpbmcgY29udGVudCAqL1xufVxuXG4uc3RhcnMge1xuICBjb2xvcjogI2QyYjMwMDtcbiAgbWFyZ2luLWxlZnQ6IDhweDtcbiAgLyogQWRkIHNvbWUgc3BhY2luZyBiZXR3ZWVuIHRoZSBzdGFycyBhbmQgcHJlY2VkaW5nIGNvbnRlbnQgKi9cbn1cblxuLmNsb3NlLWJ0biB7XG4gIG1hcmdpbi1sZWZ0OiA4cHg7XG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbmlucHV0IHtcbiAgYm9yZGVyOiBub25lO1xuICBvdXRsaW5lOiBub25lO1xuICBwYWRkaW5nOiA4cHg7XG4gIG1hcmdpbjogNHB4O1xuICBmbGV4LWdyb3c6IDE7XG59XG5cbmlucHV0OjpwbGFjZWhvbGRlciB7XG4gIGNvbG9yOiAjOWU5ZTllO1xufVxuXG4ucGhvbmUtY29udGFpbmVyIHtcbiAgd2lkdGg6IDM3NXB4O1xuICBoZWlnaHQ6IDY2N3B4O1xuICBib3JkZXI6IDE2cHggc29saWQgI2NjYztcbiAgYm9yZGVyLXRvcDogNjBweCBzb2xpZCAjY2NjO1xuICBib3JkZXItYm90dG9tOiA2MHB4IHNvbGlkICNjY2M7XG4gIGJvcmRlci1yYWRpdXM6IDM2cHg7XG4gIGJveC1zaGFkb3c6IDAgMCAxMHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbiAgbWFyZ2luOiAyMHB4IGF1dG87XG4gIGJhY2tncm91bmQtY29sb3I6ICNmN2Y3Zjc7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG59XG5cbi5waG9uZS1oZWFkZXIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjNENBRjUwO1xuICBjb2xvcjogd2hpdGU7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgcGFkZGluZzogMTBweCAwO1xuICBmb250LXNpemU6IDE4cHg7XG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuXG4ucGhvbmUtYm9keSB7XG4gIHBhZGRpbmc6IDIwcHg7XG4gIG92ZXJmbG93LXk6IGF1dG87XG4gIGZsZXgtZ3JvdzogMTtcbn1cblxuLmZvcm0tZmllbGQge1xuICBtYXJnaW4tYm90dG9tOiAxNXB4O1xufVxuXG4uZm9ybS1maWVsZCBsYWJlbCB7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBmb250LXdlaWdodDogYm9sZDtcbiAgbWFyZ2luLWJvdHRvbTogNXB4O1xufVxuXG4uZm9ybS1maWVsZCAucmVxdWlyZWQge1xuICBjb2xvcjogcmVkO1xufVxuXG4uZm9ybS1maWVsZCBzbWFsbCB7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBjb2xvcjogZ3JheTtcbiAgbWFyZ2luLWJvdHRvbTogNXB4O1xufVxuXG4uZm9ybS1maWVsZCBpbnB1dFt0eXBlPXRleHRdLFxuLmZvcm0tZmllbGQgaW5wdXRbdHlwZT1udW1iZXJdLFxuLmZvcm0tZmllbGQgc2VsZWN0LFxuLmZvcm0tZmllbGQgaW5wdXRbdHlwZT1kYXRlXSB7XG4gIHdpZHRoOiAxMDAlO1xuICBwYWRkaW5nOiAxMHB4O1xuICBtYXJnaW4tdG9wOiA1cHg7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbn1cblxuLmZvcm0tZmllbGQgLnN3aXRjaCB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICB3aWR0aDogMzRweDtcbiAgaGVpZ2h0OiAyMHB4O1xufVxuXG4uZm9ybS1maWVsZCAuc3dpdGNoIGlucHV0IHtcbiAgb3BhY2l0eTogMDtcbiAgd2lkdGg6IDA7XG4gIGhlaWdodDogMDtcbn1cblxuLmZvcm0tZmllbGQgLnNsaWRlciB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICB0b3A6IDA7XG4gIGxlZnQ6IDA7XG4gIHJpZ2h0OiAwO1xuICBib3R0b206IDA7XG4gIGJhY2tncm91bmQtY29sb3I6ICNjY2M7XG4gIHRyYW5zaXRpb246IDAuNHM7XG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XG59XG5cbi5mb3JtLWZpZWxkIC5zbGlkZXI6YmVmb3JlIHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICBjb250ZW50OiBcIlwiO1xuICBoZWlnaHQ6IDE0cHg7XG4gIHdpZHRoOiAxNHB4O1xuICBsZWZ0OiAzcHg7XG4gIGJvdHRvbTogM3B4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiB3aGl0ZTtcbiAgdHJhbnNpdGlvbjogMC40cztcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xufVxuXG4uZm9ybS1maWVsZCBpbnB1dDpjaGVja2VkICsgLnNsaWRlciB7XG4gIGJhY2tncm91bmQtY29sb3I6ICM0Q0FGNTA7XG59XG5cbi5mb3JtLWZpZWxkIGlucHV0OmNoZWNrZWQgKyAuc2xpZGVyOmJlZm9yZSB7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgxNHB4KTtcbn1cblxuc2VsZWN0W211bHRpcGxlXSB7XG4gIHdpZHRoOiAyMDBweDtcbiAgaGVpZ2h0OiAxMDBweDtcbiAgcGFkZGluZzogNXB4O1xufVxuXG5idXR0b24ge1xuICBtYXJnaW4tdG9wOiAxMHB4O1xuICBwYWRkaW5nOiA1cHggMTBweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzRDQUY1MDtcbiAgY29sb3I6IHdoaXRlO1xuICBib3JkZXI6IG5vbmU7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xufSJdfQ== */");

/***/ }),

/***/ "./src/app/demo/dashboard/consulter-tags/consulter-tags.component.ts":
/*!***************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-tags/consulter-tags.component.ts ***!
  \***************************************************************************/
/*! exports provided: ConsulterTagsComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterTagsComponent", function() { return ConsulterTagsComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _TagsService__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./TagsService */ "./src/app/demo/dashboard/consulter-tags/TagsService.ts");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");
/* harmony import */ var src_Models_Tags__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/Models/Tags */ "./src/Models/Tags.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");
/* harmony import */ var _angular_fire_storage__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/fire/storage */ "./node_modules/@angular/fire/storage/index.js");









var ConsulterTagsComponent = /** @class */ (function () {
    function ConsulterTagsComponent(http, titleService, storage, formBuilder) {
        this.http = http;
        this.titleService = titleService;
        this.storage = storage;
        this.formBuilder = formBuilder;
        this.tags = [];
        this.filtredtags = [];
        this.flags = ["est un CheckList", "est un Tag Évaluable", "est un Tag avec plus d'info", "est un Auto Enabled", "est un required"];
        this.Flagsbin = {
            "est un CheckList": 4,
            "est un Tag Évaluable": 8,
            "est un Tag avec plus d'info": 16,
            "est un Auto Enabled": 512,
            "est un required": 1024
        };
        this.tagsOptionInput = [
            { value: 1, label: 'Text' },
            { value: 2, label: 'Numero' },
            { value: 3, label: 'Date' },
            { value: 4, label: 'Commentaire ' },
            { value: 5, label: 'Image' },
            { value: 10, label: 'Sondage' },
        ];
        this.window = window;
        this.type = '';
        this.alertText = '';
        this.ValueCalim = '';
        this.reclamationColor = [];
        this.clickedIndex = -1;
        this.searching = false;
        this.typeExiste = false;
        this.clickedTags = new src_Models_Tags__WEBPACK_IMPORTED_MODULE_5__["Tags"]();
        this.initClaims = false;
        this.isModerateur = false;
        this.ClickedClaimUrl = "";
        this.ClickedClaimPosUrl = "";
        this.TagsClaim = [];
        this.isloading = false;
        this.adminGotTheRoleofTrait = false;
        this.isSearching = false;
        this.selectedFlags = [];
        this.isSubmitted = false;
        this.searchInput = new _angular_forms__WEBPACK_IMPORTED_MODULE_6__["FormControl"]('');
        this.Flagsbinary = {
            "est un CheckList": 100,
            "est un Tag Évaluable": 1000,
            "est un Tag avec plus d'info": 10000,
            "est un Auto Enabled": 1000000000,
            "est un required": 10000000000
        };
    }
    ConsulterTagsComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.titleService.setTitle('Consulter les Tags');
        this.initilaseTags();
        this.ModifyForm = this.formBuilder.group({
            nomfr: ['',],
            nomar: [''],
            maxchar: [''],
            commentaire: [''],
            commentaireAr: [''],
            selectedOption: [''],
            formFields: this.formBuilder.array([]),
        });
        this.searchInput.valueChanges.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_7__["debounceTime"])(100), // Add debounce time to avoid too many calls
        Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_7__["distinctUntilChanged"])()).subscribe(function (value) {
            _this.filtertags(value);
        });
    };
    Object.defineProperty(ConsulterTagsComponent.prototype, "formFields", {
        get: function () {
            return this.ModifyForm.get('formFields');
        },
        enumerable: true,
        configurable: true
    });
    ConsulterTagsComponent.prototype.addField = function () {
        var fieldGroup = this.formBuilder.group({
            id: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_6__["Validators"].required],
            labelAr: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_6__["Validators"].required],
            labelFr: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_6__["Validators"].required],
            inputType: [0, _angular_forms__WEBPACK_IMPORTED_MODULE_6__["Validators"].required],
            required: [false, _angular_forms__WEBPACK_IMPORTED_MODULE_6__["Validators"].required],
            hintTextAr: [''],
            hintTextFr: [''],
            maxLength: [''],
            optionsAr: [null],
            optionsFr: [null],
        });
        this.formFields.push(fieldGroup);
    };
    ConsulterTagsComponent.prototype.populateFormFields = function () {
        var _this = this;
        var formArray = this.formFields;
        formArray.clear(); // Clear existing form fields if any
        this.clickedTags.formFields.forEach(function (field) {
            formArray.push(_this.formBuilder.group({
                id: [field.labelFr, _angular_forms__WEBPACK_IMPORTED_MODULE_6__["Validators"].required],
                labelAr: [field.labelAr, _angular_forms__WEBPACK_IMPORTED_MODULE_6__["Validators"].required],
                labelFr: [field.labelFr, _angular_forms__WEBPACK_IMPORTED_MODULE_6__["Validators"].required],
                inputType: [field.inputType, _angular_forms__WEBPACK_IMPORTED_MODULE_6__["Validators"].required],
                required: [field.required, _angular_forms__WEBPACK_IMPORTED_MODULE_6__["Validators"].required],
                hintTextAr: [field.hintTextAr],
                hintTextFr: [field.hintTextFr],
                maxLength: [field.maxLength],
                optionsAr: [field.optionsAr],
                optionsFr: [field.optionsFr],
            }));
        });
    };
    ConsulterTagsComponent.prototype.removeField = function (index) {
        this.formFields.removeAt(index);
    };
    ConsulterTagsComponent.prototype.filtertags = function (query) {
        console.log("filteeer");
        if (!query) {
            this.filtredtags = this.tags;
        }
        else {
            console.log("filtred " + this.filtredtags.length);
            var lowerCaseQuery_1 = query.toLowerCase();
            this.filtredtags = this.filtredtags.filter(function (tags) {
                return tags.libell && tags.libell.toString().toLowerCase().includes(lowerCaseQuery_1);
            });
        }
    };
    ConsulterTagsComponent.prototype.uploadImage = function (event) {
        this.file = event.target.files[0];
    };
    ConsulterTagsComponent.prototype.roleCheck = function (flag) {
        return this.selectedFlags.includes(flag);
    };
    ConsulterTagsComponent.prototype.updateSelectedFlags = function (flag) {
        var index = this.selectedFlags.indexOf(flag);
        if (index === -1) {
            // Flag not in the list, add it
            this.selectedFlags.push(flag);
        }
        else {
            // Flag already in the list, remove it
            this.selectedFlags.splice(index, 1);
        }
    };
    ConsulterTagsComponent.prototype.parseJson = function (json) {
        try {
            return JSON.parse(json);
        }
        catch (error) {
            console.error('Invalid JSON:', error);
            return null;
        }
    };
    ConsulterTagsComponent.prototype.ModiferTags = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var fields, flags, path, filePath, fileNameWithoutExtension_1, storageRef_1, uploadTask, tags, result, e_1;
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.formFields.length > 0) {
                            console.log("vaaaalid");
                            fields = this.parseJson(JSON.stringify(this.ModifyForm.value.formFields)).map(function (item) { return ({
                                id: item.id,
                                labelAr: item.labelAr,
                                labelFr: item.labelFr,
                                inputType: Number(item.inputType),
                                required: item.required,
                                hintTextAr: item.hintTextAr,
                                hintTextFr: item.hintTextFr,
                                maxLength: item.maxLength,
                                optionsAr: item.optionsAr ? item.optionsAr.split(',') : null,
                                optionsFr: item.optionsFr ? item.optionsFr.split(',') : null // Convert to array
                            }); });
                            console.log("fileeeed 1" + JSON.stringify(fields));
                        }
                        this.isSubmitted = true;
                        flags = this.selectedFlags.reduce(function (sum, flag) { return sum + _this.Flagsbin[flag]; }, 0);
                        if (!this.file) return [3 /*break*/, 1];
                        path = 'tags-path';
                        filePath = path + "/" + this.file.name;
                        fileNameWithoutExtension_1 = this.file.name.split('.').slice(0, -1).join('.');
                        storageRef_1 = this.storage.ref(filePath);
                        uploadTask = this.storage.upload(filePath, this.file);
                        uploadTask.snapshotChanges().pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_7__["finalize"])(function () {
                            storageRef_1.getDownloadURL().subscribe(function (downloadURL) { return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](_this, void 0, void 0, function () {
                                var tags, result, binaryFlags, key, binaryValue, flagSet, e_2;
                                return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            console.log('Image uploaded. Download URL:', downloadURL);
                                            tags = {
                                                id: this.clickedTags.id,
                                                icon: fileNameWithoutExtension_1,
                                                libell: this.ModifyForm.value.nomfr,
                                                libellAr: this.ModifyForm.value.nomar,
                                                urlt: downloadURL,
                                                flags: flags,
                                                inPutType: Number(this.ModifyForm.value.selectedOption),
                                                comment: this.ModifyForm.value.commentaire,
                                                commentAr: this.ModifyForm.value.commentaireAr,
                                                maxchar: Number(this.ModifyForm.value.maxchar),
                                                formFields: this.formFields.length > 0 ? fields : null
                                            };
                                            _a.label = 1;
                                        case 1:
                                            _a.trys.push([1, 3, , 4]);
                                            return [4 /*yield*/, _TagsService__WEBPACK_IMPORTED_MODULE_3__["TagsService"].ModifyTags(this.http, tags)];
                                        case 2:
                                            result = (_a.sent());
                                            //@ts-ignore
                                            if (result.status) {
                                                this.showAlert("success", "Tags modifiée!");
                                                document.getElementById("closeAddTgs").click();
                                                binaryFlags = flags.toString(2);
                                                console.log(" flaaaaags " + binaryFlags);
                                                for (key in this.Flagsbinary) {
                                                    if (this.Flagsbinary.hasOwnProperty(key)) {
                                                        binaryValue = this.Flagsbinary[key];
                                                        console.log("bin val " + binaryValue + "  ");
                                                        console.log("binaryFlags val " + binaryFlags + "  ");
                                                        flagSet = this.bitwiseAndBinary(binaryFlags.toString(), binaryValue.toString()) == binaryValue.toString();
                                                        if (flagSet) {
                                                            console.log("trrrrue " + key);
                                                            this.selectedFlags.push(key);
                                                        }
                                                    }
                                                }
                                                this.resetPage();
                                            }
                                            else {
                                                //@ts-ignore
                                                this.showAlert("danger", "Tags n'est pas ajouté");
                                                document.getElementById("closeAddTgs").click();
                                            }
                                            this.isSubmitted = false;
                                            return [3 /*break*/, 4];
                                        case 3:
                                            e_2 = _a.sent();
                                            console.log("erooor " + e_2);
                                            this.showAlert("danger", "Une ereur est survenue");
                                            document.getElementById("closeAddTgs").click();
                                            return [3 /*break*/, 4];
                                        case 4:
                                            this.isSubmitted = false;
                                            return [2 /*return*/];
                                    }
                                });
                            }); });
                        })).subscribe();
                        return [3 /*break*/, 6];
                    case 1:
                        tags = {
                            id: this.clickedTags.id,
                            icon: this.clickedTags.icon,
                            libell: this.ModifyForm.value.nomfr,
                            libellAr: this.ModifyForm.value.nomar,
                            urlt: this.clickedTags.urlt,
                            flags: flags,
                            inPutType: this.ModifyForm.value.selectedOption == '' ? this.clickedTags.inPutType : Number(this.ModifyForm.value.selectedOption),
                            comment: this.ModifyForm.value.commentaire,
                            commentAr: this.ModifyForm.value.commentaireAr,
                            maxchar: Number(this.ModifyForm.value.maxchar),
                            formFields: this.formFields.length > 0 ? fields : null
                        };
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, _TagsService__WEBPACK_IMPORTED_MODULE_3__["TagsService"].ModifyTags(this.http, tags)];
                    case 3:
                        result = (_a.sent());
                        //@ts-ignore
                        if (result.status) {
                            this.showAlert("success", "Tags ajouté!");
                            document.getElementById("closeAddTgs").click();
                            this.resetPage();
                        }
                        else {
                            //@ts-ignore
                            this.showAlert("danger", "Tags n'est pas ajouté");
                            document.getElementById("closeAddTgs").click();
                        }
                        this.isSubmitted = false;
                        return [3 /*break*/, 5];
                    case 4:
                        e_1 = _a.sent();
                        console.log("erooor " + e_1);
                        this.showAlert("danger", "Une ereur est survenue");
                        document.getElementById("closeAddTgs").click();
                        return [3 /*break*/, 5];
                    case 5:
                        this.isSubmitted = false;
                        _a.label = 6;
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterTagsComponent.prototype.showAlert = function (type, text) {
        this.type = type;
        this.alertText = text;
        if (document.getElementById("alert"))
            document.getElementById("alert").hidden = false;
    };
    ConsulterTagsComponent.prototype.resetPage = function () {
        this.ModifyForm.reset();
        this.isSubmitted = false;
    };
    ConsulterTagsComponent.prototype.CheckTgsFlgs = function (flag) {
        return this.selectedFlags.includes(flag);
    };
    ConsulterTagsComponent.prototype.myFunction = function () {
        document.getElementById('myDropdown').classList.toggle('show');
        var x = document.getElementById('contenuUtlisateur');
        if (x.style.display === 'none') {
            x.style.display = 'block';
        }
        else {
            x.style.display = 'none';
        }
    };
    ConsulterTagsComponent.prototype.getType = function (type) {
        var st = "INPUT_TEXT ";
        switch (type) {
            case 1: {
                st = "INPUT_TEXT";
                break;
            }
            case 2: {
                st = "INPUT_NUMBER";
                break;
            }
            case 3: {
                st = "INPUT_DATE";
                break;
            }
            case 4: {
                st = "COMMENTAIRE_TYPE";
                break;
            }
            case 5: {
                st = "INPUT_IMAGE";
                break;
            }
            case 10: {
                st = "SONDAGE_TYPE";
                break;
            }
            default: {
                st = "INPUT_TEXT";
                break;
            }
        }
        return st;
    };
    ConsulterTagsComponent.prototype.bitwiseAndBinary = function (binary1, binary2) {
        var maxLength = Math.max(binary1.length, binary2.length);
        binary1 = binary1.padStart(maxLength, '0');
        binary2 = binary2.padStart(maxLength, '0');
        console.log("bin 1 " + binary1);
        console.log("bin 2 " + binary2);
        var result = '';
        for (var i = 0; i < maxLength; i++) {
            var bit1 = parseInt(binary1[i]);
            var bit2 = parseInt(binary2[i]);
            var resultBit = bit1 & bit2;
            result += resultBit.toString();
        }
        var withoutLeadingZeros = result.replace(/^0+/, '');
        console.log("res " + withoutLeadingZeros + "  ");
        return withoutLeadingZeros;
    };
    ConsulterTagsComponent.prototype.clickRec = function (tags) {
        this.selectedFlags = [];
        this.reclamationColor.fill('light');
        this.clickedTags = tags;
        console.log(" tags cicked " + JSON.stringify(this.clickedTags));
        var binaryFlags = this.clickedTags.flags.toString(2);
        console.log(" flaaaaags " + binaryFlags);
        for (var key in this.Flagsbinary) {
            if (this.Flagsbinary.hasOwnProperty(key)) {
                var binaryValue = this.Flagsbinary[key];
                console.log("bin val " + binaryValue + "  ");
                console.log("binaryFlags val " + binaryFlags + "  ");
                var flagSet = this.bitwiseAndBinary(binaryFlags.toString(), binaryValue.toString()) == binaryValue.toString();
                if (flagSet) {
                    console.log("trrrrue " + key);
                    this.selectedFlags.push(key);
                }
            }
        }
        _TagsService__WEBPACK_IMPORTED_MODULE_3__["TagsService"].SetTags(this.clickedTags);
    };
    ConsulterTagsComponent.prototype.timestampToDate = function (timestamp) {
        var date = new Date(timestamp);
        return this.valueOf(date.getDate()) + '/' + this.valueOf(date.getMonth().valueOf() + 1) + '/' + date.getFullYear() + ' - ' + this.valueOf(date.getHours()) + ':' + this.valueOf(date.getMinutes()) + ':' + this.valueOf(date.getSeconds());
    };
    ConsulterTagsComponent.prototype.valueOf = function (i) {
        if (i < 10) {
            return '0' + i;
        }
        return i.toString();
    };
    ConsulterTagsComponent.prototype.hoverOn = function (claimIndex) {
        this.reclamationColor[claimIndex] = 'dark';
    };
    ConsulterTagsComponent.prototype.hoverOff = function (claimIndex) {
        if (claimIndex === this.clickedIndex) {
            this.reclamationColor[claimIndex] = 'primary';
        }
        else {
            this.reclamationColor[claimIndex] = 'light';
        }
    };
    ConsulterTagsComponent.prototype.filterFunction = function () {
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
    ConsulterTagsComponent.prototype.ShowModifyTags = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.ModifyForm.get('nomfr').setValue(this.clickedTags.libell);
                this.ModifyForm.get('nomar').setValue(this.clickedTags.libellAr);
                this.ModifyForm.get('maxchar').setValue(this.clickedTags.maxchar);
                this.ModifyForm.get('commentaire').setValue(this.clickedTags.comment);
                this.ModifyForm.get('commentaireAr').setValue(this.clickedTags.commentAr);
                this.ModifyForm.get('selectedOption').setValue(this.clickedTags.inPutType);
                this.populateFormFields();
                return [2 /*return*/];
            });
        });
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
    ConsulterTagsComponent.prototype.initilaseTags = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.initClaims = true;
                        return [4 /*yield*/, _TagsService__WEBPACK_IMPORTED_MODULE_3__["TagsService"].getAllTags(this.http)];
                    case 1:
                        result = (_a.sent());
                        console.log("res " + result);
                        this.tags = (result.tags ? Object.values(result.tags) : []);
                        this.filtredtags = this.tags;
                        //console.log(this.ClaimBytype);
                        this.typeExiste = true; // affiche les details
                        this.initClaims = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterTagsComponent.ctorParameters = function () { return [
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"] },
        { type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_4__["Title"] },
        { type: _angular_fire_storage__WEBPACK_IMPORTED_MODULE_8__["AngularFireStorage"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_6__["FormBuilder"] }
    ]; };
    ConsulterTagsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-consulter-tags',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./consulter-tags.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-tags/consulter-tags.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./consulter-tags.component.scss */ "./src/app/demo/dashboard/consulter-tags/consulter-tags.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"],
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_4__["Title"],
            _angular_fire_storage__WEBPACK_IMPORTED_MODULE_8__["AngularFireStorage"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__["FormBuilder"]])
    ], ConsulterTagsComponent);
    return ConsulterTagsComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-tags/consulter-tags.module.ts":
/*!************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-tags/consulter-tags.module.ts ***!
  \************************************************************************/
/*! exports provided: ConsulterTagsModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterTagsModule", function() { return ConsulterTagsModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _consulter_tags_routing_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./consulter-tags-routing.module */ "./src/app/demo/dashboard/consulter-tags/consulter-tags-routing.module.ts");
/* harmony import */ var _consulter_claims_claim_details_claim_details_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../consulter-claims/claim-details/claim-details.module */ "./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.module.ts");
/* harmony import */ var _consulter_tags_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./consulter-tags.component */ "./src/app/demo/dashboard/consulter-tags/consulter-tags.component.ts");










var ConsulterTagsModule = /** @class */ (function () {
    function ConsulterTagsModule() {
    }
    ConsulterTagsModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _consulter_tags_routing_module__WEBPACK_IMPORTED_MODULE_7__["ConsulterClaimsRoutingModule"],
                _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__["SharedModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ReactiveFormsModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbProgressbarModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbTabsetModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbCollapseModule"],
                _consulter_claims_claim_details_claim_details_module__WEBPACK_IMPORTED_MODULE_8__["ClaimDetailsModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_6__["HttpClientModule"],
            ],
            declarations: [
                _consulter_tags_component__WEBPACK_IMPORTED_MODULE_9__["ConsulterTagsComponent"],
            ],
            providers: [],
        })
    ], ConsulterTagsModule);
    return ConsulterTagsModule;
}());



/***/ })

}]);
//# sourceMappingURL=consulter-tags-consulter-tags-module.js.map