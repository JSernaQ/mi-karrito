import { Component, OnDestroy } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { SyncService } from './core/services/sync.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent implements OnDestroy {
  constructor(private readonly syncService: SyncService) {
    this.syncService.startAutoSync();
  }

  ngOnDestroy(): void {
    this.syncService.stopAutoSync();
  }
}
