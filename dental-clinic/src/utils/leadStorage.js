const LEADS_KEY = 'dentacare_leads';
const APPOINTMENTS_KEY = 'dentacare_appointments';

export function saveLead(leadData) {
  const leads = getLeads();
  const newLead = {
    id: Date.now().toString(),
    ...leadData,
    createdAt: new Date().toISOString(),
    status: 'new'
  };
  leads.push(newLead);
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  return newLead;
}

export function getLeads() {
  const data = localStorage.getItem(LEADS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveAppointment(appointmentData) {
  const appointments = getAppointments();
  const newAppointment = {
    id: Date.now().toString(),
    ...appointmentData,
    createdAt: new Date().toISOString(),
    status: 'pending',
    reminderSent: false
  };
  appointments.push(newAppointment);
  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
  scheduleReminder(newAppointment);
  return newAppointment;
}

export function getAppointments() {
  const data = localStorage.getItem(APPOINTMENTS_KEY);
  return data ? JSON.parse(data) : [];
}

export function scheduleReminder(appointment) {
  const appointmentDate = new Date(appointment.date + ' ' + appointment.time);
  const reminderTime = new Date(appointmentDate.getTime() - 24 * 60 * 60 * 1000);
  const now = new Date();

  if (reminderTime > now) {
    const delay = reminderTime.getTime() - now.getTime();
    if (delay < 86400000) {
      setTimeout(() => {
        if (Notification.permission === 'granted') {
          new Notification('DentaCare Appointment Reminder', {
            body: `You have an appointment tomorrow at ${appointment.time} with ${appointment.doctor || 'our team'}.`,
            icon: '/favicon.svg'
          });
        }
        markReminderSent(appointment.id);
      }, delay);
    }
  }
}

function markReminderSent(appointmentId) {
  const appointments = getAppointments();
  const updated = appointments.map(a =>
    a.id === appointmentId ? { ...a, reminderSent: true } : a
  );
  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(updated));
}

export function requestNotificationPermission() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
}
