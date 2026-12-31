import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRightLeft, Bell, BookOpen, CalendarClock, CalendarDays,
  CalendarOff, CalendarPlus, Check, ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck, Clock,
  Database, FileCheck2, FileClock, FileText, Gift, Headset, LayoutDashboard, LayoutGrid,
  KeyRound, LoaderCircle, LogOut, Mail, Megaphone, Menu, Plane, Route, Search,
  ArrowDown, ArrowUp, Building2, Pencil, Settings, ShieldCheck, TrendingUp, UserPlus, X,
  UserCheck, UserRound, Users, Wrench, Eye, EyeOff, RotateCcw, ShieldAlert, TriangleAlert,
} from 'lucide-react';
import logoUrl from './peopledesk-logo.svg';

const I = ({ icon: Icon, size = 18 }) => <Icon size={size} strokeWidth={1.75} aria-hidden="true" style={{ flex: 'none' }} />;

const MY_WORK = [
  ['Dashboard', LayoutGrid], ['Approval', ClipboardCheck, 7], ['Apply for Leave', CalendarPlus],
  ['Movement', Route], ['Service Request', Wrench], ['Employee Benefits', Gift],
];
const MODULES = [
  ['Employee Management', Users], ['Administration', Settings], ['Employee Self Service', UserRound],
  ['Performance', TrendingUp], ['IBOS ERP', Database], ['Google Admin Manager', ShieldCheck],
  ['Communication Template', Mail], ['Akij Air', Plane], ['Handover Takeover', ArrowRightLeft],
  ['Policy Checker', FileCheck2],
];
const ALL_NAV = [...MY_WORK, ...MODULES].map(([label]) => label);

const DEC_STATUS = {1:'Present',2:'Present',3:'Present',4:'Offday',5:'Present',6:'Present',7:'Late',8:'Present',9:'Present',10:'Present',11:'Offday',12:'Present',13:'Absent',14:'Late',15:'Present',16:'Present',17:'Movement',18:'Offday',19:'Present',20:'Present',21:'Late',22:'Leave',23:'Present',24:'Present',25:'Offday',26:'Absent',27:'Present',28:'Late',29:'Present',30:'Present',31:'Present'};
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const APPLICATIONS = [
  ['Casual Leave', '28 Dec 2026', 'Pending'], ['Movement Request', '22 Dec 2026', 'Approved'],
  ['Service Request', '18 Dec 2026', 'Approved'], ['Attendance Correction', '10 Dec 2026', 'Approved'],
  ['Leave Correction', '02 Dec 2026', 'Approved'],
];
const POLICIES = ['Leave Policy', 'Attendance Policy', 'Code of Conduct', 'IT Usage Policy', 'Travel Policy'];
const NOTICES = {
  2026: [['Holiday Notice', '31 Dec 2026', true], ['Meal Booking Reminder', '30 Dec 2026', true], ['Employee Benefits Offers', '28 Dec 2026'], ['Office Timing Update', '20 Dec 2026'], ['Year-End Closing Notice', '15 Dec 2026']],
  2025: [['Holiday Notice', '25 Dec 2025'], ['Office Timing Update', '10 Dec 2025'], ['Employee Benefits Offers', '02 Dec 2025']],
};

const container = { hidden: {}, show: { transition: { staggerChildren: 0.03 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.18, ease: [0.2, 0, 0, 1] } } };

function Seg({ options, value, onChange }) {
  const layoutId = useId();
  return (
    <div className="seg" role="tablist">
      {options.map((o) => (
        <button key={o} type="button" role="tab" aria-selected={value === o}
          className={value === o ? 'on' : ''} onClick={() => onChange(o)}>
          {value === o && (
            <motion.span className="seg-pill" layoutId={layoutId}
              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }} />
          )}
          <span className="seg-label">{o}</span>
        </button>
      ))}
    </div>
  );
}

function HoldToReject({ onReject }) {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const frame = useRef(null);
  const started = useRef(0);
  const done = useRef(false);
  const stop = () => {
    cancelAnimationFrame(frame.current);
    if (!done.current) setProgress(0);
  };
  const start = () => {
    if (done.current) return;
    if (reduceMotion) { done.current = true; setProgress(1); onReject(); return; }
    started.current = performance.now();
    const tick = (now) => {
      const next = Math.min(1, (now - started.current) / 600);
      setProgress(next);
      if (next >= 1) { done.current = true; onReject(); return; }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return (
    <button type="button" className="btn hold-btn" aria-label="Hold to reject"
      onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
      onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); start(); } }}
      onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') stop(); }}
      onClick={(e) => e.preventDefault()}>
      <span className="hold-fill" style={{ transform: `scaleX(${progress})` }} />
      <span className="hold-label">Hold to reject</span>
    </button>
  );
}


const SBUS = ['Akij Resource', 'Akij Ispat', 'Akij Cement', 'Akij Essential', 'Akij Agro Feed'];
const EMPLOYEES = [
  { enroll: '540112', code: 'AR-0112', name: 'Rahim Uddin', type: 'Permanent', login: 'rahim.uddin', mobile: '017XX-XXX112', status: 'Active', sbu: 'Akij Resource', dept: 'Information Technology', role: 'Senior Officer', roles: ['ESS User', 'IT Support Viewer'] },
  { enroll: '540218', code: 'AR-0218', name: 'Fatema Khatun', type: 'Permanent', login: 'fatema.khatun', mobile: '018XX-XXX218', status: 'Active', sbu: 'Akij Resource', dept: 'Human Resources', role: 'Officer', roles: ['ESS User', 'HR Viewer'] },
  { enroll: '541305', code: 'AI-1305', name: 'Tanvir Hasan', type: 'Permanent', login: 'tanvir.hasan', mobile: '019XX-XXX305', status: 'Active', sbu: 'Akij Ispat', dept: 'Production', role: 'Assistant Manager', roles: ['ESS User', 'Approver'] },
  { enroll: '541476', code: 'AI-1476', name: 'Sharmin Akter', type: 'Contractual', login: 'sharmin.akter', mobile: '016XX-XXX476', status: 'Inactive', sbu: 'Akij Ispat', dept: 'Quality Control', role: 'Executive', roles: ['ESS User'] },
  { enroll: '542090', code: 'AC-2090', name: 'Mahmudul Karim', type: 'Permanent', login: 'mahmudul.karim', mobile: '017XX-XXX090', status: 'Active', sbu: 'Akij Cement', dept: 'Sales', role: 'Manager', roles: ['ESS User', 'Approver', 'Report Viewer'] },
  { enroll: '542233', code: 'AC-2233', name: 'Nusrat Jahan', type: 'Permanent', login: 'nusrat.jahan', mobile: '018XX-XXX233', status: 'Active', sbu: 'Akij Cement', dept: 'Finance', role: 'Senior Executive', roles: ['ESS User', 'Finance Viewer'] },
  { enroll: '543517', code: 'AE-3517', name: 'Ariful Islam', type: 'Permanent', login: 'ariful.islam', mobile: '019XX-XXX517', status: 'Active', sbu: 'Akij Essential', dept: 'Supply Chain', role: 'Officer', roles: ['ESS User'] },
  { enroll: '543642', code: 'AE-3642', name: 'Sadia Rahman', type: 'Probation', login: 'sadia.rahman', mobile: '015XX-XXX642', status: 'Active', sbu: 'Akij Essential', dept: 'Marketing', role: 'Executive', roles: ['ESS User'] },
  { enroll: '544801', code: 'AF-4801', name: 'Jahidul Alam', type: 'Permanent', login: 'jahidul.alam', mobile: '017XX-XXX801', status: 'Inactive', sbu: 'Akij Agro Feed', dept: 'Operations', role: 'Supervisor', roles: ['ESS User'] },
  { enroll: '544956', code: 'AF-4956', name: 'Mitu Rani Das', type: 'Permanent', login: 'mitu.das', mobile: '018XX-XXX956', status: 'Active', sbu: 'Akij Agro Feed', dept: 'Accounts', role: 'Senior Officer', roles: ['ESS User', 'Report Viewer'] },
  { enroll: '545120', code: 'AR-5120', name: 'Kamrul Hasan', type: 'Contractual', login: 'kamrul.hasan', mobile: '016XX-XXX120', status: 'Active', sbu: 'Akij Resource', dept: 'Administration', role: 'Executive', roles: ['ESS User', 'Admin Viewer'] },
  { enroll: '545388', code: 'AI-5388', name: 'Roksana Parvin', type: 'Permanent', login: 'roksana.parvin', mobile: '019XX-XXX388', status: 'Active', sbu: 'Akij Ispat', dept: 'Maintenance', role: 'Engineer', roles: ['ESS User'] },
  { enroll: '545604', code: 'AC-5604', name: 'Sohel Rana', type: 'Probation', login: 'sohel.rana', mobile: '015XX-XXX604', status: 'Inactive', sbu: 'Akij Cement', dept: 'Logistics', role: 'Officer', roles: ['ESS User'] },
  { enroll: '545777', code: 'AE-5777', name: 'Farhana Islam', type: 'Permanent', login: 'farhana.islam', mobile: '017XX-XXX777', status: 'Active', sbu: 'Akij Essential', dept: 'Customer Care', role: 'Team Lead', roles: ['ESS User', 'Approver'] },
];
const initials = (name) => name.split(' ').map((w) => w[0]).slice(0, 2).join('');


