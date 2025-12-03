import { Component, OnInit } from '@angular/core';
import { ItemService, Item } from './services/item.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  items: Item[] = [];
  loading = true;
  error = '';

  constructor(private itemService: ItemService) {}

  ngOnInit() {
    this.itemService.getItems().subscribe({
      next: (data) => {
        this.items = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Could not load items';
        this.loading = false;
      },
    });
  }
}
