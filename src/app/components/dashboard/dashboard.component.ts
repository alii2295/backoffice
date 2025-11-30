import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LucideAngularModule, 
         Smartphone, 
         Bolt, 
         Flame, 
         Building2, 
         TrendingUp, 
         Plus, 
         LineChart, 
         ChevronRight, 
         AlertTriangle,
         RefreshCw,
         User } from 'lucide-angular';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  // Icônes utilisées
  protected readonly Smartphone = Smartphone;
  protected readonly Bolt = Bolt;
  protected readonly Flame = Flame;
  protected readonly Building2 = Building2;
  protected readonly TrendingUp = TrendingUp;
  protected readonly Plus = Plus;
  protected readonly LineChart = LineChart;
  protected readonly ChevronRight = ChevronRight;
  protected readonly AlertTriangle = AlertTriangle;
  protected readonly RefreshCw = RefreshCw;
  protected readonly User = User;
}