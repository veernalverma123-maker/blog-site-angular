import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterComponent } from './components/auth/register/register.component';
import { LoginComponent } from './components/auth/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AddBlogComponent } from './components/blog/add-blog/add-blog.component';
import { MyBlogsComponent } from './components/blog/my-blogs/my-blogs.component';
import { SearchBlogsComponent } from './components/blog/search-blogs/search-blogs.component';
import { BlogDetailComponent } from './components/blog/blog-detail/blog-detail.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'add-blog', component: AddBlogComponent, canActivate: [AuthGuard] },
  { path: 'my-blogs', component: MyBlogsComponent, canActivate: [AuthGuard] },
  { path: 'blog-detail', component: BlogDetailComponent, canActivate: [AuthGuard] },
  { path: 'search-blogs', component: SearchBlogsComponent },
  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
