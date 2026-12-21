import AuthSplitLayout from '../../components/auth/AuthSplitLayout';
import Button from '../../components/ui/Button';
import Reveal from '../../components/ui/Reveal';

const ROLE_LABELS = {
  student: 'Student',
  teacher: 'Teacher',
  staff: 'Administrative Staff',
};

const STEPS = [
  { label: 'Registration submitted', state: 'done' },
  { label: 'Admin verification', state: 'current' },
  { label: 'Access granted', state: 'todo' },
];

function StepMarker({ state }) {
  if (state === 'done') {
    return (
      <span className="auth-pop flex h-6 w-6 items-center justify-center rounded-full bg-[#1D4ED8] text-white">
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </span>
    );
  }
  if (state === 'current') {
    return (
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="auth-ping absolute inset-0 rounded-full bg-[#60A5FA]" />
        <span className="relative h-3 w-3 rounded-full bg-[#1D4ED8] ring-4 ring-[#BFD3FA]" />
      </span>
    );
  }
  return <span className="h-3 w-3 rounded-full border-2 border-slate-500 bg-white" />;
}

export default function PendingPage({ user, onBackToLogin }) {
  const roleLabel = ROLE_LABELS[user?.role] || 'Member';

  const details = [
    ['Full Name', user?.fullName || '—'],
    ['Email', user?.email || '—'],
    ['Role', roleLabel, true],
    ['Role Detail', user?.roleDetail || '—'],
  ];

  return (
    <AuthSplitLayout
      title="You're almost in!"
      subtitle="Your registration was submitted successfully and is waiting for admin verification."
      eyebrow="Account pending review"
      enter="right"
      mood="cheer"
    >
      <div className="space-y-5">
        <Reveal delay={60}>
          <div
            role="status"
            className="flex items-center gap-3 rounded-2xl bg-[#EAF1FF] p-4 ring-1 ring-[#BFD3FA]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1D4ED8] text-white">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-[#0F1F5C]">Status: Pending Approval</p>
              <p className="text-xs font-medium text-[#1E3A8A]">
                You will be able to sign in once the platform administrator verifies your details.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ol
            className="space-y-3 rounded-2xl border border-[#DBE5F7] bg-white p-4"
            aria-label="Approval progress"
          >
            {STEPS.map((step) => (
              <li
                key={step.label}
                aria-current={step.state === 'current' ? 'step' : undefined}
                className="flex items-center gap-3 text-sm"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                  <StepMarker state={step.state} />
                </span>
                <span
                  className={
                    step.state === 'todo'
                      ? 'text-slate-600'
                      : step.state === 'current'
                        ? 'font-bold text-[#0F1F5C]'
                        : 'font-semibold text-[#1E3A8A]'
                  }
                >
                  {step.label}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={180}>
          <dl className="space-y-2.5 rounded-2xl bg-[#F4F8FF] p-4 text-sm ring-1 ring-[#DBE5F7]">
            {details.map(([term, value, highlight]) => (
              <div key={term} className="flex justify-between gap-4">
                <dt className="text-slate-700">{term}</dt>
                <dd
                  className={`min-w-0 truncate text-right font-semibold ${
                    highlight ? 'text-[#1D4ED8]' : 'text-[#0F1F5C]'
                  }`}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={240}>
          <Button onClick={onBackToLogin}>Back to Sign In</Button>
        </Reveal>
      </div>
    </AuthSplitLayout>
  );
}