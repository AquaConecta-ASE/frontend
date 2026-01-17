import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService as Auth0Service } from '@auth0/auth0-angular';
import { DemoModeService } from '../../../../shared/services/demo-mode.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    standalone: true,
    imports: [CommonModule]
})
export class LoginComponent {
    // Auth0 service
    auth0 = inject(Auth0Service);
    demoService = inject(DemoModeService);
    
    // Check if user is already authenticated with Auth0
    isAuth0Authenticated$ = this.auth0.isAuthenticated$;
    auth0User$ = this.auth0.user$;
    
    // Demo mode loading state
    isDemoLoading = false;
    
    constructor(
        private router: Router
    ) { }

    onSignup(): void {
        this.router.navigate(['/signup']);
    }

    // Login with Auth0
    loginWithAuth0(): void {
        this.auth0.loginWithRedirect({
            appState: {
                target: '/home'
            },
            authorizationParams: {
                prompt: 'login' // Fuerza a mostrar la pantalla de login siempre
            }
        });
    }

    // Logout from Auth0
    logoutAuth0(): void {
        this.auth0.logout({
            logoutParams: {
                returnTo: window.location.origin + '/login'
            }
        });
    }

    // Acceso en modo demo (sin autenticación)
    enterDemoMode(): void {
        this.isDemoLoading = true;
        this.demoService.activateDemoMode().subscribe({
            next: (success) => {
                this.isDemoLoading = false;
                if (success) {
                    console.log('✅ Modo demo activado, redirigiendo a home...');
                    this.router.navigate(['/home']);
                } else {
                    console.error('❌ Error al activar modo demo');
                    alert('Error al cargar el modo demo. Por favor, intenta de nuevo.');
                }
            },
            error: (error) => {
                this.isDemoLoading = false;
                console.error('❌ Error al activar modo demo:', error);
                alert('Error al cargar el modo demo. Por favor, intenta de nuevo.');
            }
        });
    }
}
