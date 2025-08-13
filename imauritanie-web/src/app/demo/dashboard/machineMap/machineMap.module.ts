import { NgModule } from '@angular/core';
import {SharedModule} from '../../../theme/shared/shared.module';

import { MachineMapComponent } from './machineMap.component';

@NgModule({
  imports: [
    SharedModule,


  ],
  declarations: [
    MachineMapComponent
  ],
  providers:[
    
  ],
  exports:[
    MachineMapComponent
  ]
})
export class MachineMapModule { }
 