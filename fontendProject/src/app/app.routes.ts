import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { List } from './pages/list/list';
import { NotFound } from './pages/not-found/not-found';
import { Organizers } from './pages/organizers/organizers';
import { DetailConference } from './pages/detail-conference/detail-conference';
//1- first step prepare the routes Table
export const routes: Routes = [
  {path:"home", component: Home},
  {path:"list", component: List},
  {path:"", redirectTo:"home", pathMatch:"full"},
  {path:"conference/:id", component: DetailConference},
  {path:"organizers", component: Organizers},
  {path:"**", component:NotFound}
];
