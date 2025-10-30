import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'maskssn',
    standalone: false
})
export class MaskssnPipe implements PipeTransform {

  transform(value: any) {
    let maskSSN;

    maskSSN = value;
    for(let i=0;i<maskSSN.length-4;i++) maskSSN = this.replaceAt(maskSSN, i, '*');

    return maskSSN;
  }

  replaceAt(str, pos, value){
    // console.log("replaceAt :: ", str, pos, value);
    var arr = str.split('');
    arr[pos]=value;
    return arr.join('');
  }

}
