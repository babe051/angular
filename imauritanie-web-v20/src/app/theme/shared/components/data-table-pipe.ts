import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dataTable'
})
export class DataTablePipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
