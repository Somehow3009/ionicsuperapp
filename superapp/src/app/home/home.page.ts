import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
} from '@ionic/angular/standalone';
import { NgFor } from '@angular/common'; // Import NgFor
import { identifierName } from '@angular/compiler';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    NgFor, // Thêm NgFor vào đây
  ],
})
export class HomePage {
  miniApps = [
    {
      id: 'miniapp-1',
      name: 'MiniApp 1',
      url: 'http://localhost:17002', // URL của MiniApp/home
    },
    {
      id: 'miniapp-2',
      name: 'MiniApp 2',
      url: 'http://localhost:17087',
    },
  ];

  constructor() {}

  openMiniApp(url: string) {
    window.open(url, '_blank'); // Mở MiniApp trong tab mới
  }
}
