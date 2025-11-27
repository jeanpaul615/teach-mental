// ========== Appointments System ==========
// Storage keys
const APPOINTMENTS_STORAGE_KEY = 'teachmental_appointments';

// Professional schedules
const PROFESSIONAL_SCHEDULES = {
  'morning': {
    label: 'Mañanas',
    times: [
      '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30'
    ]
  },
  'afternoon': {
    label: 'Tardes',
    times: [
      '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
    ]
  },
  'flexible': {
    label: 'Horario flexible',
    times: [
      '08:00', '09:00', '10:00', '11:00', '12:00', 
      '14:00', '15:00', '16:00', '17:00', '18:00'
    ]
  }
};

// Contact methods labels
const CONTACT_METHODS = {
  'videocall': 'Videollamada',
  'phone': 'Llamada telefónica',
  'presential': 'Presencial'
};

// ========== State ==========
let appointmentState = {
  currentProfessional: null,
  selectedDate: null,
  selectedTime: null,
  selectedMethod: 'videocall'
};

// ========== Initialize ==========
function initAppointments() {
  console.log('=== INITIALIZING APPOINTMENTS SYSTEM ===');
  
  const appointmentButtons = document.querySelectorAll('.btn-agendar');
  const modal = document.getElementById('appointmentModal');
  const closeBtn = document.getElementById('closeAppointmentModal');
  const overlay = document.getElementById('appointmentModalOverlay');
  const cancelBtn = document.getElementById('cancelAppointment');
  const form = document.getElementById('appointmentForm');

  console.log('Appointment buttons found:', appointmentButtons.length);
  console.log('Modal found:', !!modal);
  console.log('Form found:', !!form);

  if (appointmentButtons.length === 0) {
    console.warn('No appointment buttons found! Waiting for DOM...');
    setTimeout(initAppointments, 500);
    return;
  }

  // Add click handlers to all appointment buttons
  appointmentButtons.forEach((btn, index) => {
    console.log(`Adding handler to button ${index + 1}:`, btn.dataset.professional);
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Appointment button clicked:', this.dataset.professional);
      openAppointmentModal(this);
    });
  });

  // Close modal handlers
  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeAppointmentModal();
    });
  }

  if (overlay) {
    overlay.addEventListener('click', closeAppointmentModal);
  }

  if (cancelBtn) {
    cancelBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeAppointmentModal();
    });
  }

  // Form submission
  if (form) {
    form.addEventListener('submit', function(e) {
      console.log('Form submit event triggered');
      handleAppointmentSubmit(e);
    });
    console.log('✓ Form submit handler attached');
  } else {
    console.error('❌ Form not found!');
  }

  // Setup form listeners
  setupFormListeners();

  console.log('✓ Appointments system initialized successfully');
}

// ========== Open Modal ==========
function openAppointmentModal(button) {
  const modal = document.getElementById('appointmentModal');
  if (!modal) return;

  // Get professional data
  const professional = button.dataset.professional;
  const specialty = button.dataset.specialty;
  const schedule = button.dataset.schedule;
  const email = button.dataset.email;

  // Store current professional
  appointmentState.currentProfessional = {
    name: professional,
    specialty: specialty,
    schedule: schedule,
    email: email
  };

  // Update modal content
  updateProfessionalInfo(professional, specialty);
  setupDatePicker();
  setupTimePicker(schedule);
  checkUserSession();

  // Reset form
  document.getElementById('appointmentForm').reset();
  document.querySelector('input[name="contactMethod"][value="videocall"]').checked = true;
  appointmentState.selectedMethod = 'videocall';

  // Show modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  console.log('Opening appointment modal for:', professional);
}

// ========== Close Modal ==========
function closeAppointmentModal() {
  const modal = document.getElementById('appointmentModal');
  if (!modal) return;

  modal.classList.remove('active');
  document.body.style.overflow = '';

  // Reset state
  appointmentState = {
    currentProfessional: null,
    selectedDate: null,
    selectedTime: null,
    selectedMethod: 'videocall'
  };
}

// ========== Update Professional Info ==========
function updateProfessionalInfo(name, specialty) {
  const nameEl = document.getElementById('professionalName');
  const specialtyEl = document.getElementById('professionalSpecialty');
  const avatarEl = document.getElementById('professionalAvatar');
  const summaryEl = document.getElementById('summaryProfessional');

  if (nameEl) nameEl.textContent = name;
  if (specialtyEl) specialtyEl.textContent = specialty;
  if (summaryEl) summaryEl.textContent = name;

  // Create avatar with initials
  if (avatarEl) {
    const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2);
    avatarEl.textContent = initials;
  }
}

// ========== Setup Date Picker ==========
function setupDatePicker() {
  const dateInput = document.getElementById('appointmentDate');
  if (!dateInput) return;

  // Set min date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];
  dateInput.min = minDate;

  // Set max date to 60 days from now
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 60);
  dateInput.max = maxDate.toISOString().split('T')[0];

  // Clear any previous value
  dateInput.value = '';
}

