import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCssHIGHLighter]'
})
export class CssHIGHLighterDirective {

  constructor(
    private _eleRef:ElementRef,
    private _rendrer:Renderer2
  ) { }

  @HostListener('mouseover',['$event'])
  onmouseover(eve:Event){
    this._rendrer.setStyle(this._eleRef.nativeElement,'background-color','blueviolet')
  }
   @HostListener('mouseout',['$event'])
  onmouseout(eve:Event){
    this._rendrer.setStyle(this._eleRef.nativeElement,'background-color','transparent')
  }
  

}
