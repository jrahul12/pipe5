import { Component } from '@angular/core';
import { Iplayer, playerData } from './model/data';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  num = 1234567890
  playerArr: Iplayer[] = playerData
  SearchPlayers: string = ''
  SerchedValue: string = ''
  title = 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Unde eveniet debitis, ad excepturi voluptatem, in repudiandae modi similique aperiam eligendi rerum rem atque consectetur, fuga perspiciatis dolorem voluptas optio maxime?';
}
