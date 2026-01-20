import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface HealthStatus {
  success: boolean;
  data: {
    status: string;
    timestamp: string;
  };
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <div class="card">
        <div class="logo">
          <svg viewBox="0 0 100 100" width="80" height="80">
            <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" fill="#dd0031" stroke="#c3002f" stroke-width="2"/>
            <text x="50" y="60" text-anchor="middle" fill="white" font-size="24" font-weight="bold">A</text>
          </svg>
        </div>
        <h1>Angular</h1>
        <p class="subtitle">Turbo Polyglot</p>
        <div class="status" [class.online]="apiStatus === 'ok'" [class.offline]="apiStatus !== 'ok'">
          <span class="dot"></span>
          {{ apiStatus === 'ok' ? 'API Connected' : 'API Offline' }}
        </div>
        <p class="port">Running on port 4200</p>
      </div>
    </div>
  `,
  styles: [`
    .container {
      text-align: center;
      color: white;
    }
    .card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      padding: 40px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    }
    .logo {
      margin-bottom: 20px;
    }
    h1 {
      font-size: 2.5rem;
      margin-bottom: 10px;
    }
    .subtitle {
      opacity: 0.8;
      margin-bottom: 20px;
    }
    .status {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 0.9rem;
    }
    .status.online {
      background: rgba(34, 197, 94, 0.2);
    }
    .status.offline {
      background: rgba(239, 68, 68, 0.2);
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }
    .online .dot {
      background: #22c55e;
    }
    .offline .dot {
      background: #ef4444;
    }
    .port {
      margin-top: 20px;
      opacity: 0.6;
      font-size: 0.85rem;
    }
  `]
})
export class AppComponent implements OnInit {
  apiStatus = 'checking';

  ngOnInit() {
    this.checkApiHealth();
  }

  async checkApiHealth() {
    try {
      const response = await fetch('http://localhost:3000/api/health');
      const data: HealthStatus = await response.json();
      this.apiStatus = data.data.status;
    } catch {
      this.apiStatus = 'offline';
    }
  }
}
