import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit() {
    this.initializeForm();
  }

  initializeForm() {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  get f() { return this.loginForm.controls; }

  onSubmit() {
    this.submitted = true;

    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.authService.login(this.loginForm.value).subscribe({
      next: (response: any) => {
        if (response.data?.token) {
          this.authService.storeUserData(response.data, response.data.token);
          this.toastr.success(response.message || 'Logged in');
          this.router.navigate(['/dashboard']);
        } else {
          this.loading = false;
          this.toastr.error('Invalid login response');
        }
      },
      error: (error: any) => {
        this.loading = false;
        let errorMessage = error.error?.message || 'Login failed';
        errorMessage = errorMessage.replace(/for (?:the )?user:\s*[0-9a-f-]+/gi, '').trim();
        errorMessage = errorMessage.replace(/userId[^\s]*/gi, '').trim();
        this.toastr.error(errorMessage);
      }
    });
  }
}