const SBU_DIRECTORY = ['Akij Resource','Akij Ispat','Akij Cement','Akij Essential','Akij Agro Feed','Akij Automobile','Akij Light Engineering','Akij Poly Fiber','Akij Readymix','Magnum Steel','Akij Air','Akij Ceramics','Akij Food and Beverage','Akij Jute Mills','Akij Particle Board','Akij Textile','Akij Glass','Akij Shipping','Akij Logistics','Akij Healthcare','Akij Education','Akij Housing','Akij Energy','Akij Plastics'];

function SbuCombobox({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlight, setHighlight] = useState(0);
  const [recent, setRecent] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pd-recent-sbus') || '[]').filter((s) => SBU_DIRECTORY.includes(s)).slice(0, 3); }
    catch { return []; }
  });
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const q = query.trim().toLowerCase();
  const options = useMemo(() => {
    if (q) {
      const hits = SBU_DIRECTORY.filter((s) => s.toLowerCase().includes(q));
      return [...('all sbus'.includes(q) ? [{ label: 'All SBUs', group: 'Scope' }] : []),
        ...hits.map((label) => ({ label, group: 'SBUs' }))];
    }
    return [{ label: 'All SBUs', group: 'Scope' },
      ...recent.map((label) => ({ label, group: 'Recent' })),
      ...SBU_DIRECTORY.filter((s) => !recent.includes(s)).map((label) => ({ label, group: 'All SBUs A-Z' }))];
  }, [q, recent]);
  useEffect(() => { setHighlight(0); }, [query, open]);
  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => { if (!rootRef.current?.contains(e.target)) { setOpen(false); setQuery(''); } };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);
  const choose = (label) => {
    onChange(label);
    if (label !== 'All SBUs') {
      const next = [label, ...recent.filter((s) => s !== label)].slice(0, 3);
      setRecent(next);
      try { localStorage.setItem('pd-recent-sbus', JSON.stringify(next)); } catch { /* private mode */ }
    }
    setOpen(false); setQuery('');
  };
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setHighlight((i) => Math.min(options.length - 1, i + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHighlight((i) => Math.max(0, i - 1)); }
    else if (e.key === 'Enter') { e.preventDefault(); if (options[highlight]) choose(options[highlight].label); }
    else if (e.key === 'Escape') { setOpen(false); setQuery(''); }
  };
  let lastGroup = '';
  return (
    <div className="sbu-combo" ref={rootRef}>
      <button type="button" className="sbu-combo-btn" aria-haspopup="listbox" aria-expanded={open}
        onClick={() => setOpen(!open)}>
        <I icon={Building2} size={15} />
        <span>{value === 'All SBUs' ? 'All SBUs (optional)' : value}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.16 }} className="sbu-chev">
          <I icon={ChevronDown} size={16} />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="sbu-panel" role="listbox" aria-label="Filter by SBU"
            initial={{ opacity: 0, y: -4, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }} transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
            style={{ transformOrigin: 'top left' }}>
            <label className="sbu-search">
              <I icon={Search} size={16} />
              <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={onKey}
                placeholder="Type to shorten the SBU list" aria-label="Search SBUs" />
              {query && <button type="button" className="iconbtn" aria-label="Clear SBU search" onClick={() => setQuery('')}><I icon={X} size={14} /></button>}
            </label>
            <div className="sbu-options">
              {options.length === 0 && <div className="sbu-empty">No SBU matches '{query}'</div>}
              {options.map((opt, i) => {
                const head = opt.group !== lastGroup ? opt.group : null;
                lastGroup = opt.group;
                return (
                  <React.Fragment key={`${opt.group}-${opt.label}`}>
                    {head && <div className="sbu-group">{head}</div>}
                    <button type="button" role="option" aria-selected={value === opt.label}
                      className={`sbu-option ${i === highlight ? 'hl' : ''} ${value === opt.label ? 'on' : ''}`}
                      onMouseEnter={() => setHighlight(i)} onClick={() => choose(opt.label)}>
                      <span>{opt.label}</span>
                      {value === opt.label && <I icon={Check} size={16} />}
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
            <div className="sbu-foot">Sample list: {SBU_DIRECTORY.length} of 72 SBUs in this prototype. Real list loads from PeopleDesk.</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const ROLE_DEFS = [
  { id: 'default', name: 'Default', desc: 'Everyone who has no special role', users: 'Sample: about 1,240 fallback users', tone: 'amber',
    warning: 'Careful: changes here affect all fallback users, including new joiners with no special role.' },
  { id: 'administration', name: 'Administration', desc: 'Full system access', users: 'Sample: 6 administrators', tone: 'red',
    warning: 'Highest risk: this role can change system settings and other people\u2019s access. Give edit access only when truly needed.' },
];
const F = (name, desc, sensitive = false) => ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, desc, sensitive });
const ROLE_MODULES = [
  { name: 'Employee Management', features: [F('Employee Profile', 'See and update employee records'), F('Attendance', 'Daily attendance and corrections'), F('Leave', 'Leave balances and applications'), F('Movement', 'Official duty movement requests')] },
  { name: 'Administration', features: [F('Users Info', 'Employee login accounts and roles', true), F('Feature Assign To Role', 'Decide what each role can see and edit', true), F('User Role Extension', 'Extend a user\u2019s role access', true), F('Common Approval Pipeline', 'Who approves what', true)] },
  { name: 'Approval', features: [F('Leave Approval', 'Approve or reject leave requests', true), F('Salary Approval', 'Approve salary changes', true), F('Movement Approval', 'Approve movement requests', true), F('Requisition Approval', 'Approve staff requisitions', true)] },
  { name: 'Employee Self Service', features: [F('My Profile', 'Own profile details'), F('My Attendance', 'Own attendance record'), F('Leave Application', 'Apply for own leave'), F('My Payslip', 'Own monthly payslip', true)] },
  { name: 'Compensation & Benefits', features: [F('Employee Salary', 'Salary assigned to each employee', true), F('Salary Generate', 'Generate monthly salary', true), F('Salary Disburse', 'Pay salary to bank accounts', true), F('Bank Advice', 'Bank payment advice file', true), F('Pay Slip', 'Employee pay slips', true), F('Employee Loan', 'Loans and settlements', true)] },
  { name: 'Performance Management System', features: [F('Evaluation Criteria', 'Appraisal criteria setup'), F('Goals and KPI', 'Goals and KPI tracking'), F('Appraisal', 'Performance appraisal forms', true)] },
  { name: 'iBOS ERP', features: [F('ERP Dashboard', 'Open iBOS ERP home'), F('ERP Reports', 'ERP report access'), F('ERP Configuration', 'ERP settings', true)] },
  { name: 'Google Admin Manager', features: [F('Admin Chat', 'Chat with Google admin support'), F('Account Requests', 'Request Google accounts'), F('Access Review', 'Review account access', true)] },
  { name: 'Communication Template', features: [F('Template Finder', 'Find ready-made message formats'), F('Create Template', 'Create new templates'), F('Edit Template', 'Change existing templates')] },
  { name: 'Handover Takeover', features: [F('Handover Request', 'Hand over work to another employee'), F('Takeover Approval', 'Accept handed-over work', true), F('Handover History', 'Past handover records')] },
  { name: 'Policy Checker', features: [F('Check Policy', 'Check rules before acting'), F('Policy Library', 'Company policy documents'), F('Policy Settings', 'Change checker rules', true)] },
];
const ALL_FEATURES = ROLE_MODULES.flatMap((m) => m.features.map((f) => ({ ...f, module: m.name })));
const permOf = (level, hidden = false) => ({ level, hidden });
function initialPerms() {
  const blank = () => Object.fromEntries(ALL_FEATURES.map((f) => [f.id, permOf('none')]));
  const def = blank(); const adm = blank();
  ['my-profile', 'my-attendance'].forEach((id) => { def[id] = permOf('view'); });
  def['leave-application'] = permOf('edit'); def['my-payslip'] = permOf('view');
  def['check-policy'] = permOf('view'); def['policy-library'] = permOf('view');
  ALL_FEATURES.forEach((f) => { adm[f.id] = permOf('edit'); });
  adm['salary-disburse'] = permOf('view');
  return { default: def, administration: adm };
}
const LEVEL_LABEL = { none: 'No access', view: 'View only', edit: 'View + Edit' };

function PermSeg({ feature, value, disabled, onChange }) {
  const layoutId = useId();
  return (
    <div className="perm-seg" role="radiogroup" aria-label={`Permission for ${feature.name}`}>
      {['none', 'view', 'edit'].map((lvl) => (
        <button key={lvl} type="button" role="radio" aria-checked={value === lvl} disabled={disabled}
          className={`${value === lvl ? 'on' : ''} ${lvl === 'edit' && feature.sensitive ? 'risky' : ''}`}
          onClick={() => onChange(lvl)}>
          {value === lvl && <motion.span className="seg-pill" layoutId={layoutId} transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }} />}
          <span className="seg-label">{LEVEL_LABEL[lvl]}</span>
        </button>
      ))}
    </div>
  );
}

