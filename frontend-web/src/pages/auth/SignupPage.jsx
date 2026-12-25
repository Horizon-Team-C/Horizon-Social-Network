import { Fragment, useState } from 'react';
import AuthSplitLayout from '../../components/auth/AuthSplitLayout';
import RolePicker from '../../components/auth/RolePicker';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { CheckIcon, LockIcon, MailIcon, UserIcon } from '../../components/ui/icons';

const ALLOWED_DOMAIN = '@horizon-university.tn';
const ROLE_LABELS = { student: 'Student', teacher: 'Teacher', staff: 'Admin Staff' };
const STEP_TITLES = { 1: 'Your details', 2: 'Secure your account' };
const PASSWORD_FIELDS = ['signup-password', 'signup-confirm'];

// Single source of truth for field rules, used on blur and on submit.
const validators = {
  fullName: (value) => (value.trim() ? '' : 'Please enter your full name.'),
  email: (value) => {
    const normalized = value.trim().toLowerCase();
    if (!normalized) return 'Official school email is required.';
    if (!normalized.endsWith(ALLOWED_DOMAIN) || normalized.length <= ALLOWED_DOMAIN.length) {
      return `Use your official ${ALLOWED_DOMAIN} email. Personal emails are rejected.`;
    }
    return '';
  },
  roleDetail: (value) =>
    value.trim() ? '' : 'Please fill in this role detail for admin verification.',
  password: (value) => (value.length >= 8 ? '' : 'Password must be at least 8 characters.'),
};

// Visual hint only: it never blocks submit (the 8-character rule above is the real check).
const STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const STRENGTH_COLORS = ['', 'bg-[#93B4F5]', 'bg-[#60A5FA]', 'bg-[#2563EB]', 'bg-[#1D4ED8]'];

function passwordScore(value) {
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value) || value.length >= 12) score += 1;
  return score;
}

const focusLater = (id) => requestAnimationFrame(() => document.getElementById(id)?.focus());

