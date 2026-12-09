import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';
import { HeaderComponent } from './header/header.component';
import { ShellComponent } from './shell.component';
import { ToastsComponent } from './toasts/toasts.component';
import { VersionComponent } from './version/version.component';

@NgModule({
  imports: [CommonModule, TranslatePipe, TranslateDirective, NgbModule, FormsModule, RouterModule],
  declarations: [HeaderComponent, ShellComponent, VersionComponent, ToastsComponent],
  exports: [ToastsComponent]
})
export class ShellModule {}
