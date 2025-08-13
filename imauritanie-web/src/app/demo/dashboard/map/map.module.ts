import { NgModule } from '@angular/core';
import {SharedModule} from '../../../theme/shared/shared.module';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';


import { MapComponent } from './map.component';

@NgModule({
  imports: [
    SharedModule,
    NgbDropdownModule,


  ],
  declarations: [
    MapComponent
  ],
  providers:[
    
  ],
  exports:[
    MapComponent
  ]
}) 
export class MapModule { }