export default function SignupPage({ onSwitchToLogin, onSignupSuccess }) {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState('forward');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('student');
  const [roleDetail, setRoleDetail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [focusField, setFocusField] = useState('');
  const [peeking, setPeeking] = useState(false);

  // Hoot's mood (decorative)
  const hasErrors = Object.keys(errors).length > 0;
  const mood = PASSWORD_FIELDS.includes(focusField)
    ? peeking ? 'peek' : 'hide'
    : hasErrors ? 'oops'
    : focusField ? 'watch'
    : 'idle';

  const score = passwordScore(password);

  const clearError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const setFieldError = (field, message) => {
    setErrors((prev) => {
      if (message) return prev[field] === message ? prev : { ...prev, [field]: message };
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  // Inline validation on blur. Empty fields are left for submit so tabbing through isn't noisy.
  const validateOnBlur = (field, value) => {
    if (!value) return;
    setFieldError(field, validators[field](value));
  };

  const goTo = (nextStep, focusId) => {
    setDirection(nextStep > step ? 'forward' : 'back');
    setPeeking(false);
    setStep(nextStep);
    focusLater(focusId);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (step === 1) {
      const nameError = validators.fullName(fullName);
      if (nameError) nextErrors.fullName = nameError;

      const emailError = validators.email(email);
      if (emailError) nextErrors.email = emailError;

      const detailError = validators.roleDetail(roleDetail);
      if (detailError) nextErrors.roleDetail = detailError;

      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        return;
      }
      setErrors({});
      goTo(2, 'signup-password');
      return;
    }

    const passwordError = validators.password(password);
    if (passwordError) nextErrors.password = passwordError;

    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!acceptedTerms) {
      nextErrors.terms = 'Please accept the platform guidelines to continue.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSignupSuccess({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      role,
      roleDetail: roleDetail.trim(),
    });
  };

  const stepAnimation = direction === 'forward' ? 'auth-step-forward' : 'auth-step-back';

  return (
    <AuthSplitLayout
      title="Join your campus community"
      subtitle="Create your Horizon account with your official school email. Accounts are verified by the admin."
      enter="right"
      compact
      mood={mood}
    >
      {/* Progress stepper */}
      <div className="mb-4" role="group" aria-label={`Step ${step} of 2`}>
        <div className="flex items-center gap-2">
          {[1, 2].map((n) => (
            <Fragment key={n}>
              <div className="flex items-center gap-2" aria-current={n === step ? 'step' : undefined}>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 motion-reduce:transition-none ${
                    n < step
                      ? 'bg-[#EAF1FF] text-[#1D4ED8] ring-1 ring-[#93B4F5]'
                      : n === step
                        ? 'bg-[#1D4ED8] text-white ring-4 ring-[#BFD3FA]'
                        : 'bg-white text-slate-600 ring-1 ring-[#DBE5F7]'
                  }`}
                >
                  {n < step ? <CheckIcon className="h-3.5 w-3.5" /> : n}
                </span>
                <span
                  className={`text-xs font-bold ${
                    n === step ? 'text-[#0F1F5C]' : 'hidden text-slate-600 sm:inline'
                  }`}
                >
                  {STEP_TITLES[n]}
                </span>
              </div>
              {n === 1 && (
                <span className="relative h-0.5 min-w-4 flex-1 rounded bg-[#DBE5F7]" aria-hidden="true">
                  <span
                    className={`absolute inset-y-0 left-0 rounded bg-[#1D4ED8] transition-[width] duration-500 motion-reduce:transition-none ${
                      step > 1 ? 'w-full' : 'w-0'
                    }`}
                  />
                </span>
              )}
            </Fragment>
          ))}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        onFocus={(e) => setFocusField(e.target.closest?.('[data-field]')?.dataset.field ?? '')}
        onBlur={() => setFocusField('')}
        noValidate
      >
        {step === 1 ? (
          <div key="step-1" className={`space-y-3 ${stepAnimation}`}>
            <Input
              id="signup-name"
              label="Full Name"
              placeholder="Enter your full name"
              autoComplete="name"
              icon={<UserIcon />}
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                clearError('fullName');
              }}
              onBlur={(e) => validateOnBlur('fullName', e.target.value)}
              error={errors.fullName}
            />

            <Input
              id="signup-email"
              label="Official School Email"
              type="email"
              placeholder={`you${ALLOWED_DOMAIN}`}
              autoComplete="email"
              icon={<MailIcon />}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearError('email');
              }}
              onBlur={(e) => validateOnBlur('email', e.target.value)}
              error={errors.email}
            />

            <RolePicker
              role={role}
              onRoleChange={(newRole) => {
                setRole(newRole);
                setRoleDetail('');
                clearError('roleDetail');
              }}
              roleDetail={roleDetail}
              onRoleDetailChange={(value) => {
                setRoleDetail(value);
                clearError('roleDetail');
              }}
              error={errors.roleDetail}
            />

            <Button type="submit" className="gap-2">
              Continue
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </div>
        ) : (
          <div key="step-2" className={`space-y-3 ${stepAnimation}`}>
            <p className="rounded-xl bg-[#EAF1FF] px-3 py-2 text-xs text-[#1E3A8A] ring-1 ring-[#BFD3FA]">
              Signing up as <strong className="text-[#0F1F5C]">{email.trim().toLowerCase()}</strong>{' '}
              &middot; {ROLE_LABELS[role]}
            </p>

            <div className="grid items-start gap-3 sm:grid-cols-2">
              <Input
                id="signup-password"
                label="Password"
                type="password"
                placeholder="Min. 8 characters"
                autoComplete="new-password"
                icon={<LockIcon />}
                onVisibilityChange={setPeeking}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearError('password');
                }}
                onBlur={(e) => validateOnBlur('password', e.target.value)}
                error={errors.password}
              />

              <Input
                id="signup-confirm"
                label="Confirm Password"
                type="password"
                placeholder="Repeat password"
                autoComplete="new-password"
                icon={<LockIcon />}
                onVisibilityChange={setPeeking}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  clearError('confirmPassword');
                }}
                onBlur={(e) => {
                  if (e.target.value && e.target.value !== password) {
                    setFieldError('confirmPassword', 'Passwords do not match.');
                  }
                }}
                error={errors.confirmPassword}
              />
            </div>

            {/* Strength hint (visual only) */}
            {password && (
              <div className="auth-fade-up space-y-1.5" aria-live="polite">
                <div className="flex gap-1.5" aria-hidden="true">
                  {[1, 2, 3, 4].map((n) => (
                    <span
                      key={n}
                      className={`h-1.5 flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none ${
                        n <= score ? STRENGTH_COLORS[score] : 'bg-[#DBE5F7]'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-slate-700">
                  Password strength: <strong className="text-[#0F1F5C]">{STRENGTH_LABELS[score] || 'Too short'}</strong>
                  {score < 4 && ' · try mixing cases, numbers and symbols'}
                </p>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-[#F4F8FF] p-3 text-xs leading-relaxed text-slate-800 ring-1 ring-[#DBE5F7]">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  aria-invalid={errors.terms ? true : undefined}
                  aria-describedby={errors.terms ? 'signup-terms-error' : undefined}
                  onChange={(e) => {
                    setAcceptedTerms(e.target.checked);
                    clearError('terms');
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-400 accent-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                />
                <span>
                  I agree to the Horizon community guidelines and understand my
                  profile requires admin approval before login.
                </span>
              </label>
              {errors.terms && (
                <p
                  id="signup-terms-error"
                  role="alert"
                  className="ui-error-in flex items-start gap-1.5 text-xs font-medium text-red-700"
                >
                  <svg className="mt-px h-3.5 w-3.5 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9 6a1 1 0 112 0v4a1 1 0 11-2 0V6zm1 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                  </svg>
                  <span>{errors.terms}</span>
                </p>
              )}
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                fullWidth={false}
                className="px-5"
                onClick={() => goTo(1, 'signup-name')}
              >
                Back
              </Button>
              <Button type="submit" fullWidth={false} className="flex-1">
                Sign Up
              </Button>
            </div>
          </div>
        )}

        <p className="pt-3 text-center text-sm text-slate-700">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="rounded font-bold text-[#1D4ED8] underline-offset-4 transition-colors hover:text-[#1E3A8A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 cursor-pointer"
          >
            Log in
          </button>
        </p>
      </form>
    </AuthSplitLayout>
  );
}