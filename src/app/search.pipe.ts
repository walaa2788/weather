import { Pipe, PipeTransform } from '@angular/core';
import { City,  } from './shared/city';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(namecity:City[],term:string): City[] {
    return namecity.filter((item)=>item.city.toLocaleLowerCase().includes(term.toLocaleLowerCase()));
  }

}
