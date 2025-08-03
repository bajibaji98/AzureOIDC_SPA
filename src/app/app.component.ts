import { Component, OnInit } from '@angular/core';
import { OidcSecurityService } from 'angular-auth-oidc-client';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class AppComponent implements OnInit {
  isAuthenticated = false;
  userData: any;

  constructor(
    public oidcSecurityService: OidcSecurityService,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.oidcSecurityService.checkAuth().subscribe({
      next: ({ isAuthenticated, accessToken }) => {
        this.isAuthenticated = isAuthenticated;

        if (isAuthenticated && accessToken) {
          this.fetchUserProfile(accessToken);
        }
      },
      error: (err) => {
        console.error('Authentication error:', err);
      }
    });
  }

  login() {
    this.oidcSecurityService.authorize();
  }

  logout() {
    this.oidcSecurityService.logoff().subscribe(() => {
      this.isAuthenticated = false;
      this.userData = null;
    });
  }

  fetchUserProfile(token: string) {
    const headers = { Authorization: `Bearer ${token}` };

    this.http.get('https://graph.microsoft.com/v1.0/me', { headers }).subscribe({
      next: (profile: any) => {
        console.log('Graph API profile:', profile);

        this.userData = {
          name: profile.displayName,
          email: profile.mail || profile.userPrincipalName,
          jobTitle: profile.jobTitle,
          officeLocation: profile.officeLocation,
        };
      },
      error: (err) => {
        console.error('Error fetching profile:', err);
      }
    });
  }
}