function HoldConfirm({ label, onConfirm }) {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const frame = useRef(null); const started = useRef(0); const done = useRef(false);
  const stop = () => { cancelAnimationFrame(frame.current); if (!done.current) setProgress(0); };
  const start = () => {
    if (done.current) return;
    if (reduceMotion) { done.current = true; setProgress(1); onConfirm(); return; }
    started.current = performance.now();
    const tick = (now) => {
      const next = Math.min(1, (now - started.current) / 600);
      setProgress(next);
      if (next >= 1) { done.current = true; onConfirm(); return; }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return (
    <button type="button" className="btn hold-btn danger" aria-label={`${label}, press and hold to confirm`}
      onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
      onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); start(); } }}
      onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') stop(); }}
      onClick={(e) => e.preventDefault()}>
      <span className="hold-fill" style={{ transform: `scaleX(${progress})` }} />
      <span className="hold-label">{label} (hold)</span>
    </button>
  );
}

function ModuleCombobox({ value, onChange, disabled }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef(null); const inputRef = useRef(null);
  const hits = ROLE_MODULES.filter((m) => m.name.toLowerCase().includes(query.trim().toLowerCase()));
  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => { if (!rootRef.current?.contains(e.target)) { setOpen(false); setQuery(''); } };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);
  return (
    <div className="sbu-combo module-combo" ref={rootRef}>
      <button type="button" className="sbu-combo-btn module-combo-btn" disabled={disabled} aria-haspopup="listbox" aria-expanded={open}
        onClick={() => setOpen(!open)}>
        <I icon={LayoutGrid} size={15} /><span>{value}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.16 }} className="sbu-chev"><I icon={ChevronDown} size={16} /></motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="sbu-panel" role="listbox" aria-label="Choose a module"
            initial={{ opacity: 0, y: -4, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }} style={{ transformOrigin: 'top left' }}>
            <label className="sbu-search"><I icon={Search} size={16} />
              <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Escape') { setOpen(false); setQuery(''); } if (e.key === 'Enter' && hits[0]) { onChange(hits[0].name); setOpen(false); setQuery(''); } }}
                placeholder="Type to shorten the module list" aria-label="Search modules" />
            </label>
            <div className="sbu-options">
              {hits.length === 0 && <div className="sbu-empty">No module matches '{query}'</div>}
              {hits.map((m) => (
                <button key={m.name} type="button" role="option" aria-selected={value === m.name}
                  className={`sbu-option ${value === m.name ? 'on' : ''}`}
                  onClick={() => { onChange(m.name); setOpen(false); setQuery(''); }}>
                  <span>{m.name}<small className="module-count">{m.features.length} features</small></span>
                  {value === m.name && <I icon={Check} size={16} />}
                </button>
              ))}
            </div>
            <div className="sbu-foot">11 modules. Features appear after you choose a module.</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FeatureAssignPage({ toast }) {
  const [roleId, setRoleId] = useState(null);
  const [moduleName, setModuleName] = useState('Compensation & Benefits');
  const [featureQuery, setFeatureQuery] = useState('');
  const [perms, setPerms] = useState(initialPerms);
  const [baseline, setBaseline] = useState(initialPerms);
  const [reviewing, setReviewing] = useState(false);
  const [discarding, setDiscarding] = useState(false);
  const role = ROLE_DEFS.find((r) => r.id === roleId) || null;
  const current = roleId ? perms[roleId] : null;
  const base = roleId ? baseline[roleId] : null;
  const changes = useMemo(() => {
    if (!roleId) return [];
    return ALL_FEATURES.filter((f) => {
      const a = base[f.id]; const b = current[f.id];
      return a.level !== b.level || a.hidden !== b.hidden;
    }).map((f) => ({ feature: f, from: base[f.id], to: current[f.id],
      kind: base[f.id].level === 'none' && current[f.id].level !== 'none' ? 'added'
        : base[f.id].level !== 'none' && current[f.id].level === 'none' ? 'removed' : 'changed',
      risky: f.sensitive && current[f.id].level === 'edit' && base[f.id].level !== 'edit' }));
  }, [roleId, perms, baseline]); // eslint-disable-line react-hooks/exhaustive-deps
  const dirty = changes.length > 0;
  const granted = roleId ? ALL_FEATURES.filter((f) => current[f.id].level !== 'none' && !current[f.id].hidden) : [];
  const viewCount = granted.filter((f) => current[f.id].level === 'view').length;
  const editCount = granted.filter((f) => current[f.id].level === 'edit').length;
  const hiddenCount = roleId ? ALL_FEATURES.filter((f) => current[f.id].hidden).length : 0;
  const moduleFeatures = (ROLE_MODULES.find((m) => m.name === moduleName)?.features || [])
    .filter((f) => f.name.toLowerCase().includes(featureQuery.trim().toLowerCase()));
  const setPerm = (fid, patch) => setPerms((p) => ({ ...p, [roleId]: { ...p[roleId], [fid]: { ...p[roleId][fid], ...patch } } }));
  const bulkView = () => setPerms((p) => {
    const next = { ...p[roleId] };
    moduleFeatures.forEach((f) => { next[f.id] = { ...next[f.id], level: 'view' }; });
    return { ...p, [roleId]: next };
  });
  const confirmSave = () => {
    setBaseline((b) => ({ ...b, [roleId]: JSON.parse(JSON.stringify(perms[roleId])) }));
    setReviewing(false);
    toast('Prototype: nothing was saved');
  };
  const confirmDiscard = () => {
    setPerms((p) => ({ ...p, [roleId]: JSON.parse(JSON.stringify(baseline[roleId])) }));
    setDiscarding(false);
    toast('Changes discarded');
  };
  const anyRisky = changes.some((c) => c.risky);
  const describe = (p) => `${LEVEL_LABEL[p.level]}${p.hidden ? ', hidden' : ''}`;

  return (
    <div className="fa-layout">
      <div className="fa-main">
        <motion.div className="card fa-card" variants={item} initial="hidden" animate="show">
          <div className="cardhead">
            <h2><I icon={ShieldCheck} />Feature Assign To Role{dirty && <span className="unsaved-dot" title="Unsaved changes" aria-label="Unsaved changes" />}</h2>
            <span className="spacer" />
            {dirty && <span className="fa-dirty-note">{changes.length} unsaved change{changes.length === 1 ? '' : 's'}</span>}
          </div>
          <p className="fa-intro">Decide what a role can see and edit. Nothing changes until you review and confirm. Every change is recorded in the audit log.</p>
          <h3 className="fa-step"><span>1</span>Who gets access?</h3>
          <div className="role-cards" role="radiogroup" aria-label="Choose a role">
            {ROLE_DEFS.map((r) => (
              <button key={r.id} type="button" role="radio" aria-checked={roleId === r.id}
                className={`role-card ${roleId === r.id ? 'on' : ''}`} onClick={() => setRoleId(r.id)}>
                <span className="role-card-top"><b>{r.name}</b>{roleId === r.id && <span className="role-check"><I icon={Check} size={14} /></span>}</span>
                <small>{r.desc}</small>
                <small className="role-users">{r.users}</small>
                <span className={`role-warning ${r.tone}`}><I icon={TriangleAlert} size={14} />{r.warning}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div className="card fa-card" variants={item} initial="hidden" animate="show">
          <h3 className="fa-step"><span>2</span>What can they do?</h3>
          {!role ? (
            <div className="empty-state fa-empty">
              <span className="tileicon"><I icon={ShieldAlert} size={22} /></span>
              <h3>Choose a role first</h3>
              <p>Features stay locked until you pick who gets access in step 1. This stops access being given to the wrong role by mistake.</p>
            </div>
          ) : (
            <>
              <div className="fa-controls">
                <ModuleCombobox value={moduleName} onChange={(m) => { setModuleName(m); setFeatureQuery(''); }} />
                <label className="fa-search"><I icon={Search} size={16} />
                  <input value={featureQuery} onChange={(e) => setFeatureQuery(e.target.value)}
                    placeholder="Search features in this module" aria-label="Search features" />
                  {featureQuery && <button type="button" className="iconbtn" aria-label="Clear feature search" onClick={() => setFeatureQuery('')}><I icon={X} size={14} /></button>}
                </label>
                <button type="button" className="btn fa-bulk" disabled={moduleFeatures.length === 0} onClick={bulkView}>
                  <I icon={Eye} size={15} />Set all visible to View only
                </button>
              </div>
              <p className="fa-safe-note"><I icon={ShieldCheck} size={14} />There is no bulk Edit button on purpose. Edit access is given one feature at a time.</p>
              {moduleFeatures.length === 0 ? (
                <div className="empty-state fa-empty">
                  <span className="tileicon"><I icon={Search} size={22} /></span>
                  <h3>No feature matches '{featureQuery}'</h3>
                  <p>Check the spelling, or clear the search to see every feature in {moduleName}.</p>
                  <button type="button" className="btn primary" onClick={() => setFeatureQuery('')}>Clear search</button>
                </div>
              ) : (
                <div className="feature-list">
                  {moduleFeatures.map((f) => {
                    const p = current[f.id];
                    const changed = base[f.id].level !== p.level || base[f.id].hidden !== p.hidden;
                    return (
                      <div key={f.id} className={`feature-row ${p.hidden ? 'is-hidden' : ''} ${changed ? 'is-changed' : ''}`}>
                        <div className="feature-copy">
                          <b>{f.name}{f.sensitive && <span className="sensitive-badge">Sensitive</span>}{changed && <span className="changed-badge">Changed</span>}</b>
                          <small>{f.desc}</small>
                          <label className="hide-toggle">
                            <button type="button" role="switch" aria-checked={p.hidden} aria-label={`Hide ${f.name} for ${role.name}`}
                              className={`switch ${p.hidden ? 'on' : ''}`} onClick={() => setPerm(f.id, { hidden: !p.hidden })}>
                              <motion.span className="switch-knob" layout transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }} />
                            </button>
                            <span><b>Hide this feature</b><small>Removes it from menus even if access is given. Use for features this role should never see listed.</small></span>
                          </label>
                        </div>
                        <PermSeg feature={f} value={p.level} onChange={(lvl) => setPerm(f.id, { level: lvl })} />
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>

      <motion.aside className="card fa-preview" variants={item} initial="hidden" animate="show" aria-label="Access preview">
        <h3><I icon={Eye} size={16} />Preview</h3>
        {!role ? (
          <div className="fa-preview-empty">
            <span className="tileicon"><I icon={Users} size={20} /></span>
            <p>Pick a role in step 1 and this panel shows exactly what that role will see, before anything is saved.</p>
          </div>
        ) : (
          <>
            <p className="fa-preview-title"><b>{role.name}</b> role will see:</p>
            <div className="fa-counts">
              <span><b>{viewCount}</b> View only</span>
              <span><b>{editCount}</b> View + Edit</span>
              <span><b>{hiddenCount}</b> Hidden</span>
            </div>
            <p className={`role-warning ${role.tone}`}><I icon={TriangleAlert} size={14} />{role.users}. {role.warning}</p>
            {granted.length === 0 ? (
              <p className="fa-none">No features granted. This role sees an empty menu.</p>
            ) : (
              <div className="fa-granted">
                {granted.map((f) => (
                  <div key={f.id} className="fa-granted-row">
                    <span><b>{f.name}</b><small>{f.module}</small></span>
                    <span className={`pill ${current[f.id].level === 'edit' ? (f.sensitive ? 'absent' : 'pending') : 'approved'}`}>
                      {current[f.id].level === 'edit' ? 'Edit' : 'View'}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <div className="fa-summary">
              <h4>Change summary</h4>
              {dirty ? (
                <p>{changes.filter((c) => c.kind === 'added').length} added, {changes.filter((c) => c.kind === 'removed').length} removed, {changes.filter((c) => c.kind === 'changed').length} changed. Not saved yet.</p>
              ) : <p>No changes yet. The preview matches the current saved access.</p>}
            </div>
            <div className="fa-actions">
              <button type="button" className="btn" disabled={!dirty} onClick={() => setDiscarding(true)}>
                <I icon={RotateCcw} size={15} />Discard changes
              </button>
              <button type="button" className="btn primary" disabled={!dirty} onClick={() => setReviewing(true)}>
                Review changes{dirty ? ` (${changes.length})` : ''}
              </button>
            </div>
            <p className="prototype-note">Prototype with sample data. Saving is disabled, no real access is changed.</p>
          </>
        )}
      </motion.aside>

      <AnimatePresence>
        {reviewing && role && (
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={(e) => { if (e.target === e.currentTarget) setReviewing(false); }}>
            <motion.div className="modal fa-modal" role="dialog" aria-label="Review access changes"
              initial={{ opacity: 0, y: 14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}>
              <h3>Review changes for {role.name}</h3>
              <p>{role.users}. Check every line before confirming. This list goes into the audit log with your name and time.</p>
              {anyRisky && <p className="role-warning red"><I icon={ShieldAlert} size={15} />Sensitive edit access is being granted. Press and hold the confirm button to prove this is intentional.</p>}
              <div className="fa-change-list">
                {changes.map((c) => (
                  <div key={c.feature.id} className={`fa-change-row ${c.risky ? 'risky' : ''}`}>
                    <span><b>{c.feature.name}</b>{c.feature.sensitive && <span className="sensitive-badge">Sensitive</span>}
                      <small>{c.feature.module}</small></span>
                    <span className="fa-change-arrow">{describe(c.from)} <I icon={ArrowRightLeft} size={13} /> <b>{describe(c.to)}</b></span>
                  </div>
                ))}
              </div>
              <div className="btnrow">
                <button type="button" className="btn" onClick={() => setReviewing(false)}>Go back</button>
                {anyRisky
                  ? <HoldConfirm label="Confirm sensitive changes" onConfirm={confirmSave} />
                  : <button type="button" className="btn primary" onClick={confirmSave}>Confirm changes</button>}
              </div>
            </motion.div>
          </motion.div>
        )}
        {discarding && role && (
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={(e) => { if (e.target === e.currentTarget) setDiscarding(false); }}>
            <motion.div className="modal" role="dialog" aria-label="Discard changes"
              initial={{ opacity: 0, y: 14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}>
              <h3>Discard {changes.length} unsaved change{changes.length === 1 ? '' : 's'}?</h3>
              <p>{role.name} access goes back to the last saved state. Nothing has been saved yet, so no one is affected.</p>
              <div className="btnrow">
                <button type="button" className="btn" onClick={() => setDiscarding(false)}>Keep editing</button>
                <button type="button" className="btn primary" onClick={confirmDiscard}>Discard changes</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


function AdministrationPage({ toast, onSectionChange }) {
  const [section, setSection] = useState('Users Info');
  const [query, setQuery] = useState('');
  const [sbu, setSbu] = useState('All SBUs');
  const [status, setStatus] = useState('All');
  const [sortKey, setSortKey] = useState('enroll');
  const [sortDir, setSortDir] = useState(1);
  const [pageNum, setPageNum] = useState(1);
  const [selected, setSelected] = useState(null);
  const [adding, setAdding] = useState(false);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = EMPLOYEES.filter((e) =>
      (sbu === 'All SBUs' || e.sbu === sbu) &&
      (status === 'All' || e.status === status) &&
      (!q || [e.enroll, e.name, e.mobile, e.login, e.code].join(' ').toLowerCase().includes(q)));
    return [...rows].sort((a, b) => String(a[sortKey]).localeCompare(String(b[sortKey])) * sortDir);
  }, [query, sbu, status, sortKey, sortDir]);
  const pages = Math.max(1, Math.ceil(filtered.length / 10));
  const safePage = Math.min(pageNum, pages);
  const pageRows = filtered.slice((safePage - 1) * 10, safePage * 10);
  const isFiltered = query || sbu !== 'All SBUs' || status !== 'All';
  const clear = () => { setQuery(''); setSbu('All SBUs'); setStatus('All'); setPageNum(1); };
  const sortBy = (key) => { if (sortKey === key) setSortDir(-sortDir); else { setSortKey(key); setSortDir(1); } };
  const sortIcon = (key) => sortKey === key ? <I icon={sortDir === 1 ? ArrowUp : ArrowDown} size={13} /> : null;
  useEffect(() => { setPageNum(1); }, [query, sbu, status]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setSelected(null); setAdding(false); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  return (
    <div className="admin-layout">
      <motion.aside className="card admin-menu" variants={item} initial="hidden" animate="show" aria-label="Administration menu">
        <div className="glabel" style={{ paddingLeft: 10 }}>Role Management</div>
        {['Users Info', 'Feature Assign To Role', 'User Role Extension', 'User Role Manager'].map((label) => (
          <button key={label} type="button" className={`navitem ${section === label ? 'active' : ''}`}
            aria-current={section === label ? 'page' : undefined} onClick={() => { setSection(label); onSectionChange?.(label); }}>
            <I icon={label === 'Users Info' ? Users : label === 'Feature Assign To Role' ? ShieldCheck : label === 'User Role Extension' ? ArrowRightLeft : Settings} />
            <span>{label}</span>
          </button>
        ))}
        <p className="admin-menu-note">Enroll search works across every SBU. Role access changes always need review before saving.</p>
      </motion.aside>

      <div className="admin-main">
        {section === 'Feature Assign To Role' ? (
          <FeatureAssignPage toast={toast} />
        ) : section !== 'Users Info' ? (
          <motion.div className="card placeholder" variants={item} initial="hidden" animate="show">
            <span className="tileicon"><I icon={ShieldCheck} size={22} /></span>
            <h2>{section}</h2>
            <p>Coming in next step. Users Info is being redesigned first, this section follows after your review.</p>
            <div className="btnrow" style={{ justifyContent: 'flex-start' }}>
              <button className="btn primary" onClick={() => { setSection('Users Info'); onSectionChange?.('Users Info'); }}>Back to Users Info</button>
            </div>
          </motion.div>
        ) : (
          <>
            <motion.div className="card admin-hero" variants={item} initial="hidden" animate="show">
              <div className="cardhead">
                <h2><I icon={Users} />Users Info</h2><span className="spacer" />
                <button type="button" className="btn primary admin-add" onClick={() => setAdding(true)}>
                  <I icon={UserPlus} size={16} />Add User
                </button>
              </div>
              <label className="hero-search">
                <I icon={Search} size={20} />
                <input aria-label="Search employees across all SBUs" placeholder="Search by enroll, name or mobile, across all SBUs"
                  value={query} onChange={(e) => setQuery(e.target.value)} />
                {query && <button type="button" className="iconbtn" aria-label="Clear search" onClick={() => setQuery('')}><I icon={X} size={16} /></button>}
              </label>
              <div className="admin-filters">
                <SbuCombobox value={sbu} onChange={setSbu} />
                <Seg options={['All', 'Active', 'Inactive']} value={status} onChange={setStatus} />
                {isFiltered && <button type="button" className="link" onClick={clear}>Clear filters</button>}
              </div>
            </motion.div>

            <motion.div className="card admin-table-card" variants={item} initial="hidden" animate="show">
              <div className="admin-count" aria-live="polite">Showing {pageRows.length} of {filtered.length} employees{filtered.length !== EMPLOYEES.length ? ` (filtered from ${EMPLOYEES.length})` : ''}</div>
              {filtered.length === 0 ? (
                <div className="empty-state">
                  <span className="tileicon"><I icon={Search} size={22} /></span>
                  <h3>No employee found{query ? ` for '${query}'` : ''}</h3>
                  <p>Check the enroll number, or clear the SBU/status filters. Search already covers every SBU, so no SBU selection is needed.</p>
                  <button type="button" className="btn primary" onClick={clear}>Clear filters</button>
                </div>
              ) : (
                <>
                  <div className="table-scroll">
                    <table className="admin-table">
                      <thead><tr>
                        <th><button type="button" className="sort-btn" onClick={() => sortBy('enroll')}>Enroll {sortIcon('enroll')}</button></th>
                        <th><button type="button" className="sort-btn" onClick={() => sortBy('name')}>Employee {sortIcon('name')}</button></th>
                        <th>SBU</th><th>Type</th><th>Login ID</th><th>Mobile</th><th>Status</th><th>Action</th>
                      </tr></thead>
                      <tbody>
                        <AnimatePresence initial={false}>
                          {pageRows.map((e) => (
                            <motion.tr key={e.enroll} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                              transition={{ duration: 0.16 }} onClick={() => setSelected(e)} className="admin-row">
                              <td><b>{e.enroll}</b><small className="cell-sub">{e.code}</small></td>
                              <td><span className="emp-cell"><span className="avatar">{initials(e.name)}</span>
                                <span><b>{e.name}</b><small>{e.role}, {e.dept}</small></span></span></td>
                              <td>{e.sbu}</td><td>{e.type}</td><td>{e.login}</td><td>{e.mobile}</td>
                              <td><span className={`pill ${e.status === 'Active' ? 'approved' : 'offday'}`}>{e.status}</span></td>
                              <td><button type="button" className="btn edit-btn" aria-label={`Edit ${e.name}`}
                                onClick={(ev) => { ev.stopPropagation(); setSelected(e); }}>
                                <I icon={Pencil} size={15} />Edit</button></td>
                            </motion.tr>
                          ))}
                        </AnimatePresence>
                      </tbody>
                    </table>
                  </div>
                  <div className="pagination">
                    <span>Page {safePage} of {pages}</span>
                    <div className="page-btns">
                      <button type="button" className="monthnav-btn" aria-label="Previous page" disabled={safePage === 1}
                        onClick={() => setPageNum(safePage - 1)}><I icon={ChevronLeft} /></button>
                      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                        <button key={p} type="button" aria-label={`Page ${p}`} aria-current={p === safePage ? 'page' : undefined}
                          className={`page-num ${p === safePage ? 'on' : ''}`} onClick={() => setPageNum(p)}>{p}</button>
                      ))}
                      <button type="button" className="monthnav-btn" aria-label="Next page" disabled={safePage === pages}
                        onClick={() => setPageNum(safePage + 1)}><I icon={ChevronRight} /></button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <>
            <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelected(null)} />
            <motion.aside className="drawer" role="dialog" aria-label={`Employee ${selected.name}`}
              initial={{ x: 440 }} animate={{ x: 0 }} exit={{ x: 440 }} transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}>
              <div className="drawer-head">
                <span className="avatar big">{initials(selected.name)}</span>
                <div><h3>{selected.name}</h3><p>{selected.role}, {selected.dept}</p></div>
                <button type="button" className="iconbtn" aria-label="Close details" onClick={() => setSelected(null)}><I icon={X} /></button>
              </div>
              <div className="detail-grid">
                {[['Enroll', selected.enroll], ['Employee code', selected.code], ['SBU', selected.sbu], ['Type', selected.type],
                  ['Login ID', selected.login], ['Mobile', selected.mobile], ['Status', selected.status]].map(([k, v]) => (
                  <div key={k}><small>{k}</small><b>{v}</b></div>
                ))}
              </div>
              <h4>Roles</h4>
              <div className="role-chips">{selected.roles.map((r) => <span key={r} className="chip on">{r}</span>)}</div>
              <h4>Edit employee</h4>
              <Field label="Name"><input defaultValue={selected.name} /></Field>
              <Field label="Mobile"><input defaultValue={selected.mobile} /></Field>
              <Field label="Login ID"><input defaultValue={selected.login} /></Field>
              <div className="btnrow">
                <button type="button" className="btn" onClick={() => setSelected(null)}>Close</button>
                <button type="button" className="btn primary" onClick={() => toast('Prototype: saving disabled, nothing was changed')}>Save changes</button>
              </div>
              <p className="prototype-note">Prototype only. Saving is disabled, no employee data is changed.</p>
            </motion.aside>
          </>
        )}
        {adding && (
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={(e) => { if (e.target === e.currentTarget) setAdding(false); }}>
            <motion.div className="modal" role="dialog" aria-label="Add user" initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.98 }} transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}>
              <h3>Add User</h3><p>Enroll is unique across all SBUs, so the new user is searchable everywhere immediately.</p>
              <Field label="Enroll"><input placeholder="6-digit enroll number" inputMode="numeric" /></Field>
              <Field label="Name"><input placeholder="Employee name" /></Field>
              <Field label="Mobile"><input placeholder="01XXX-XXXXXX" /></Field>
              <Field label="SBU">
                <div className="sbu-chips">{SBUS.map((s) => <button key={s} type="button" className="chip" onClick={() => toast(s)}>{s}</button>)}</div>
              </Field>
              <div className="btnrow">
                <button type="button" className="btn" onClick={() => setAdding(false)}>Cancel</button>
                <button type="button" className="btn primary" onClick={() => { setAdding(false); toast('Prototype: user not saved, nothing was changed'); }}>Add user</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="skeleton-wrap" aria-label="Loading dashboard" aria-busy="true">
      <div className="grid actions">{[0,1,2,3].map((i) => <div key={i} className="skeleton-card short" />)}</div>
      <div className="grid kpis">{[0,1,2,3].map((i) => <div key={i} className="skeleton-card" />)}</div>
      <div className="grid row">
        <div className="skeleton-card tall" />
        <div className="stack"><div className="skeleton-card" /><div className="skeleton-card" /><div className="skeleton-card" /></div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return <div className="field"><label>{label}</label>{children}</div>;
}

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [active, setActive] = useState('Dashboard');
  const [page, setPage] = useState('overview');
  const [adminSection, setAdminSection] = useState('Users Info');
  const [panel, setPanel] = useState(null); // notif | org | user
  const [modal, setModal] = useState(null); // form key or module label
  const [toastMsg, setToastMsg] = useState('');
  const [badge, setBadge] = useState(38);
  const [query, setQuery] = useState('');
  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState(31);
  const [period, setPeriod] = useState('30 days');
  const [appFilter, setAppFilter] = useState('All');
  const [policyQuery, setPolicyQuery] = useState('');
  const [noticeYear, setNoticeYear] = useState('2026');
  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [category, setCategory] = useState('IT Support');
  const [approvals, setApprovals] = useState([
    ['Leave approval waiting', 'Oldest request, 2 days'],
    ['Movement approval waiting', 'Official duty request'],
    ['Attendance correction waiting', 'Submitted today'],
  ]);
  const [searchFocused, setSearchFocused] = useState(false);
  const [submitState, setSubmitState] = useState('idle');
  const [dashboardLoading, setDashboardLoading] = useState(false);
  const dashboardSeen = useRef(false);
  const submitTimers = useRef([]);
  const reduceMotion = useReducedMotion();
  const toastTimer = useRef(null);
  const rail = collapsed || narrow;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b' && !e.altKey && !e.shiftKey) {
        const t = e.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
        e.preventDefault();
        setCollapsed((c) => !c);
      }
      if (e.key === 'Escape') { setPanel(null); setModal(null); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (page !== 'dashboard' || dashboardSeen.current) return;
    dashboardSeen.current = true;
    if (reduceMotion) return;
    setDashboardLoading(true);
    const t = setTimeout(() => setDashboardLoading(false), 500);
    return () => clearTimeout(t);
  }, [page, reduceMotion]);

  useEffect(() => () => submitTimers.current.forEach(clearTimeout), []);

  const toast = (msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(''), 2600);
  };

  const FORM_LABELS = ['Approval', 'Apply for Leave', 'Movement', 'Service Request', 'Employee Benefits'];
  const openNav = (label) => {
    setActive(label);
    setPanel(null);
    if (label === 'Dashboard') { setPage('dashboard'); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (FORM_LABELS.includes(label)) { setModal(label); return; }
    if (label === 'Administration') setAdminSection('Users Info');
    setPage(label);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const monthIndex = ((11 + monthOffset) % 12 + 12) % 12;
  const year = 2026 + Math.floor((11 + monthOffset) / 12);
  const firstDow = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const statusFor = (day) => {
    if (year === 2026 && monthIndex === 11) return DEC_STATUS[day];
    const dow = new Date(year, monthIndex, day).getDay();
    return dow === 5 ? 'Offday' : 'Present';
  };
  const selectedStatus = statusFor(selectedDay) || 'Present';
  const analytics = period === '7 days' ? [64, 51, 29] : [72, 58, 34];
  const searchHits = useMemo(
    () => (query ? ALL_NAV.filter((n) => n.toLowerCase().includes(query.toLowerCase())) : []),
    [query]
  );

  const labelMotion = {
    animate: { opacity: rail ? 0 : 1 },
    transition: reduceMotion ? { duration: 0 } : { duration: rail ? 0.07 : 0.12, delay: rail ? 0 : 0.12 },
    style: { overflow: 'hidden', whiteSpace: 'nowrap', pointerEvents: rail ? 'none' : 'auto' },
  };

  const navGroup = (title, items) => (
    <div className="group">
      <motion.div className="glabel" {...labelMotion}>{title}</motion.div>
      {items.map(([label, Icon, count]) => (
        <button
          key={label} type="button" title={label} aria-label={label}
          className={`navitem ${active === label ? 'active' : ''}`}
          onClick={() => openNav(label)}
        >
          <I icon={Icon} />
          <motion.span {...labelMotion} aria-hidden={rail}>{label}</motion.span>
          {count ? <motion.em {...labelMotion} aria-hidden={rail}>{count}</motion.em> : null}
        </button>
      ))}
    </div>
  );

  const modalContent = () => {
    if (!modal) return null;
    const submit = (text) => { setModal(null); toast(text); };
    const wrap = (title, sub, body, primary, onPrimary, isSubmit = false) => {
      const runPrimary = () => {
        if (!isSubmit || submitState !== 'idle') { if (!isSubmit) onPrimary(); return; }
        if (reduceMotion) { onPrimary(); return; }
        setSubmitState('progress');
        submitTimers.current.push(setTimeout(() => {
          setSubmitState('success');
          submitTimers.current.push(setTimeout(() => { setSubmitState('idle'); onPrimary(); }, 450));
        }, 650));
      };
      return (
      <>
        <h3>{title}</h3><p>{sub}</p>{body}
        <div className="btnrow">
          <button className="btn" disabled={submitState !== 'idle'} onClick={() => setModal(null)}>Cancel</button>
          <button className={`btn primary submit-btn ${submitState}`} disabled={submitState !== 'idle'}
            aria-live="polite" onClick={runPrimary}>
            <AnimatePresence mode="wait" initial={false}>
              {submitState === 'progress' ? (
                <motion.span key="progress" className="submit-state" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.14 }}>
                  <LoaderCircle size={17} strokeWidth={1.75} className="spin" />Submitting
                </motion.span>
              ) : submitState === 'success' ? (
                <motion.span key="success" className="submit-state" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
                  <Check size={17} strokeWidth={2} />Done
                </motion.span>
              ) : (
                <motion.span key="idle" className="submit-state" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.12 }}>{primary}</motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </>
      );
    };
    switch (modal) {
      case 'Apply for Leave':
        return wrap('Apply for Leave', 'Casual leave balance: 0 days remaining. You can still prepare a request.', <>
          <Field label="Leave type"><Seg options={['Casual Leave', 'Sick Leave', 'Earned Leave']} value={leaveType} onChange={setLeaveType} /></Field>
          <Field label="From date"><input type="date" defaultValue="2027-01-05" /></Field>
          <Field label="To date"><input type="date" defaultValue="2027-01-06" /></Field>
          <Field label="Reason"><textarea placeholder="Write the reason" /></Field>
        </>, 'Submit leave request', () => submit('Submit leave request submitted successfully'), true);
      case 'Movement':
        return wrap('Movement Request', 'Official duty outside the office.', <>
          <Field label="Date"><input type="date" defaultValue="2026-12-31" /></Field>
          <Field label="Place"><input placeholder="Where are you going?" /></Field>
          <Field label="Purpose"><textarea placeholder="Purpose of visit" /></Field>
        </>, 'Submit movement request', () => submit('Submit movement request submitted successfully'), true);
      case 'Service Request':
        return wrap('Service Request', 'IT and admin help.', <>
          <Field label="Category"><Seg options={['IT Support', 'Admin', 'HR']} value={category} onChange={setCategory} /></Field>
          <Field label="Problem"><textarea placeholder="Describe the problem" /></Field>
        </>, 'Submit service request', () => submit('Submit service request submitted successfully'), true);
      case 'Approval':
        return wrap('Approval', `${approvals.length} requests waiting for you. Oldest first.`, <>
          <AnimatePresence>
            {approvals.map(([title, sub]) => (
              <motion.div key={title} className="lrow" exit={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 }} transition={{ duration: 0.2 }}>
                <div><b>{title}</b><small>{sub}</small></div>
                <span style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
                  <button className="btn" onClick={() => { setApprovals(approvals.filter(([t]) => t !== title)); toast('Approved'); }}>Approve</button>
                  <HoldToReject onReject={() => { setApprovals((rows) => rows.filter(([t]) => t !== title)); toast('Rejected'); }} />
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
          {approvals.length === 0 && <p>Nothing waiting. All caught up.</p>}
        </>, 'Done', () => setModal(null));
      case 'Employee Benefits':
        return wrap('Employee Benefits', 'Partner offers for Akij employees, up to 50% discount.', <>
          {['Hotels and resorts', 'Health and wellness', 'Fitness and sports', 'Fashion and lifestyle', 'Restaurants and cafes'].map((x) => (
            <div key={x} className="lrow" onClick={() => toast(x)}><span className="licon"><I icon={Gift} size={16} /></span><div><b>{x}</b><small>Partner offers in this category</small></div></div>
          ))}
        </>, 'Close', () => setModal(null));
      default:
        return wrap(modal, 'This module opens here in the redesign. Existing features stay, grouped in plain words.', <>
          <div className="lrow" onClick={() => toast(`${modal} home`)}><div><b>{modal} home</b><small>Overview, requests and reports for this module</small></div></div>
          <div className="lrow" onClick={() => toast('New request')}><div><b>New request</b><small>Start a request without hunting menus</small></div></div>
          <div className="lrow" onClick={() => toast('History')}><div><b>History</b><small>Your previous records in this module</small></div></div>
        </>, 'Close', () => setModal(null));
    }
  };

  const panelContent = () => {
    if (panel === 'notif') return (
      <>
        <h3>Notifications</h3>
        {[['Approval waiting', 'Leave request'], ['Notice published', 'Holiday Notice'], ['Service request updated', 'IT replied']].map(([t, s]) => (
          <div key={t} className="lrow" onClick={() => toast(t)}><div><b>{t}</b><small>{s}</small></div></div>
        ))}
        <button className="btn" style={{ width: '100%', marginTop: 8 }} onClick={() => { setBadge(0); toast('All notifications marked read'); }}>Mark all read</button>
      </>
    );
    if (panel === 'org') return (
      <>
        <h3>Viewing organisation</h3>
        {['Akij Resource', 'Akij Ispat', 'Akij Cement', 'Akij Essential'].map((x, i) => (
          <div key={x} className="lrow" onClick={() => { toast(`Viewing ${x}`); setPanel(null); }}>
            <div><b>{x}</b><small>{i === 0 ? 'Currently selected' : 'Switch organisation'}</small></div>
          </div>
        ))}
      </>
    );
    if (panel === 'profile') return (
      <>
        <h3>Employee account</h3>
        {[['My profile', 'Joining and confirmation dates', UserRound], ['Change password', 'Keep your account safe', KeyRound], ['Log out', 'Sign out of PeopleDesk', LogOut]].map(([t, s, Icon]) => (
          <button key={t} type="button" className="lrow profile-row" onClick={() => { setPanel(null); toast(t); }}>
            <span className="licon"><I icon={Icon} size={16} /></span>
            <span><b>{t}</b><small>{s}</small></span>
          </button>
        ))}
      </>
    );
    return null;
  };

  const overviewTiles = [
    ['Dashboard', LayoutDashboard, 'Your day, attendance and tasks', '#E7F4EA', '#177A3B'],
    ['Employee Management', Users, 'People, teams and records', '#E8F0F2', '#356B7A'],
    ['Administration', Settings, 'Settings and system controls', '#ECEFF3', '#4B5B6B'],
    ['Approval', ClipboardCheck, 'Requests waiting for you', '#E9F3E4', '#4E7A35'],
    ['Employee Self Service', UserRound, 'Your profile and requests', '#EAF1F8', '#3E6391'],
    ['Performance Management System', TrendingUp, 'Goals, reviews and growth', '#F3EFE3', '#7A6428'],
    ['iBOS ERP', Database, 'Business data and operations', '#E9EAF3', '#555B8A'],
    ['Google Admin Manager', ShieldCheck, 'Accounts and access control', '#E8F2F0', '#2F6F66'],
    ['Communication Template', Mail, 'Ready-made message formats', '#F1EAF3', '#6E4E7E'],
    ['Akij Air', Plane, 'Travel and flight services', '#EAF2F7', '#39708C'],
    ['Handover Takeover Agent', ArrowRightLeft, 'Hand over work safely', '#F4EEE6', '#7A5C35'],
    ['Policy Checker', FileCheck2, 'Check rules before you act', '#EAF4EC', '#2E7048'],
  ];
  const actions = [
    ['Apply for Leave', CalendarPlus, 'Balance: 0 days left'],
    ['Movement', Route, 'Official duty outside'],
    ['Service Request', Wrench, 'IT and admin help'],
    ['Approval', ClipboardCheck, '7 waiting for you'],
  ];
  const kpis = [
    ['Today working period', Clock, '6h 24m', 'General shift, 9:00 AM to 6:00 PM'],
    ['Present this month', CalendarDays, '20 days', '1 late, 1 absent, 1 leave'],
    ['Leave remaining', CalendarOff, '0 days', 'Casual leave fully used'],
    ['Length of service', UserCheck, '2 months', 'Joining and confirmation on profile'],
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="shell" onClick={() => panel && setPanel(null)}>
        <motion.div
          className="sidebar-wrap"
          animate={{ width: rail ? 64 : 248 }}
          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 30, mass: 0.9, delay: rail ? 0.07 : 0 }}
        >
        <aside className="sidebar">
          <button type="button" className="brand" title="PeopleDesk home" aria-label="PeopleDesk home"
            onClick={() => { setPage('overview'); setActive('Dashboard'); }}
            style={{ border: 0, background: 'none', cursor: 'pointer', width: '100%', justifyContent: 'flex-start' }}>
            <motion.span animate={{ width: rail ? 27 : 123 }} transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 30, mass: 0.9, delay: rail ? 0.07 : 0 }}
              style={{ display: 'block', overflow: 'hidden', height: 24, flex: 'none' }}>
              <img src={logoUrl} alt="PeopleDesk" style={{ height: 24, width: 'auto', display: 'block' }} />
            </motion.span>
          </button>
          <button type="button" className="org" title="Akij Resource"
            onClick={(e) => { e.stopPropagation(); setPanel(panel === 'org' ? null : 'org'); }}>
            <span className="avatar">AR</span>
            <motion.div {...labelMotion} aria-hidden={rail}><b>Akij Resource</b><small>Viewing organisation</small></motion.div>
          </button>
          {navGroup('My Work', MY_WORK)}
          {navGroup('All Modules', MODULES)}
        </aside>
        <motion.button
          type="button"
          className="edge-toggle"
          aria-label={rail ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!rail}
          title={rail ? 'Expand sidebar (Ctrl+B)' : 'Collapse sidebar (Ctrl+B)'}
          onClick={(e) => { e.stopPropagation(); setCollapsed(!collapsed); }}
          whileHover={reduceMotion ? undefined : { scale: 1.1 }}
          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
          transition={{ duration: 0.15, ease: [0.2, 0, 0, 1] }}
        >
          <motion.span
            className="edge-toggle-icon"
            animate={{ rotate: rail ? 0 : 180 }}
            transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 26 }}
          >
            <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
          </motion.span>
        </motion.button>
        </motion.div>

        <div className="main">
          <header className="topbar">
            <h1>{page === 'overview' ? 'Overview' : page === 'dashboard' ? 'Dashboard' : page === 'Administration' ? `Administration · ${adminSection}` : page}</h1>
            <motion.label className="search" animate={{ width: searchFocused ? 340 : 280 }} transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}>
              <I icon={Search} />
              <input placeholder="Search people, modules, requests" value={query} onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)} onChange={(e) => setQuery(e.target.value)} />
              <AnimatePresence>
                {query && (
                  <motion.div className="results" style={{ transformOrigin: "top right" }} initial={{ opacity: 0, y: -4, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, scale: 0.97 }} transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}>
                    {searchHits.length ? searchHits.map((hit) => (
                      <button key={hit} type="button" onClick={() => { setQuery(''); openNav(hit); }}>{hit}</button>
                    )) : <button type="button">No results found</button>}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.label>
            <button type="button" className="support" onClick={() => setModal('Service Request')}>
              <I icon={Headset} /><span>Support</span>
            </button>
            <button type="button" className="iconbtn bell-btn" aria-label={badge > 0 ? `Notifications, ${badge} unread` : 'Notifications'} title="Notifications"
              onClick={(e) => { e.stopPropagation(); setPanel(panel === 'notif' ? null : 'notif'); }}>
              <I icon={Bell} />
              {badge > 0 && <span className="badge" aria-hidden="true">{badge}</span>}
            </button>
            <span className="topbar-divider" aria-hidden="true" />
            <button type="button" className="profile-avatar" aria-label="Employee account" title="Employee account"
              onClick={(e) => { e.stopPropagation(); setPanel(panel === 'profile' ? null : 'profile'); }}>A</button>
          </header>

          <main className={`content ${page === 'Administration' ? 'content-wide' : ''}`}>
            {page === 'overview' && (
              <>
                <div className="eyebrow">Thursday, 31 December 2026</div>
                <div className="greet">Hi, welcome to PeopleDesk</div>
                <motion.section className="grid tiles" variants={container} initial="hidden" animate="show">
                  {overviewTiles.map(([label, Icon, desc, tileBg, tileFg]) => (
                    <motion.button key={label} type="button" className="tile" variants={item}
                      whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.16 }}
                      onClick={() => openNav(label === 'Performance Management System' ? 'Performance' : label === 'Handover Takeover Agent' ? 'Handover Takeover' : label === 'iBOS ERP' ? 'IBOS ERP' : label)}>
                      <span className="tileicon" style={{ background: tileBg, color: tileFg }}><I icon={Icon} size={26} /></span>
                      <span className="tile-copy"><span className="tile-label">{label}</span><small>{desc}</small></span>
                    </motion.button>
                  ))}
                </motion.section>
              </>
            )}
            {page === 'Administration' && <AdministrationPage toast={toast} onSectionChange={setAdminSection} />}
            {page !== 'overview' && page !== 'dashboard' && page !== 'Administration' && (
              <motion.div className="card placeholder" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                <span className="tileicon"><I icon={LayoutGrid} size={22} /></span>
                <h2>{page}</h2>
                <p>This module page is next in the page-by-page redesign. Existing features will be inventoried first, then rebuilt here in plain words for non-tech users.</p>
                <div className="btnrow" style={{ justifyContent: 'flex-start' }}>
                  <button className="btn" onClick={() => setPage('overview')}>Back to Overview</button>
                  <button className="btn primary" onClick={() => setPage('dashboard')}>Go to Dashboard</button>
                </div>
              </motion.div>
            )}
            {page === 'dashboard' && (
              <>
            <div className="eyebrow">Thursday, 31 December 2026</div>
            <div className="greet">Hello, welcome back</div>
            {dashboardLoading ? <DashboardSkeleton /> : (<>

            <motion.section className="grid actions" variants={container} initial="hidden" animate="show">
              {actions.map(([label, Icon, sub]) => (
                <motion.button key={label} type="button" className="action" variants={item} onClick={() => openNav(label)}>
                  <span className="kicon"><I icon={Icon} /></span>
                  <span>{label}<small>{sub}</small></span>
                </motion.button>
              ))}
            </motion.section>

            <motion.section className="grid kpis" variants={container} initial="hidden" animate="show">
              {kpis.map(([label, Icon, value, sub]) => (
                <motion.div key={label} className="card kpi" variants={item}>
                  <div className="top"><small>{label}</small><span className="kicon"><I icon={Icon} /></span></div>
                  <b>{value}</b><p>{sub}</p>
                </motion.div>
              ))}
            </motion.section>

            <section className="grid row">
              <div className="stack">
                <motion.div className="card" variants={item} initial="hidden" animate="show">
                  <div className="cardhead">
                    <h2><I icon={CalendarDays} />Attendance Calendar</h2><span className="spacer" />
                    <div className="monthnav">
                      <button type="button" className="monthnav-btn" aria-label="Previous month" title="Previous month"
                        onClick={() => { setMonthOffset(monthOffset - 1); toast('Showing previous month'); }}><I icon={ChevronLeft} /></button>
                      <span className="monthnav-label">{MONTHS[monthIndex]} {year}</span>
                      <button type="button" className="monthnav-btn" aria-label="Next month" title="Next month"
                        onClick={() => { setMonthOffset(monthOffset + 1); toast('Showing next month'); }}><I icon={ChevronRight} /></button>
                    </div>
                  </div>
                  <div className="counts">
                    <span>Working days<b>22</b></span><span>Present<b>20</b></span><span>Late<b>1</b></span>
                    <span>Movement<b>1</b></span><span>Leave<b>1</b></span><span>Absent<b>1</b></span>
                  </div>
                  <div className="cal">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <div key={d} className="dow">{d}</div>)}
                    {Array.from({ length: firstDow }, (_, i) => <div key={`e${i}`} className="cell empty" />)}
                    {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                      const status = statusFor(day);
                      const isToday = year === 2026 && monthIndex === 11 && day === 31;
                      return (
                        <button key={day} type="button" onClick={() => setSelectedDay(day)}
                          className={`cell ${isToday ? 'today' : ''} ${selectedDay === day ? 'sel' : ''}`}>
                          <b>{day}</b><span className={`pill ${status.toLowerCase()}`}>{status}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="selected">
                    <div><small>Selected day</small><b>{selectedDay} {MONTHS[monthIndex].slice(0, 3)} {year}, {selectedStatus}</b></div>
                    <div><small>Check in</small><b>9:02 AM</b></div>
                    <div><small>Check out</small><b>6:26 PM</b></div>
                    <div><small>Total</small><b>9h 24m</b></div>
                  </div>
                </motion.div>

                <motion.div className="card" variants={item} initial="hidden" animate="show">
                  <div className="cardhead">
                    <h2><I icon={ClipboardCheck} />Needs Your Action</h2><span className="spacer" />
                    <button className="link" onClick={() => setModal('Approval')}>View all 7</button>
                  </div>
                  {[
                    ['Leave approval waiting', 'Oldest request, 2 days', CalendarPlus, 'Pending', 'pending'],
                    ['Movement approval waiting', 'Official duty request', Route, 'Pending', 'pending'],
                    ['Service request update', 'IT replied to your request', Wrench, 'Updated', 'approved'],
                  ].map(([title, sub, Icon, pill, cls]) => (
                    <div key={title} className="lrow" onClick={() => toast(title)}>
                      <span className="licon"><I icon={Icon} size={16} /></span>
                      <div><b>{title}</b><small>{sub}</small></div>
                      <span className={`pill ${cls}`} style={{ marginLeft: 'auto' }}>{pill}</span>
                    </div>
                  ))}
                </motion.div>
              </div>

              <div className="stack">
                <motion.div className="card" variants={item} initial="hidden" animate="show">
                  <div className="cardhead"><h2><I icon={Users} />My Manager</h2></div>
                  <div className="person"><span className="avatar">S</span><div><b>Supervisor name</b><small>Supervisor</small></div></div>
                  <div className="person"><span className="avatar">L</span><div><b>Line manager name</b><small>Line Manager</small></div></div>
                </motion.div>

                <motion.div className="card" variants={item} initial="hidden" animate="show">
                  <div className="cardhead"><h2><I icon={CalendarClock} />Leave Balance</h2></div>
                  <table>
                    <thead><tr><th>Type</th><th>Taken</th><th>Remaining</th></tr></thead>
                    <tbody><tr><td>Casual Leave</td><td><button className="link" onClick={() => toast('Leave history')}>All used</button></td><td><b>0</b></td></tr></tbody>
                  </table>
                  <div className="note" style={{ marginTop: 13 }}>
                    <b>No leave remaining this year.</b><br />
                    Your balance is fully used. New balance will show when it is added.
                  </div>
                  <div className="viewall"><button className="link" onClick={() => toast('Leave history')}>View leave history</button></div>
                </motion.div>

                <motion.div className="card" variants={item} initial="hidden" animate="show">
                  <div className="cardhead">
                    <h2><I icon={TrendingUp} />Work Analytics</h2><span className="spacer" />
                    <Seg options={['7 days', '30 days']} value={period} onChange={setPeriod} />
                  </div>
                  <div className="bars">
                    {['Email', 'Chat', 'File'].map((label, i) => (
                      <div key={label} className="bar-row">
                        <span>{label}</span>
                        <div className="track">
                          <motion.div className="fill" initial={{ width: 0 }} animate={{ width: `${analytics[i]}%` }} transition={{ duration: 0.7, ease: [0.2, 0, 0, 1] }} />
                        </div>
                        <b>{analytics[i]}%</b>
                      </div>
                    ))}
                  </div>
                  <p className="analytics-note">Share of working days with activity in each tool. Counts only, message and file contents are never read.</p>
                </motion.div>
              </div>
            </section>

            <motion.section className="grid bottom" variants={container} initial="hidden" animate="show">
              <motion.div className="card" variants={item}>
                <div className="cardhead">
                  <h2><I icon={FileClock} />My Applications</h2><span className="spacer" />
                  <Seg options={['All', 'Pending', 'Approved']} value={appFilter} onChange={setAppFilter} />
                </div>
                <table>
                  <thead><tr><th>Type</th><th>Application Date</th><th>Status</th></tr></thead>
                  <tbody>
                    {APPLICATIONS.filter(([, , s]) => appFilter === 'All' || s === appFilter).map(([type, date, status]) => (
                      <tr key={type}><td>{type}</td><td>{date}</td><td><span className={`pill ${status.toLowerCase()}`}>{status}</span></td></tr>
                    ))}
                  </tbody>
                </table>
                <div className="viewall"><button className="link" onClick={() => toast('View all applications opens the full list')}>View all applications</button></div>
              </motion.div>

              <motion.div className="card" variants={item}>
                <div className="cardhead"><h2><I icon={BookOpen} />Company Policy</h2></div>
                <input type="search" placeholder="Search policies" aria-label="Search policies" style={{ width: '100%', marginBottom: 6 }}
                  value={policyQuery} onChange={(e) => setPolicyQuery(e.target.value)} />
                {POLICIES.filter((p) => p.toLowerCase().includes(policyQuery.toLowerCase())).map((p) => (
                  <div key={p} className="lrow" onClick={() => toast(p)}>
                    <span className="licon"><I icon={FileText} size={16} /></span>
                    <div><b>{p}</b><small>Company policy document</small></div>
                  </div>
                ))}
                <div className="viewall"><button className="link" onClick={() => toast('View all policies opens the full list')}>View all policies</button></div>
              </motion.div>

              <motion.div className="card" variants={item}>
                <div className="cardhead">
                  <h2><I icon={Megaphone} />Notice Board</h2><span className="spacer" />
                  <Seg options={['2026', '2025']} value={noticeYear} onChange={(y) => { setNoticeYear(y); toast(`Showing notices from ${y}`); }} />
                </div>
                {NOTICES[noticeYear].map(([title, date, isNew]) => (
                  <div key={title + date} className="lrow" onClick={() => toast(title)}>
                    <span className="licon"><I icon={Megaphone} size={16} /></span>
                    <div><b>{title}</b><small>{date}</small></div>
                    {isNew && <span className="new">New</span>}
                  </div>
                ))}
                <div className="viewall"><button className="link" onClick={() => toast('View all notices opens the full list')}>View all notices</button></div>
              </motion.div>
            </motion.section>
            </>)}
              </>
            )}
          </main>
        </div>

        <AnimatePresence>
          {panel && (
            <motion.div key={panel} className={`panel ${panel === 'org' ? 'left' : ''} ${panel === 'profile' ? 'profile-panel' : ''}`}
              initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.97 }} transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }} style={{ transformOrigin: panel === 'org' ? 'top left' : 'top right' }}
              onClick={(e) => e.stopPropagation()}>
              {panelContent()}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {modal && (
            <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={(e) => { if (e.target === e.currentTarget) setModal(null); }}>
              <motion.div className="modal" initial={{ opacity: 0, y: 14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.98 }} transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}>
                {modalContent()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {toastMsg && (
            <motion.div className="toast" initial={{ opacity: 0, y: 16, x: '-50%' }} animate={{ opacity: 1, y: 0, x: '-50%' }}
              exit={{ opacity: 0, y: 12, x: '-50%' }} transition={{ duration: 0.2 }}>
              {toastMsg}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
