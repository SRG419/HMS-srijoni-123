'use client';

import { useState, useEffect } from 'react';
import { 
  UserGroupIcon as UsersIcon,
  UserIcon as UserMdIcon,
  CalendarIcon, 
  BanknotesIcon as CurrencyDollarIcon 
} from '@heroicons/react/24/outline';
import Card from '@/components/Card';
import { patients } from '@/lib/patients';
import { doctors } from '@/lib/doctors';
import { appointments } from '@/lib/appointments';
import { billing } from '@/lib/billing';
import AppointmentCalendar from '@/components/AppointmentCalendar';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    upcomingAppointments: 0,
    totalRevenue: 0
  });

  useEffect(() => {
    // In a real app, this would be an API call
    const todayStr = new Date().toISOString().split('T')[0];
    
    setStats({
      totalPatients: patients.length,
      totalDoctors: doctors.length,
      upcomingAppointments: appointments.filter(
        appt => new Date(appt.date).toISOString().split('T')[0] >= todayStr
      ).length,
      totalRevenue: billing.reduce((sum, bill) => sum + bill.amount, 0)
    });
  }, []);

  const cards = [
    {
      title: 'Total Patients',
      value: stats.totalPatients,
      icon: UsersIcon
    },
    {
      title: 'Total Doctors',
      value: stats.totalDoctors,
      icon: UserMdIcon
    },
    {
      title: 'Upcoming Appointments',
      value: stats.upcomingAppointments,
      icon: CalendarIcon
    },
    {
      title: 'Total Revenue',
      value: `${stats.totalRevenue.toLocaleString()}`,
      icon: CurrencyDollarIcon
    }
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map(card => (
          <Card
            key={card.title}
            title={card.title}
            value={card.value}
            icon={card.icon}
          />
        ))}
      </div>

      <div className="mt-8">
        <AppointmentCalendar appointments={appointments} />
      </div>
    </div>
  );
}