// ========== Setup Time Picker ==========
function setupTimePicker(schedule) {
  const timeSelect = document.getElementById('appointmentTime');
  const timeHelp = document.getElementById('timeHelp');
  
  if (!timeSelect) return;

  // Clear existing options
  timeSelect.innerHTML = '<option value="">Selecciona una hora</option>';

  // Get schedule data
  const scheduleData = PROFESSIONAL_SCHEDULES[schedule] || PROFESSIONAL_SCHEDULES['flexible'];

  // Add time options
  scheduleData.times.forEach(time => {
    const option = document.createElement('option');
    option.value = time;
    option.textContent = time;
    timeSelect.appendChild(option);
  });

  // Update help text
  if (timeHelp) {
    timeHelp.textContent = `Disponible: ${scheduleData.label}`;
  }
}

// ========== Check User Session ==========
function checkUserSession() {
  const guestSection = document.getElementById('guestInfoSection');
  if (!guestSection) return;

  // Check if user is logged in
  const currentUser = getCurrentUser();

  if (currentUser) {
    // User is logged in, hide guest fields
    guestSection.style.display = 'none';
    
    // Pre-fill with user data
    console.log('User logged in, using profile data');
  } else {
    // User not logged in, show guest fields
    guestSection.style.display = 'block';
    
    // Make guest fields required
    document.getElementById('guestName').required = true;
    document.getElementById('guestEmail').required = true;
    document.getElementById('guestPhone').required = true;
  }
}

// ========== Setup Form Listeners ==========
function setupFormListeners() {
  const dateInput = document.getElementById('appointmentDate');
  const timeSelect = document.getElementById('appointmentTime');
  const contactRadios = document.querySelectorAll('input[name="contactMethod"]');

  // Date change
  if (dateInput) {
    dateInput.addEventListener('change', function() {
      appointmentState.selectedDate = this.value;
      updateSummary();
      
      // Check availability for selected date
      checkAvailability(this.value);
    });
  }

  // Time change
  if (timeSelect) {
    timeSelect.addEventListener('change', function() {
      appointmentState.selectedTime = this.value;
      updateSummary();
    });
  }

  // Contact method change
  contactRadios.forEach(radio => {
    radio.addEventListener('change', function() {
      appointmentState.selectedMethod = this.value;
      updateSummary();
    });
  });
}

// ========== Check Availability ==========
function checkAvailability(date) {
  const timeSelect = document.getElementById('appointmentTime');
  if (!timeSelect || !appointmentState.currentProfessional) return;

  // Get existing appointments
  const appointments = getAppointments();
  const professional = appointmentState.currentProfessional.name;

  // Filter appointments for this professional and date
  const bookedTimes = appointments
    .filter(apt => apt.professional === professional && apt.date === date)
    .map(apt => apt.time);

  console.log('Booked times for', date, ':', bookedTimes);

  // Disable booked time slots
  Array.from(timeSelect.options).forEach(option => {
    if (option.value && bookedTimes.includes(option.value)) {
      option.disabled = true;
      option.textContent = option.value + ' (No disponible)';
    } else if (option.value) {
      option.disabled = false;
      option.textContent = option.value;
    }
  });
}

