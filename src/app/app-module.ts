import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ProductoCardComponent } from './producto-card/producto-card.component';

@NgModule({
  declarations: [],
  imports: [
    BrowserModule,
    AppComponent,
    ProductoCardComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
