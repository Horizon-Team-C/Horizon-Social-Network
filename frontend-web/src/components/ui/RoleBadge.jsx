import { ROLE_LABELS } from '../../data/users';

const STYLES = {
  student: 'bg-[#EAF1FF] text-[#1D4ED8]',
  teacher: 'bg-[#1D4ED8] text-white',
  staff: 'bg-white text-[#0F1F5C] ring-1 ring-[#0F1F5C]',
};

export default function RoleBadge({ role, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-bold ${
        STYLES[role] || STYLES.student
      } ${className}`}
    >
      {ROLE_LABELS[role] || 'Member'}
    </span>
  );
}