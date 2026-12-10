import { Component, inject } from '@angular/core';
import { MatBadge } from '@angular/material/badge';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, MatIcon, MatBadge],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {

  private translateService = inject(TranslateService);

  changeLanguaje(languaje: string) {
    this.translateService.use(languaje);
  }

  languajes: string[] = ['es', 'en'];

}
