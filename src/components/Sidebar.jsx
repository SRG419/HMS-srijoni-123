'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HomeIcon,
  UserGroupIcon,
  UserIcon as UserMdIcon,
  CalendarIcon,
  CreditCardIcon,
  Cog6ToothIcon as CogIcon,
  DocumentTextIcon,
  ClipboardDocumentIcon,
  ReceiptRefundIcon,
  DocumentChartBarIcon
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
  { name: 'Patients', href: '/patients', icon: UserGroupIcon },
  { name: 'Doctors', href: '/doctors', icon: UserMdIcon },
  { name: 'Appointments', href: '/appointments', icon: CalendarIcon },
  { name: 'Biochemistry', href: '/biochemistry', icon: DocumentChartBarIcon },
  { name: 'Pregnancy', href: '/pregnancy', icon: DocumentChartBarIcon },
  { name: 'Billing', href: '/billing', icon: CreditCardIcon },
  { name: 'Discharge Bill', href: '/discharge-bill', icon: ReceiptRefundIcon },
  { name: 'Bed Master', href: '/bed-master', icon: DocumentChartBarIcon },
  { name: 'OT Booking', href: '/ot-booking', icon: DocumentChartBarIcon },
  { name: 'Histopathology', href: '/histopathology', icon: DocumentChartBarIcon },
  { name: 'USG', href: '/usg', icon: DocumentChartBarIcon },
  { name: 'Clinical Pathology', href: '/clinical-pathology', icon: DocumentChartBarIcon },
  { name: 'Microbiology', href: '/microbiology', icon: DocumentChartBarIcon },
  { name: 'Hormone Report 1', href: '/hormone-report-1', icon: DocumentChartBarIcon },
  { name: 'Hormone Report 2', href: '/hormone-report-2', icon: DocumentChartBarIcon },
  { name: 'X-Ray', href: '/xray', icon: DocumentChartBarIcon },
  { name: 'Blood Examination', href: '/blood-examination', icon: DocumentChartBarIcon },
  { name: 'Echocardiography', href: '/echocardiography', icon: DocumentChartBarIcon },
  { name: 'Haematology', href: '/haematology', icon: DocumentChartBarIcon },
  { name: 'Other Report', href: '/other-report', icon: DocumentChartBarIcon },
  { name: 'Semen Analysis', href: '/semen-analysis', icon: DocumentChartBarIcon },
  { name: 'Fluid Report', href: '/fluid-report', icon: DocumentChartBarIcon },
  { name: 'Lower Abdomen Male', href: '/lower-abdomen-male', icon: DocumentChartBarIcon },
  { name: 'Whole Abdomen Male', href: '/whole-abdomen-male', icon: DocumentChartBarIcon },
  { name: 'Birth Certificate', href: '/birth-certificate', icon: DocumentTextIcon },
  { name: 'Death Certificate', href: '/death-certificate', icon: ClipboardDocumentIcon },
  { name: 'Kitchen', href: '/kitchen', icon: DocumentChartBarIcon },
  { name: 'Settings', href: '/settings', icon: CogIcon },
];

const Sidebar = ({ isOpen }) => {
  const pathname = usePathname();

  return (
    <aside
      className={`
        fixed top-16 bottom-0 lg:left-0 w-64 bg-white dark:bg-gray-800 border-r dark:border-gray-700
        transition-transform duration-300 ease-in-out z-20
        ${isOpen ? 'left-0' : '-left-64'}
      `}
    >
      <nav className="h-full overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`
                    flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium
                    ${isActive
                      ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                      : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                    }
                  `}
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;