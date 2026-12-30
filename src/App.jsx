import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRightLeft, Bell, BookOpen, CalendarClock, CalendarDays,
  CalendarOff, CalendarPlus, Check, ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck, Clock,
  Database, FileCheck2, FileClock, FileText, Gift, Headset, LayoutDashboard, LayoutGrid,
  LoaderCircle, Mail, Megaphone, Menu, Plane, Route, Search,
  ArrowDown, ArrowUp, Building2, Pencil, Settings, ShieldCheck, TrendingUp, UserPlus, X,
  UserCheck, UserRound, Users, Wrench,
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

function AdministrationPage({ toast }) {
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
        {['Users Info', 'User Role Extension', 'User Role Manager'].map((label) => (
          <button key={label} type="button" className={`navitem ${section === label ? 'active' : ''}`}
            aria-current={section === label ? 'page' : undefined} onClick={() => setSection(label)}>
            <I icon={label === 'Users Info' ? Users : label === 'User Role Extension' ? ArrowRightLeft : ShieldCheck} />
            <span>{label}</span>
          </button>
        ))}
        <p className="admin-menu-note">Search works across every SBU. You do not need to select an SBU first, enroll numbers are unique.</p>
      </motion.aside>

      <div className="admin-main">
        {section !== 'Users Info' ? (
          <motion.div className="card placeholder" variants={item} initial="hidden" animate="show">
            <span className="tileicon"><I icon={ShieldCheck} size={22} /></span>
            <h2>{section}</h2>
            <p>Coming in next step. Users Info is being redesigned first, this section follows after your review.</p>
            <div className="btnrow" style={{ justifyContent: 'flex-start' }}>
              <button className="btn primary" onClick={() => setSection('Users Info')}>Back to Users Info</button>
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
    if (panel === 'user' || panel === 'profile') return (
      <>
        <h3>Employee account</h3>
        {[['My profile', 'Joining and confirmation dates'], ['Change password', 'Keep your account safe'], ['Log out', 'Sign out of PeopleDesk']].map(([t, s]) => (
          <div key={t} className="lrow" onClick={() => toast(t)}><div><b>{t}</b><small>{s}</small></div></div>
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
          <div className="sidefoot">
            <button type="button" className="userrow" title="Employee account"
              onClick={(e) => { e.stopPropagation(); setPanel(panel === 'user' ? null : 'user'); }}>
              <span className="avatar">A</span>
              <motion.div {...labelMotion} aria-hidden={rail}><b>Employee account</b><small>PeopleDesk</small></motion.div>
            </button>
          </div>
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
            <h1>{page === 'overview' ? 'Overview' : page === 'dashboard' ? 'Dashboard' : page}</h1>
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
            {page === 'Administration' && <AdministrationPage toast={toast} />}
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
            <motion.div key={panel} className={`panel ${panel === 'org' ? 'left' : ''} ${panel === 'user' ? 'left user' : ''}`}
              initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.16 }}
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
