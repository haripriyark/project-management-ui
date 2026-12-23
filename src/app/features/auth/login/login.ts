import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit {
  constructor(private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {

  }
  loginForm!: FormGroup;

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    })
  }
  onSubmit() {
    console.log('on submit', this.loginForm.value);
    if (this.loginForm.invalid) {
      return
    }
    this.authService.login(this.loginForm.value).subscribe({
      next: res => {
        this.authService.storeSession(res.data);
        this.router.navigate(['/dashboard']);
      },
      error: err => {
        console.error('err', err.error?.message);
      }
    })
  }
}
