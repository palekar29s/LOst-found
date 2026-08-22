import { Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { WanderingComponent } from './wandering/wandering.component';
import { ContactusComponent } from './contactus/contactus.component';
import { LoginComponent } from './login/login.component';
import { ProfileComponent } from './profile/profile.component';
import { authGuard } from './auth.guard';
import { SComponent } from './s/s.component';
import { RegisterComponent } from './register/register.component';
import { CComponent } from './c/c.component';
import { CalendarComponent } from './calendar/calendar.component';
import { AxioscalendarComponent } from './axioscalendar/axioscalendar.component';


export const routes: Routes = [

    { path:'about', component : AboutComponent },
    
    { path: 'contactus',component:ContactusComponent},

    { path: 'wandering',component: WanderingComponent},
       { path: '', component: WanderingComponent },
{ path: 's/:id', component: SComponent },
        { path: 'register',component: RegisterComponent },

    { path: 'login', component: LoginComponent },
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
  { path: '', redirectTo: '/login', pathMatch: 'full' },

         { path: 's',component: SComponent},
  { path: 'c',component: CComponent},
  { path: 'calendar', component: CalendarComponent},

  {path:'axiosca',component: AxioscalendarComponent},


];
