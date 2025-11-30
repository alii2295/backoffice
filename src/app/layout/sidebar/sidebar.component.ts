import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, LayoutDashboard, Home, Settings, LogOut, Building, ChevronRight, Download, Flame, Menu, Smartphone, TowerControl, Wifi, Zap } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { AuthenticationService } from '../../shared/services/auth/authentication.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule, LucideAngularModule, CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {

  constructor(private authservice: AuthenticationService){
  }

  @Input() isCollapsed = false;
  @Output() collapsedChange = new EventEmitter<boolean>();
  
  LayoutDashboard = LayoutDashboard;
  Home = Home;
  Settings = Settings;
  LogOut = LogOut;
  Smartphone = Smartphone;
  Wifi = Wifi;
  TowerControl = TowerControl;
  Flame = Flame;
  Zap = Zap;
  Building2 = Building; // Note: Building is the correct name from lucide
  Download = Download;
  MenuIcon  = Menu;
  ChevronRight = ChevronRight;

  
  
  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
    this.collapsedChange.emit(this.isCollapsed);
  }
  logout() {
    this.authservice.logout()}


}
