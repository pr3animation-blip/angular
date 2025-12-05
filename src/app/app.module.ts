import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DateRangeFilterComponent } from './date-range-filter/date-range-filter.component';

import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { NavbarComponent } from './navbar/navbar.component';
import { FolderStructureComponent } from './folder-structure/folder-structure.component';
import { DateFilterComponent } from './date-filter/date-filter.component';
import { FileBrowserComponent } from './file-browser/file-browser.component';
import { DashboardFiltersPageComponent } from './dashboard-filters-page/dashboard-filters-page.component';
import { FiltersModule } from './filters/filters.module';

@NgModule({
  declarations: [
    AppComponent,
    DateRangeFilterComponent,
    NavbarComponent,
    FolderStructureComponent,
    DateFilterComponent,
    FileBrowserComponent,
    DashboardFiltersPageComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    ButtonModule,
    CardModule,
    FiltersModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
