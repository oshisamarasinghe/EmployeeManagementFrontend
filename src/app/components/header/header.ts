import {Component} from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatIconButton} from '@angular/material/button';

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatIconModule, MatIconModule, MatTooltipModule, MatIconButton],
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {

}
