import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCreditCard]'
})
export class CreditCardDirective implements OnInit{

  constructor(
    private _eleRef:ElementRef,
    private _rendrer:Renderer2
  ) { }
  
ngOnInit(): void {
  let strong=this._rendrer.createElement('strong')
this._rendrer.addClass(strong,'text-danger');
this._rendrer.addClass(strong,'d-none');
const msg=this._rendrer.createText('plz enter the valid value');
this._rendrer.appendChild(strong,msg);
this._rendrer.appendChild(this._eleRef.nativeElement.parentElement,strong)
}

@HostListener('keyup',['$event'])
onCreditCard(eve:Event){
  let inputcontrol=eve.target as HTMLInputElement
  let val=inputcontrol.value.replace(/\s+/g,"")
  
  if(val.length>16){
    val=val.slice(0,16)
  }
  if(/[^\d]/.test(val)){
    inputcontrol.nextElementSibling?.classList.remove("d-none")
  }else{
    inputcontrol.nextElementSibling?.classList.add("d-none")
  }
   val=this.chunckArrayFun(val)
  inputcontrol.value=val
}

chunckArrayFun(str:string){
  let chunkArr:Array<string>=[];
  for(let i=0;i<str.length;i=i+4){
    chunkArr.push(str.slice(i,i+4))
  }
  return chunkArr.join(" ")
}
}
