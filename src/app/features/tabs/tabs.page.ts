import { Component } from '@angular/core';
import {
  IonLabel,
  IonTabBar,
  IonTabButton,
  IonTabs,
} from '@ionic/angular/standalone';
import {
  LucideArchive,
  LucideHouse,
  LucideList,
  LucidePackage,
  LucideSettings,
} from '@lucide/angular';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  imports: [
    IonLabel,
    IonTabBar,
    IonTabButton,
    IonTabs,
    LucideArchive,
    LucideHouse,
    LucideList,
    LucidePackage,
    LucideSettings,
  ],
})
export class TabsPage {}
