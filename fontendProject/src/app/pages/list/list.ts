import { Component } from '@angular/core';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  list:Conference[];
  constructor(private confService: ConferenceService) {
  }
  ngOnInit() {
    this.list = this.confService.list;
    console.log(this.list);
  }
}
