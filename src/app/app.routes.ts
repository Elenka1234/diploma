import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { CollegeComponent } from './college/college.component';
import { ApplicantComponent } from './applicant/applicant.component';
import { StudentsComponent } from './students/students.component';
import { TeachersComponent } from './teachers/teachers.component';
import { NewsComponent } from './news/news.component';
import { ContactsComponent } from './contacts/contacts.component';

export const routes: Routes = [
    { path: "", component: HomeComponent, pathMatch: "full" },
    { path: "college", component: CollegeComponent, pathMatch: "full" },
    { path: "applicant", component: ApplicantComponent, pathMatch: "full" },
    { path: "students", component: StudentsComponent, pathMatch: "full" },
    { path: "teachers", component: TeachersComponent, pathMatch: "full" },
    { path: "news", component: NewsComponent, pathMatch: "full" },
    { path: "contacts", component: ContactsComponent, pathMatch: "full" },
];
