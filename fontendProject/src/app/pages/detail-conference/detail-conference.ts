import { Component } from '@angular/core';
import { ConferenceService } from '../../services/conference-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detail-conference',
  standalone: true,
  imports: [],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference {
  conference:Conference | undefined;
  //URL : id
  constructor(private conferenceService: ConferenceService,
              private currentRoute: ActivatedRoute,) {
  }
  ngOnInit() {
    let id= this.currentRoute.snapshot.params['id'];
    //search conference by ID
    console.log(id);
    this.conference= this.conferenceService.list.find(conference => conference.id ===
      id);
    console.log(this.conference);
  }

}
