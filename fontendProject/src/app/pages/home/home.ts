import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [FormsModule,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
   list: Conference[];
   searchTitle: string ;
   constructor(private confService: ConferenceService) {
   }
   ngOnInit() {
     //2- cnx with the backendSide
     this.list=this.confService.list;
   }
   participate(conf:Conference):void{
     conf.nbrReservation++;
  }

}
