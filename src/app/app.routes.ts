import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './users/pages/register/register.component';
import { RecipiesComponent } from './users/pages/recipies/recipies.component';
import { ViewRecipiesComponent } from './users/pages/view-recipies/view-recipies.component';
import { AboutComponent } from './users/pages/about/about.component';
import { ProfileComponent } from './users/pages/profile/profile.component';
import { SavedRecipiesComponent } from './users/pages/saved-recipies/saved-recipies.component';
import { ContactComponent } from './users/pages/contact/contact.component';
import { PnfComponent } from './pages/pnf/pnf.component';

export const routes: Routes = [
    {path : "", component:HomeComponent},
    {path : "login", component:LoginComponent},

    // users
    {path : "register", component:RegisterComponent},
    {path : "all-recipies", component:RecipiesComponent},
    {path : "view/:id", component:ViewRecipiesComponent},
    {path : "about", component:AboutComponent},
    {path : "profile", component:ProfileComponent},
    {path : "saved-recipies", component:SavedRecipiesComponent},
    {path : "contact", component:ContactComponent},

    // admin

    //
    {path : "**", component:PnfComponent},

];
