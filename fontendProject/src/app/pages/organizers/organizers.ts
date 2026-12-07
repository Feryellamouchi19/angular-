import { Component } from '@angular/core';
import { Organizers as Organizer } from '../../models/organizers';
import { OrganizersServices } from '../../services/organizers-services';

@Component({
  selector: 'app-organizers',
  imports: [],
  templateUrl: './organizers.html',
  styleUrl: './organizers.css',
})
export class Organizers {
  listOrganizers: Organizer[];
  constructor(private organizersServices: OrganizersServices) {


  }
  ngOnInit() {
    this.organizersServices.getAll().subscribe(
      (data: Organizer[]) => {
        this.listOrganizers = data;
      }
      );
    console.log(this.listOrganizers);

  }
}
