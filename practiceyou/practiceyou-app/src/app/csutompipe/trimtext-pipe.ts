import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'trimtext',
})
export class TrimtextPipe implements PipeTransform {
  transform(value: string, ...args: unknown[]): unknown {
    return value.substring(0,10) ;
  }
}