// ========== Update Summary ==========
function updateSummary() {
  const summaryDate = document.getElementById('summaryDate');
  const summaryTime = document.getElementById('summaryTime');
  const summaryMethod = document.getElementById('summaryMethod');

  // Update date
  if (summaryDate && appointmentState.selectedDate) {
    const date = new Date(appointmentState.selectedDate + 'T00:00:00');
    const dateStr = date.toLocaleDateString('es-CO', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    summaryDate.textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
  } else if (summaryDate) {
    summaryDate.textContent = '-';
  }

  // Update time
  if (summaryTime && appointmentState.selectedTime) {
    summaryTime.textContent = appointmentState.selectedTime;
  } else if (summaryTime) {
    summaryTime.textContent = '-';
  }

  // Update method
  if (summaryMethod && appointmentState.selectedMethod) {
    summaryMethod.textContent = CONTACT_METHODS[appointmentState.selectedMethod];
  } else if (summaryMethod) {
    summaryMethod.textContent = '-';
  }
}

// ========== Handle Form Submit ==========
function handleAppointmentSubmit(e) {
  e.preventDefault();
  
  console.log('=== APPOINTMENT FORM SUBMITTED ===');

  // Validate
  const dateInput = document.getElementById('appointmentDate');
  const timeSelect = document.getElementById('appointmentTime');
  
  if (!dateInput || !timeSelect) {
    console.error('Form elements not found!');
    alert('Error: No se pudo encontrar el formulario');
    return;
  }

  const date = dateInput.value;
  const time = timeSelect.value;

  console.log('Date:', date);
  console.log('Time:', time);

  if (!date || !time) {
    alert('Por favor selecciona fecha y hora');
    return;
  }

  // Get form data
  const currentUser = getCurrentUser();
  const reasonInput = document.getElementById('appointmentReason');
  const contactMethodRadio = document.querySelector('input[name="contactMethod"]:checked');
  
  if (!contactMethodRadio) {
    alert('Por favor selecciona un método de contacto');
    return;
  }

  const reason = reasonInput ? reasonInput.value : '';
  const contactMethod = contactMethodRadio.value;

  console.log('Current user:', currentUser);
  console.log('Contact method:', contactMethod);

  let userName, userEmail, userPhone;

  if (currentUser) {
    userName = currentUser.fullName;
    userEmail = currentUser.email;
    userPhone = currentUser.phone || '';
  } else {
    const nameInput = document.getElementById('guestName');
    const emailInput = document.getElementById('guestEmail');
    const phoneInput = document.getElementById('guestPhone');

    if (!nameInput || !emailInput || !phoneInput) {
      console.error('Guest form elements not found!');
      alert('Error: Formulario de invitado no encontrado');
      return;
    }

    userName = nameInput.value.trim();
    userEmail = emailInput.value.trim();
    userPhone = phoneInput.value.trim();

    console.log('Guest data:', { userName, userEmail, userPhone });

    if (!userName || !userEmail || !userPhone) {
      alert('Por favor completa todos tus datos');
      return;
    }
  }

  if (!appointmentState.currentProfessional) {
    console.error('No professional selected!');
    alert('Error: No hay profesional seleccionado');
    return;
  }

  // Create appointment object
  const appointment = {
    id: 'apt_' + Date.now(),
    professional: appointmentState.currentProfessional.name,
    professionalEmail: appointmentState.currentProfessional.email,
    specialty: appointmentState.currentProfessional.specialty,
    date: date,
    time: time,
    contactMethod: contactMethod,
    reason: reason,
    userName: userName,
    userEmail: userEmail,
    userPhone: userPhone,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  console.log('Appointment to save:', appointment);

  try {
    // Save appointment
    saveAppointment(appointment);
    
    console.log('✓ Appointment saved successfully');

    // Show success message
    showAppointmentSuccess(appointment);

    // Close modal
    setTimeout(() => {
      closeAppointmentModal();
    }, 500);
  } catch (error) {
    console.error('Error saving appointment:', error);
    alert('Error al guardar la cita. Por favor intenta de nuevo.');
  }
}

// ========== Save Appointment ==========
function saveAppointment(appointment) {
  const appointments = getAppointments();
  appointments.push(appointment);
  localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(appointments));
  console.log('✓ Appointment saved:', appointment);
}

// ========== Get Appointments ==========
function getAppointments() {
  try {
    const data = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error loading appointments:', e);
    return [];
  }
}

// ========== Show Success Message ==========
function showAppointmentSuccess(appointment) {
  const date = new Date(appointment.date + 'T00:00:00');
  const dateStr = date.toLocaleDateString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const message = `
✅ ¡Cita agendada exitosamente!

Profesional: ${appointment.professional}
Fecha: ${dateStr}
Hora: ${appointment.time}
Modalidad: ${CONTACT_METHODS[appointment.contactMethod]}

Recibirás un correo de confirmación en ${appointment.userEmail} con los detalles de tu cita.

El profesional te contactará antes de la cita para coordinar los detalles.
  `.trim();

  alert(message);

  // Send email notification (simulated)
  sendAppointmentConfirmation(appointment);
}

// ========== Send Confirmation (Simulated) ==========
function sendAppointmentConfirmation(appointment) {
  console.log('📧 Sending appointment confirmation email...');
  console.log('To:', appointment.userEmail);
  console.log('CC:', appointment.professionalEmail);
  console.log('Appointment details:', appointment);
  
  // In a real application, this would call a backend API
  // to send actual emails
}

// ========== Get Current User (from app.js) ==========
function getCurrentUser() {
  try {
    const user = localStorage.getItem('teachmental_current_user');
    return user ? JSON.parse(user) : null;
  } catch (e) {
    return null;
  }
}

// ========== Debug Functions ==========
// Expose for debugging
window.appointmentsDebug = {
  getState: () => appointmentState,
  getAppointments: getAppointments,
  testSave: () => {
    const testAppointment = {
      id: 'test_' + Date.now(),
      professional: 'Test Professional',
      date: '2025-11-27',
      time: '10:00',
      status: 'test'
    };
    saveAppointment(testAppointment);
    console.log('Test appointment saved. Check localStorage:', getAppointments());
  }
};

// ========== Initialize on DOM Load ==========
function startAppointmentsSystem() {
  console.log('Starting appointments system...');
  console.log('Document ready state:', document.readyState);
  
  // Wait a bit to ensure everything is loaded
  setTimeout(() => {
    initAppointments();
  }, 100);
}

if (document.readyState === 'loading') {
  console.log('Document still loading, adding DOMContentLoaded listener');
  document.addEventListener('DOMContentLoaded', startAppointmentsSystem);
} else {
  console.log('Document already loaded, initializing immediately');
  startAppointmentsSystem();
}

console.log('✓ Appointments module loaded');
