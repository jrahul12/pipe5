import { Pipe, PipeTransform } from '@angular/core';
import { Iplayer } from '../model/data';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value: Iplayer[], searchedVal: string, field: string): Iplayer[] {
    if (!value) {
      return []
    }
    if (!searchedVal) {
      return value
    }
    searchedVal = searchedVal.toLowerCase()

    return value.filter(p => {

      if (field === 'name') {
        return p.name.toLowerCase().includes(searchedVal);

      } else if (field === 'country') {
        return p.country.toLowerCase().includes(searchedVal);

      } else if (field === 'role') {
        return p.role.toLowerCase().includes(searchedVal);

      } else if (field === 'matches') {
        return p.matches.toString().includes(searchedVal);

      } else if (field === 'runs') {
        return p.runs.toString().includes(searchedVal);

      } else if (field === 'hundreds') {
        return p.hundreds.toString().includes(searchedVal);

      } else {
        return (
          p.name.toLowerCase().includes(searchedVal) ||
          p.country.toLowerCase().includes(searchedVal) ||
          p.role.toLowerCase().includes(searchedVal) ||
          p.matches.toString().includes(searchedVal) ||
          p.runs.toString().includes(searchedVal) ||
          p.hundreds.toString().includes(searchedVal)
        );
      }

    });
  }

}
