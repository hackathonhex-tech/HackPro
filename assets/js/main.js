// HackPro Interactive Main JavaScript - Light Theme Optimized

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // FAQ Accordion
  const faqToggles = document.querySelectorAll('.faq-toggle');
  faqToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const content = toggle.nextElementSibling;
      const icon = toggle.querySelector('.faq-icon');
      
      content.classList.toggle('hidden');
      if (icon) {
        icon.classList.toggle('rotate-180');
      }
    });
  });

  // Interactive QR Scanner Simulator
  const simulateScanBtn = document.getElementById('simulate-scan-btn');
  const scannerStatus = document.getElementById('scanner-status');
  const participantBadge = document.getElementById('participant-badge');
  const participantName = document.getElementById('participant-name');
  const participantCollege = document.getElementById('participant-college');
  const participantTeam = document.getElementById('participant-team');

  const demoParticipants = [
    { name: "Aarav Sharma", college: "IIT Madras • Computer Science", team: "Team NeuralForge #402" },
    { name: "Pooja Patel", college: "BITS Pilani • Data Engineering", team: "Team QuantumFlow #119" },
    { name: "Rohan Verma", college: "VIT Vellore • Information Tech", team: "Team CyberPulse #087" },
    { name: "Sneha Mukherjee", college: "NIT Trichy • Software Systems", team: "Team BlockGen #234" }
  ];

  if (simulateScanBtn && scannerStatus) {
    let index = 0;
    simulateScanBtn.addEventListener('click', () => {
      scannerStatus.innerHTML = `<span class="inline-block w-2.5 h-2.5 rounded-full bg-amber-500 mr-2 pulse-live"></span><span class="text-amber-700 font-semibold">Reading QR Code...</span>`;
      simulateScanBtn.disabled = true;

      setTimeout(() => {
        const p = demoParticipants[index % demoParticipants.length];
        index++;
        
        scannerStatus.innerHTML = `<span class="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 mr-2"></span><strong class="text-emerald-700">VERIFIED & CHECKED IN (0.8s)</strong>`;
        
        if (participantBadge) {
          participantBadge.classList.remove('opacity-50');
          participantBadge.classList.add('border-primary', 'shadow-md');
          if (participantName) participantName.innerText = p.name;
          if (participantCollege) participantCollege.innerText = p.college;
          if (participantTeam) participantTeam.innerText = p.team;
        }

        simulateScanBtn.disabled = false;
      }, 600);
    });
  }

  // Interactive Code Runner Simulator
  const runCodeBtn = document.getElementById('run-code-btn');
  const testResultsBox = document.getElementById('test-results-box');

  if (runCodeBtn && testResultsBox) {
    runCodeBtn.addEventListener('click', () => {
      runCodeBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg> Compiling in Docker Sandbox...
      `;
      runCodeBtn.disabled = true;

      setTimeout(() => {
        testResultsBox.innerHTML = `
          <div class="space-y-2 font-mono text-xs">
            <div class="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
              <span class="flex items-center gap-2"><strong class="text-emerald-600">✓</strong> Test Case 1: Base Case [N=10^4]</span>
              <span class="text-emerald-700 font-bold bg-white px-2 py-0.5 rounded border border-emerald-200">PASSED (12ms, 14MB)</span>
            </div>
            <div class="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
              <span class="flex items-center gap-2"><strong class="text-emerald-600">✓</strong> Test Case 2: Edge Case [Empty Array & Boundary]</span>
              <span class="text-emerald-700 font-bold bg-white px-2 py-0.5 rounded border border-emerald-200">PASSED (8ms, 12MB)</span>
            </div>
            <div class="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
              <span class="flex items-center gap-2"><strong class="text-emerald-600">✓</strong> Test Case 3: Stress Test [10^6 Elements]</span>
              <span class="text-emerald-700 font-bold bg-white px-2 py-0.5 rounded border border-emerald-200">PASSED (38ms, 26MB)</span>
            </div>
            <div class="mt-3 p-3.5 rounded-lg bg-blue-50 border border-blue-200 text-slate-900 flex justify-between items-center">
              <div>
                <span class="text-xs uppercase tracking-wider text-slate-500 font-sans font-semibold">Score Awarded:</span>
                <span class="text-lg font-bold text-primary ml-2">100 / 100</span>
              </div>
              <span class="text-xs bg-lime-400 text-slate-900 px-2.5 py-1 rounded font-bold border border-lime-500">AST Plagiarism Clean (0% match)</span>
            </div>
          </div>
        `;
        runCodeBtn.innerHTML = `<span>Run Test Cases & Verify</span>`;
        runCodeBtn.disabled = false;
      }, 1000);
    });
  }

  // Interactive Scope Estimator (Contact & Blueprint page)
  const attendeeRange = document.getElementById('attendee-range');
  const attendeeCountDisplay = document.getElementById('attendee-count-display');
  const calcCheckboxes = document.querySelectorAll('.calc-module');
  const estStaffCount = document.getElementById('est-staff-count');
  const estCheckinSpeed = document.getElementById('est-checkin-speed');
  const estModulesCount = document.getElementById('est-modules-count');

  function updateEstimator() {
    if (!attendeeRange) return;
    const count = parseInt(attendeeRange.value);
    if (attendeeCountDisplay) attendeeCountDisplay.innerText = `${count.toLocaleString()} Participants`;

    // Speed calculation
    const minutes = Math.max(12, Math.round(count / 18));
    if (estCheckinSpeed) estCheckinSpeed.innerText = `~${minutes} mins for 100% check-in`;

    // Active modules count
    let activeModules = 0;
    calcCheckboxes.forEach(cb => {
      if (cb.checked) activeModules++;
    });
    if (estModulesCount) estModulesCount.innerText = `${activeModules} Modules Selected`;

    // Suggested on-ground / virtual proctors
    const staff = Math.max(2, Math.ceil(count / 250));
    if (estStaffCount) estStaffCount.innerText = `${staff} Dedicated Ops Specialists`;
  }

  if (attendeeRange) {
    attendeeRange.addEventListener('input', updateEstimator);
    calcCheckboxes.forEach(cb => cb.addEventListener('change', updateEstimator));
    updateEstimator();
  }

  // Contact Form Submission Handler (Mock feedback)
  const contactForm = document.getElementById('event-inquiry-form');
  const formSuccessModal = document.getElementById('form-success-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');

  if (contactForm && formSuccessModal) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = `Submitting Plan...`;
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        formSuccessModal.classList.remove('hidden');
        contactForm.reset();
        if (attendeeRange) updateEstimator();
      }, 900);
    });
  }

  if (closeModalBtn && formSuccessModal) {
    closeModalBtn.addEventListener('click', () => {
      formSuccessModal.classList.add('hidden');
    });
  }
});
