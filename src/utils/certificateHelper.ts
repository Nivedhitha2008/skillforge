/**
 * Certificate generation and dashboard management utilities.
 */

export function saveCertificateToDashboard(
  certId: string,
  studentName: string,
  courseName: string,
  courseId: string,
  date: string,
  score: string
) {
  // Load existing certificates
  let allCerts = JSON.parse(
    localStorage.getItem('skillforge_certificates') 
    || '[]'
  );

  // Check if already exists for this course
  const exists = allCerts.findIndex(
    (c: any) => c.courseName === courseName
  );

  const certData = {
    certId,
    studentName,
    courseName,
    courseId: courseId || 'unknown',
    date,
    score,
    issuedAt: new Date().toISOString()
  };

  if (exists >= 0) {
    // Update existing
    allCerts[exists] = certData;
  } else {
    // Add new
    allCerts.push(certData);
  }

  // Save back
  localStorage.setItem(
    'skillforge_certificates',
    JSON.stringify(allCerts)
  );

  console.log('Certificate saved:', certData);

  // Dispatch a custom event to let React components know certificates were updated
  window.dispatchEvent(new Event('skillforge_certificates_updated'));
}

export function generateAndDownloadCertificate(courseId?: string) {
  // Get student details
  const studentName = 
    localStorage.getItem('studentName') ||
    localStorage.getItem('userName') ||
    'Student';

  const courseName = 
    localStorage.getItem('currentCourseName') ||
    'Course';

  const activeCourseId = courseId || localStorage.getItem('activeCourseId') || 'unknown';

  const certId = localStorage.getItem(
    `certId_${activeCourseId}`
  ) || `SF-${new Date().getFullYear()}-${
    Math.floor(Math.random() * 90000 + 10000)
  }`;

  // Keep certId in localStorage for this course so it remains stable
  localStorage.setItem(`certId_${activeCourseId}`, certId);

  const date = new Date().toLocaleDateString(
    'en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }
  );

  const score = localStorage.getItem(
    `final_score_${activeCourseId}`
  ) || '100';

  const qrUrl = 
    `https://api.qrserver.com/v1/create-qr-code/` +
    `?size=120x120&data=skillforge.com/verify/${certId}`;

  // Open certificate in new window for printing/saving
  const certWindow = window.open('', '_blank');
  if (!certWindow) return;
  
  certWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Certificate - ${studentName}</title>
      <style>
        @import url(
          'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap'
        );

        * { margin:0; padding:0; 
            box-sizing:border-box; }
        
        body {
          background: #f5f0e8;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          padding: 20px;
        }

        .cert {
          width: 900px;
          min-height: 620px;
          background: #fffdf4;
          border: 14px double #c9a84c;
          padding: 60px;
          position: relative;
          font-family: 'Playfair Display', Georgia, serif;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }

        /* Corner decorations */
        .cert::before,
        .cert::after {
          content: '❧';
          position: absolute;
          font-size: 2rem;
          color: #c9a84c;
        }
        .cert::before { top:20px; left:24px; }
        .cert::after  { bottom:20px; right:24px; 
                        transform:rotate(180deg); }

        /* Watermark */
        .watermark {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%,-50%) 
                     rotate(-30deg);
          font-size: 90px;
          font-weight: 900;
          color: rgba(201,168,76,0.06);
          white-space: nowrap;
          pointer-events: none;
          letter-spacing: 10px;
        }

        .academy-name {
          text-align: center;
          font-size: 0.85rem;
          letter-spacing: 8px;
          color: #94a3b8;
          margin-bottom: 6px;
          text-transform: uppercase;
        }

        .cert-title {
          text-align: center;
          font-size: 2.2rem;
          letter-spacing: 4px;
          color: #1a1a2e;
          text-transform: uppercase;
          border-top: 2px solid #c9a84c;
          border-bottom: 2px solid #c9a84c;
          padding: 14px 0;
          margin-bottom: 30px;
        }

        .body-text {
          text-align: center;
          color: #64748b;
          font-size: 1rem;
          margin-bottom: 10px;
        }

        .student-name {
          text-align: center;
          font-size: 3rem;
          font-style: italic;
          color: #1a472a;
          margin: 10px 0 20px;
          line-height: 1.2;
        }

        .course-name {
          text-align: center;
          font-size: 1.4rem;
          font-weight: 700;
          color: #1a1a2e;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin: 10px 0;
        }

        .score-date {
          text-align: center;
          color: #64748b;
          font-size: 0.95rem;
          margin-top: 10px;
        }

        .footer {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-top: 50px;
        }

        /* Stamp */
        .stamp { flex-shrink: 0; }

        /* Signature */
        .signature {
          text-align: center;
        }
        .sig-name {
          font-size: 2rem;
          font-style: italic;
          border-bottom: 1px solid #1a1a2e;
          padding-bottom: 4px;
          margin-bottom: 6px;
        }
        .sig-label {
          font-size: 0.7rem;
          letter-spacing: 3px;
          color: #64748b;
          text-transform: uppercase;
        }
        .cert-id {
          font-size: 0.7rem;
          color: #94a3b8;
          margin-top: 4px;
        }

        /* QR */
        .qr-section { text-align: center; }
        .qr-label {
          font-size: 0.7rem;
          color: #64748b;
          margin-top: 4px;
        }

        /* Print button — hidden on print */
        .print-bar {
          position: fixed;
          top: 0; left: 0;
          width: 100%;
          background: #1a1a2e;
          padding: 12px 20px;
          display: flex;
          gap: 12px;
          justify-content: center;
          z-index: 999;
        }
        .print-btn {
          padding: 10px 28px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 700;
        }
        .btn-dl {
          background: #22c55e;
          color: white;
        }
        .btn-close {
          background: #64748b;
          color: white;
        }

        @media print {
          .print-bar { display: none !important; }
          body { 
            background: white; 
            padding: 0;
          }
          .cert {
            box-shadow: none;
            border-width: 8px;
          }
        }
      </style>
    </head>
    <body>

      <!-- Download/Close bar -->
      <div class="print-bar">
        <button class="print-btn btn-dl" 
                onclick="window.print()">
          ⬇️ Save as PDF / Print
        </button>
        <button class="print-btn btn-close"
                onclick="window.close()">
          ✕ Close
        </button>
      </div>

      <!-- Certificate -->
      <div class="cert" style="margin-top:60px;">
        
        <!-- Watermark -->
        <div class="watermark">SKILLFORGE</div>

        <!-- Header -->
        <div class="academy-name">
          SkillForge Academy
        </div>
        <div class="cert-title">
          Certificate of Completion
        </div>

        <!-- Body -->
        <p class="body-text">
          This is to certify that
        </p>
        <div class="student-name">
          ${studentName}
        </div>
        <p class="body-text">
          has successfully completed the course
        </p>
        <div class="course-name">
          ${courseName}
        </div>
        <div class="score-date">
          with a score of <strong>${score}%</strong>
          &nbsp;•&nbsp; ${date}
        </div>

        <!-- Footer -->
        <div class="footer">

          <!-- Stamp SVG -->
          <svg class="stamp" width="120" height="120"
               viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="56"
              fill="none" stroke="#1a472a"
              stroke-width="3.5"/>
            <circle cx="60" cy="60" r="46"
              fill="none" stroke="#1a472a"
              stroke-width="1.5"/>
            <text x="60" y="70"
              text-anchor="middle"
              font-size="30"
              fill="#1a472a"
              font-family="Georgia">✓</text>
            <path id="ta"
              d="M17,60 A43,43 0 0,1 103,60"
              fill="none"/>
            <path id="ba"
              d="M17,60 A43,43 0 0,0 103,60"
              fill="none"/>
            <text font-size="9.5" fill="#1a472a"
                  font-weight="bold"
                  font-family="Georgia">
              <textPath href="#ta" startOffset="6%">
                ✦ SKILLFORGE ACADEMY ✦
              </textPath>
            </text>
            <text font-size="9.5" fill="#1a472a"
                  font-weight="bold"
                  font-family="Georgia">
              <textPath href="#ba" startOffset="14%">
                ✦ CERTIFIED ${new Date().getFullYear()} ✦
              </textPath>
            </text>
          </svg>

          <!-- Signature -->
          <div class="signature">
            <div class="sig-name">SkillForge</div>
            <div class="sig-label">
              Authorized Signature
            </div>
            <div class="cert-id">
              Certificate ID: ${certId}
            </div>
          </div>

          <!-- QR Code -->
          <div class="qr-section">
            <img src="${qrUrl}" 
                 width="110" height="110"
                 alt="Verify Certificate"/>
            <div class="qr-label">
              Scan to verify
            </div>
          </div>

        </div>
      </div>

    </body>
    </html>
  `);

  certWindow.document.close();

  // Save to dashboard certificates list
  saveCertificateToDashboard(
    certId, studentName, 
    courseName, activeCourseId, date, score
  );
}

export function generateAndDownloadCertificateFromData(cert: any) {
  const studentName = cert.studentName || cert.userName || 'Student';
  const courseName = cert.courseName || cert.courseTitle || 'Course';
  const certId = cert.certId || cert.certificateHash || 'Unknown ID';
  const date = cert.date || new Date(cert.issuedAt).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const score = cert.score || '100';

  const qrUrl = 
    `https://api.qrserver.com/v1/create-qr-code/` +
    `?size=120x120&data=skillforge.com/verify/${certId}`;

  const certWindow = window.open('', '_blank');
  if (!certWindow) return;
  
  certWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Certificate - ${studentName}</title>
      <style>
        @import url(
          'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap'
        );

        * { margin:0; padding:0; 
            box-sizing:border-box; }
        
        body {
          background: #f5f0e8;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          padding: 20px;
        }

        .cert {
          width: 900px;
          min-height: 620px;
          background: #fffdf4;
          border: 14px double #c9a84c;
          padding: 60px;
          position: relative;
          font-family: 'Playfair Display', Georgia, serif;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }

        /* Corner decorations */
        .cert::before,
        .cert::after {
          content: '❧';
          position: absolute;
          font-size: 2rem;
          color: #c9a84c;
        }
        .cert::before { top:20px; left:24px; }
        .cert::after  { bottom:20px; right:24px; 
                        transform:rotate(180deg); }

        /* Watermark */
        .watermark {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%,-50%) 
                     rotate(-30deg);
          font-size: 90px;
          font-weight: 900;
          color: rgba(201,168,76,0.06);
          white-space: nowrap;
          pointer-events: none;
          letter-spacing: 10px;
        }

        .academy-name {
          text-align: center;
          font-size: 0.85rem;
          letter-spacing: 8px;
          color: #94a3b8;
          margin-bottom: 6px;
          text-transform: uppercase;
        }

        .cert-title {
          text-align: center;
          font-size: 2.2rem;
          letter-spacing: 4px;
          color: #1a1a2e;
          text-transform: uppercase;
          border-top: 2px solid #c9a84c;
          border-bottom: 2px solid #c9a84c;
          padding: 14px 0;
          margin-bottom: 30px;
        }

        .body-text {
          text-align: center;
          color: #64748b;
          font-size: 1rem;
          margin-bottom: 10px;
        }

        .student-name {
          text-align: center;
          font-size: 3rem;
          font-style: italic;
          color: #1a472a;
          margin: 10px 0 20px;
          line-height: 1.2;
        }

        .course-name {
          text-align: center;
          font-size: 1.4rem;
          font-weight: 700;
          color: #1a1a2e;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin: 10px 0;
        }

        .score-date {
          text-align: center;
          color: #64748b;
          font-size: 0.95rem;
          margin-top: 10px;
        }

        .footer {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-top: 50px;
        }

        /* Stamp */
        .stamp { flex-shrink: 0; }

        /* Signature */
        .signature {
          text-align: center;
        }
        .sig-name {
          font-size: 2rem;
          font-style: italic;
          border-bottom: 1px solid #1a1a2e;
          padding-bottom: 4px;
          margin-bottom: 6px;
        }
        .sig-label {
          font-size: 0.7rem;
          letter-spacing: 3px;
          color: #64748b;
          text-transform: uppercase;
        }
        .cert-id {
          font-size: 0.7rem;
          color: #94a3b8;
          margin-top: 4px;
        }

        /* QR */
        .qr-section { text-align: center; }
        .qr-label {
          font-size: 0.7rem;
          color: #64748b;
          margin-top: 4px;
        }

        /* Print button — hidden on print */
        .print-bar {
          position: fixed;
          top: 0; left: 0;
          width: 100%;
          background: #1a1a2e;
          padding: 12px 20px;
          display: flex;
          gap: 12px;
          justify-content: center;
          z-index: 999;
        }
        .print-btn {
          padding: 10px 28px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 700;
        }
        .btn-dl {
          background: #22c55e;
          color: white;
        }
        .btn-close {
          background: #64748b;
          color: white;
        }

        @media print {
          .print-bar { display: none !important; }
          body { 
            background: white; 
            padding: 0;
          }
          .cert {
            box-shadow: none;
            border-width: 8px;
          }
        }
      </style>
    </head>
    <body>

      <!-- Download/Close bar -->
      <div class="print-bar">
        <button class="print-btn btn-dl" 
                onclick="window.print()">
          ⬇️ Save as PDF / Print
        </button>
        <button class="print-btn btn-close"
                onclick="window.close()">
          ✕ Close
        </button>
      </div>

      <!-- Certificate -->
      <div class="cert" style="margin-top:60px;">
        
        <!-- Watermark -->
        <div class="watermark">SKILLFORGE</div>

        <!-- Header -->
        <div class="academy-name">
          SkillForge Academy
        </div>
        <div class="cert-title">
          Certificate of Completion
        </div>

        <!-- Body -->
        <p class="body-text">
          This is to certify that
        </p>
        <div class="student-name">
          ${studentName}
        </div>
        <p class="body-text">
          has successfully completed the course
        </p>
        <div class="course-name">
          ${courseName}
        </div>
        <div class="score-date">
          with a score of <strong>${score}%</strong>
          &nbsp;•&nbsp; ${date}
        </div>

        <!-- Footer -->
        <div class="footer">

          <!-- Stamp SVG -->
          <svg class="stamp" width="120" height="120"
               viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="56"
              fill="none" stroke="#1a472a"
              stroke-width="3.5"/>
            <circle cx="60" cy="60" r="46"
              fill="none" stroke="#1a472a"
              stroke-width="1.5"/>
            <text x="60" y="70"
              text-anchor="middle"
              font-size="30"
              fill="#1a472a"
              font-family="Georgia">✓</text>
            <path id="ta"
              d="M17,60 A43,43 0 0,1 103,60"
              fill="none"/>
            <path id="ba"
              d="M17,60 A43,43 0 0,0 103,60"
              fill="none"/>
            <text font-size="9.5" fill="#1a472a"
                  font-weight="bold"
                  font-family="Georgia">
              <textPath href="#ta" startOffset="6%">
                ✦ SKILLFORGE ACADEMY ✦
              </textPath>
            </text>
            <text font-size="9.5" fill="#1a472a"
                  font-weight="bold"
                  font-family="Georgia">
              <textPath href="#ba" startOffset="14%">
                ✦ CERTIFIED ${new Date().getFullYear()} ✦
              </textPath>
            </text>
          </svg>

          <!-- Signature -->
          <div class="signature">
            <div class="sig-name">SkillForge</div>
            <div class="sig-label">
              Authorized Signature
            </div>
            <div class="cert-id">
              Certificate ID: ${certId}
            </div>
          </div>

          <!-- QR Code -->
          <div class="qr-section">
            <img src="${qrUrl}" 
                 width="110" height="110"
                 alt="Verify Certificate"/>
            <div class="qr-label">
              Scan to verify
            </div>
          </div>

        </div>
      </div>

    </body>
    </html>
  `);
  certWindow.document.close();
}

export function viewCertificate(certId: string) {
  const allCerts = JSON.parse(
    localStorage.getItem('skillforge_certificates')
    || '[]'
  );
  const cert = allCerts.find((c: any) => c.certId === certId);
  if (!cert) return;
  
  // Reopen the certificate window
  generateAndDownloadCertificateFromData(cert);
}

export function downloadCertificate(certId: string) {
  viewCertificate(certId); 
}

export function loadDashboardCertificates() {
  const container = document.getElementById(
    'certificates-list'
  );
  if (!container) return;

  const allCerts = JSON.parse(
    localStorage.getItem('skillforge_certificates')
    || '[]'
  );

  if (allCerts.length === 0) {
    container.innerHTML = `
      <div style="
        text-align:center;
        padding:60px 20px;
        color:#64748b;
      ">
        <div style="font-size:4rem; 
                    margin-bottom:16px;">🎓</div>
        <h3 style="margin-bottom:8px;">
          No Certificates Yet
        </h3>
        <p>Complete all modules in a course 
           to earn your certificate.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = allCerts.map((cert: any) => {
    const courseName = cert.courseName || cert.courseTitle || 'Course';
    const dateStr = cert.date || (cert.issuedAt ? new Date(cert.issuedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Recent');
    const certId = cert.certId || cert.certificateHash || cert.id || 'N/A';
    return `
    <div style="
      background: #0f172a;
      border: 2px solid #c9a84c;
      border-radius: 16px;
      padding: 24px;
      margin-bottom: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
    ">
      <!-- Left: Info -->
      <div style="flex:1; min-width:200px;">
        <div style="
          display:flex;
          align-items:center;
          gap:10px;
          margin-bottom:8px;
        ">
          <span style="font-size:1.5rem;">🎓</span>
          <span style="
            font-size:1.1rem;
            font-weight:700;
            color:white;
          ">${courseName}</span>
        </div>
        <div style="color:#94a3b8; font-size:0.85rem;">
          📅 Completed: ${dateStr}
        </div>
        <div style="color:#c9a84c; font-size:0.85rem; 
                    margin-top:4px;">
          🏆 Score: ${cert.score}% &nbsp;•&nbsp; 
          ID: ${certId}
        </div>
      </div>

      <!-- Right: Buttons -->
      <div style="
        display:flex;
        gap:8px;
        flex-wrap:wrap;
      ">
        <button 
          onclick="window.viewCertificate('${certId}')"
          style="
            padding:10px 18px;
            background:#1e293b;
            color:#c9a84c;
            border:1px solid #c9a84c;
            border-radius:8px;
            cursor:pointer;
            font-weight:600;
            font-size:0.85rem;
          ">
          👁️ View
        </button>
        <button
          onclick="window.downloadCertificate('${certId}')"
          style="
            padding:10px 18px;
            background:#c9a84c;
            color:#1a1a2e;
            border:none;
            border-radius:8px;
            cursor:pointer;
            font-weight:700;
            font-size:0.85rem;
          ">
          ⬇️ Download PDF
        </button>
      </div>
    </div>
  `; }).join('');
}
