import { useRef } from 'react';
import Input from '../ui/Input';
import { BookIcon, BriefcaseIcon, CapIcon, CheckIcon } from '../ui/icons';
import './auth-motion.css';

const ROLE_OPTIONS = [
  {
    value: 'student',
    label: 'Student',
    icon: BookIcon,
    detailLabel: 'Academic Major',
    placeholder: 'e.g. Software Engineering',
  },
  {
    value: 'teacher',
    label: 'Teacher',
    icon: CapIcon,
    detailLabel: 'Teaching Specialty',
    placeholder: 'e.g. Cloud & DevOps',
  },
  {
    value: 'staff',
    label: 'Admin Staff',
    icon: BriefcaseIcon,
    detailLabel: 'Administrative Role',
    placeholder: 'e.g. Student Affairs',
  },
];

export default function RolePicker({
  role,
  onRoleChange,
  roleDetail,
  onRoleDetailChange,
  error = '',
}) {
  const optionRefs = useRef([]);
  const activeIndex = Math.max(
    0,
    ROLE_OPTIONS.findIndex((item) => item.value === role),
  );
  const selected = ROLE_OPTIONS[activeIndex];

  // Radio-group keyboard behaviour: arrows move + select, Home/End jump.
  const handleKeyDown = (e) => {
    const last = ROLE_OPTIONS.length - 1;
    let nextIndex = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIndex = activeIndex === last ? 0 : activeIndex + 1;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIndex = activeIndex === 0 ? last : activeIndex - 1;
    if (e.key === 'Home') nextIndex = 0;
    if (e.key === 'End') nextIndex = last;
    if (nextIndex === null) return;
    e.preventDefault();
    onRoleChange(ROLE_OPTIONS[nextIndex].value);
    optionRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <span id="role-picker-label" className="block text-sm font-semibold text-[#1E3A8A]">
          Community Role
        </span>

        {/* Three icon tiles. The selected tile gets a blue frame and a check badge. */}
        <div
          role="radiogroup"
          aria-labelledby="role-picker-label"
          onKeyDown={handleKeyDown}
          className="grid grid-cols-3 gap-2"
        >
          {ROLE_OPTIONS.map((option, i) => {
            const isActive = option.value === role;
            const Icon = option.icon;
            return (
              <button
                key={option.value}
                ref={(el) => {
                  optionRefs.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onRoleChange(option.value)}
                className={`ui-press relative flex flex-col items-center gap-1.5 rounded-xl border-2 px-1.5 py-2.5 text-center text-xs font-bold leading-tight cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 sm:text-[13px] ${
                  isActive
                    ? 'border-[#1D4ED8] bg-[#EAF1FF] text-[#1D4ED8]'
                    : 'border-[#DBE5F7] bg-white text-slate-700 hover:border-[#93B4F5] hover:bg-[#F4F8FF]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="auth-pop absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#1D4ED8] text-white ring-2 ring-white"
                  >
                    <CheckIcon className="h-3 w-3" />
                  </span>
                )}
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-200 motion-reduce:transition-none ${
                    isActive ? 'bg-[#1D4ED8] text-white' : 'bg-[#EAF1FF] text-[#1E3A8A]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Re-keyed on role so the detail field fades in when the role changes */}
      <div key={selected.value} className="auth-fade-up">
        <Input
          id="roleDetail"
          label={selected.detailLabel}
          placeholder={selected.placeholder}
          icon={<BookIcon />}
          value={roleDetail}
          onChange={(e) => onRoleDetailChange(e.target.value)}
          error={error}
        />
      </div>
    </div>
  );
}