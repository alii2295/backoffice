import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { LucideAngularModule, User, Lock, Bell, Mail, Globe, Shield, HelpCircle, Save, Trash2, Download, Upload } from 'lucide-angular';
import { FormsModule } from '@angular/forms';
import { JwtHelperService } from '@auth0/angular-jwt';
import { AuthenticationService } from '../../shared/services/auth/authentication.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent implements OnInit {
  // Icons
  User = User;
  Lock = Lock;
  Bell = Bell;
  Mail = Mail;
  Globe = Globe;
  Shield = Shield;
  HelpCircle = HelpCircle;
  Save = Save;
  Trash2 = Trash2;
  Download = Download;
  Upload = Upload;

  // Active tab
  activeTab = 'profile';

  // Settings data
  userSettings = {
    name: '',
    email: '',
    role: '',
    notifications: true,
    newsletter: false,
    language: 'English',
    timezone: 'UTC-5 (Eastern Time)',
    twoFactorAuth: false
  };

  constructor(
    private authService: AuthenticationService,
    private jwtHelper: JwtHelperService
  ) { }

  ngOnInit() {
    this.loadUserData();
  }

  loadUserData() {
    const token = this.authService.getToken();
    if (token) {
      try {
        const decodedToken = this.jwtHelper.decodeToken(token);
        this.userSettings.name = decodedToken.name || decodedToken.sub || 'User';
        this.userSettings.email = decodedToken.sub || 'user@example.com';
        this.userSettings.role = decodedToken.role || 'User';
        // Vous pouvez ajouter d'autres champs si disponibles dans le token
      } catch (e) {
        console.error('Error decoding token:', e);
      }
    }
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  saveSettings() {
    // Ici vous pourriez ajouter un appel API pour sauvegarder les modifications
    console.log('Settings saved:', this.userSettings);
    alert('Settings saved successfully!');
  }

  exportSettings() {
    console.log('Exporting settings...');
    alert('Settings exported successfully!');
  }

  importSettings() {
    console.log('Importing settings...');
    alert('Settings imported successfully!');
  }

  resetSettings() {
    if (confirm('Are you sure you want to reset all settings to default values?')) {
      this.loadUserData(); // Réinitialise avec les données de base de l'utilisateur
      this.userSettings.notifications = true;
      this.userSettings.newsletter = false;
      this.userSettings.language = 'English';
      this.userSettings.timezone = 'UTC-5 (Eastern Time)';
      this.userSettings.twoFactorAuth = false;
      alert('Settings reset to defaults!');
    }
  }
  getInitials(name: string): string {
  if (!name) return 'US';
  const parts = name.split(' ');
  return parts.length >= 2 
    ? `${parts[0].charAt(0)}${parts[1].charAt(0)}`
    : name.substring(0, 2);
}
}