# IA Management - Internal Audit System

Sistem manajemen audit internal yang modern dan terintegrasi, dibangun dengan React, TypeScript, dan Tailwind CSS.

## 🚀 Fitur Utama

- **Dashboard Audit**: Ringkasan aktivitas audit regular dan khusus (fraud)
- **Monitoring Kertas Kerja**: Tracking status dan progress kertas kerja audit
- **Manajemen Fraud**: Pencatatan dan monitoring kasus fraud per cabang
- **Performa Regional**: Visualisasi tingkat penyelesaian audit per wilayah
- **Distribusi Rating**: Chart rating hasil audit (High/Medium/Low)
- **Role-based Access**: Akses berbeda untuk Super Admin, Manager, QA, dan Auditor
- **Dark Mode**: Toggle antara tema terang dan gelap

## 🛠️ Tech Stack

- **React 18** - UI Library
- **TypeScript** - Type Safety
- **Tailwind CSS** - Styling
- **Vite** - Build Tool
- **Recharts** - Charts & Visualizations
- **GSAP** - Animations
- **Lucide React** - Icons
- **React Router** - Navigation
- **React Hot Toast** - Notifications

## 📦 Instalasi

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Build untuk production
npm run build
```

## 🔐 Demo Credentials

| Role        | Email                 | Password   |
| ----------- | --------------------- | ---------- |
| Super Admin | admin@naeyanika.com   | admin123   |
| Manager     | manager@naeyanika.com | manager123 |
| QA Officer  | qa@naeyanika.com      | qa123      |
| Auditor     | auditor@naeyanika.com | auditor123 |

## 📊 Fitur Dashboard

- **Stats Cards**: Total Cabang, Cabang Teraudit, Audit Khusus, Total Fraud
- **Tren Audit Bulanan**: Chart perbandingan audit regular vs audit khusus
- **Distribusi Rating**: Pie chart rating High/Medium/Low
- **Kertas Kerja Terbaru**: Tabel aktivitas audit terkini
- **Aktivitas Timeline**: Feed update terbaru
- **Performa Regional**: Progress bar tingkat penyelesaian per wilayah
- **Kasus Fraud Terbesar**: Daftar kasus fraud dengan nilai tertinggi

## 🎨 Design System

- **Colors**: Gradient indigo-purple dengan token HSL
- **Typography**: Font Outfit dan Inter
- **Components**: Cards, badges, buttons dengan hover effects
- **Animations**: Fade-in, slide, scale, gradient animations
- **Rating Colors**: High (green), Medium (yellow), Low (red)

## 📁 Struktur Project

```
src/
├── components/          # Komponen UI reusable
│   ├── animation/       # GSAP animation components
│   ├── Sidebar.tsx      # Navigation sidebar
│   ├── Navbar.tsx       # Top navigation bar
│   └── Layout.tsx       # Main layout wrapper
├── contexts/            # React contexts
│   └── AuthContext.tsx  # Authentication state
├── data/               # Static data
│   └── dummyData.ts    # Sample audit data (raw JS)
├── lib/                # Utilities
│   └── utils.ts        # Helper functions
├── pages/              # Page components
│   ├── Login.tsx       # Halaman login
│   ├── Dashboard.tsx   # Dashboard utama
│   ├── ManagerDashboard.tsx # Manager dashboard
│   ├── WorkPapers.tsx  # Kertas kerja
│   ├── FraudCases.tsx  # Kasus fraud
│   ├── Branches.tsx    # Direktori cabang
│   └── Auditors.tsx    # Data auditor
└── App.tsx             # Main app dengan routing
```

## 📝 License

MIT License - Silakan digunakan untuk project personal atau komersial.

## 👨‍💻 Author

naeyanika - [github.com/naeyanika](https://github.com/naeyanika)

Portfolio Project - Internal Audit Management System
