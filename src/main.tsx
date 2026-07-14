import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import {
  saveCertificateToDashboard,
  generateAndDownloadCertificate,
  generateAndDownloadCertificateFromData,
  viewCertificate,
  downloadCertificate,
  loadDashboardCertificates
} from './utils/certificateHelper';

// Bind certificate helpers to window for global access (especially inline onclick attributes)
const w = window as any;
w.saveCertificateToDashboard = saveCertificateToDashboard;
w.generateAndDownloadCertificate = generateAndDownloadCertificate;
w.generateAndDownloadCertificateFromData = generateAndDownloadCertificateFromData;
w.viewCertificate = viewCertificate;
w.downloadCertificate = downloadCertificate;
w.loadDashboardCertificates = loadDashboardCertificates;

// DOMContentLoaded fallback
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    loadDashboardCertificates();
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

