import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appLowerCase]'
})
export class LowerCaseDirective {

  constructor(
    private _eleRef:ElementRef,
    private _rendrer:Renderer2
  ) { }


  @HostListener('keyup',['$event'])
  onLowercase(eve:Event){
    let inputcontrol=(eve.target as HTMLInputElement)
    let val=inputcontrol.value.toLowerCase();
    inputcontrol.value=val
  }
}
