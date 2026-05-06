import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CssHIGHLighterDirective } from './shared/component/css-highlighter.directive';
import { LowerCaseDirective } from './shared/component/lower-case.directive';
import { CreditCardDirective } from './shared/component/credit-card.directive';

@NgModule({
  declarations: [
    AppComponent,
    CssHIGHLighterDirective,
    LowerCaseDirective,
    CreditCardDirective
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
