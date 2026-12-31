'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  LayoutDashboard,
  Search,
  Settings,
  Wrench,
} from 'lucide-react';

type TicketStage = 'All' | 'Intake' | 'In Repair' | 'Ready';

const WORKFLOW_ROWS = [
  {
    id: 'Job Ticket',
    device: 'Laptop · Hardware Diagnostics',
    stage: 'In Repair' as const,
    assignee: 'Service Bench A',
    note: 'Awaiting display cable check',
  },
  {
    id: 'Job Ticket',
    device: 'Smartphone · Screen Assembly',
    stage: 'Ready' as const,
    assignee: 'Service Bench B',
    note: 'Quality check complete',
  },
  {
    id: 'Job Ticket',
    device: 'Desktop · Power Supply Unit',
    stage: 'Intake' as const,
    assignee: 'Front Desk',
    note: 'Initial inspection scheduled',
  },
  {
    id: 'Job Ticket',
    device: 'Printer · Paper Feed Roller',
    stage: 'In Repair' as const,
    assignee: 'Service Bench C',
    note: 'Replacement part fitted',
  },
  {
    id: 'Job Ticket',
    device: 'Tablet · Battery Service',
    stage: 'Ready' as const,
    assignee: 'Service Bench A',
    note: 'Ready for customer handover',
  },
];

const STAGES: TicketStage[] = ['All', 'Intake', 'In Repair', 'Ready'];

export default function RepairHubsPreview() {
  const [stage, setStage] = useState<TicketStage>('All');
  const [query, setQuery] = useState('');

  const filtered = WORKFLOW_ROWS.filter((row) => {
    const matchesStage = stage === 'All' || row.stage === stage;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      row.device.toLowerCase().includes(q) ||
      row.note.toLowerCase().includes(q) ||
      row.assignee.toLowerCase().includes(q);
    return matchesStage && matchesQuery;
  });

  return (
    <div className="flex h-full min-h-full w-full flex-col bg-[#F5F7FA] text-[#111827] sm:flex-row">
      {/* Compact Internal App Sidebar */}
      <aside className="hidden w-52 shrink-0 flex-col border-r border-[#E5E7EB] bg-white p-4 sm:flex">
        <div className="flex items-center gap-2.5 border-b border-[#E5E7EB] pb-4">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-white">
            <Wrench className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold text-[#111827]">
              RepairHubs-Pro
            </p>
            <p className="truncate text-[11px] text-[#64748B]">
              Service Workspace
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-1 text-xs font-medium">
          <div className="flex items-center gap-2.5 rounded-lg bg-[#DBEAFE]/60 px-3 py-2 text-[#1D4ED8]">
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>Repair Queue</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[#64748B]">
            <ClipboardList className="h-3.5 w-3.5" />
            <span>Job Sheets</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[#64748B]">
            <FileText className="h-3.5 w-3.5" />
            <span>Billing &amp; Logs</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[#64748B]">
            <Settings className="h-3.5 w-3.5" />
            <span>Workflow Setup</span>
          </div>
        </div>

        <div className="mt-auto rounded-xl border border-[#E5E7EB] bg-[#F5F7FA] p-3">
          <p className="text-[11px] font-semibold text-[#111827]">
            Internal SaaS
          </p>
          <p className="mt-1 text-[11px] leading-[1.45] text-[#64748B]">
            Interactive preview of ticket routing &amp; status tracking.
          </p>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium text-[#2563EB]">
              Operations Interface
            </p>
            <h4 className="font-display text-lg font-bold tracking-[-0.02em] text-[#111827] sm:text-xl">
              Active Repair Queue
            </h4>
          </div>

          <div className="relative w-full sm:w-52">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter devices..."
              aria-label="Filter repair preview devices"
              className="h-9 w-full rounded-lg border border-[#E5E7EB] bg-white pr-3 pl-8 text-xs text-[#111827] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            />
          </div>
        </div>

        {/* Interactive Stage Tabs */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-b border-[#E5E7EB] pb-4">
          {STAGES.map((option) => {
            const active = stage === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setStage(option)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-white text-[#64748B] border border-[#E5E7EB] hover:text-[#111827]'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Workflow Summary Cards */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
            <div className="flex items-center gap-1.5 text-[11px] text-[#64748B]">
              <ClipboardList className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>Intake</span>
            </div>
            <p className="mt-1 font-display text-sm font-semibold text-[#111827]">
              Logged
            </p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
            <div className="flex items-center gap-1.5 text-[11px] text-[#64748B]">
              <Clock className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>In Progress</span>
            </div>
            <p className="mt-1 font-display text-sm font-semibold text-[#111827]">
              Bench Check
            </p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
            <div className="flex items-center gap-1.5 text-[11px] text-[#64748B]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>Handover</span>
            </div>
            <p className="mt-1 font-display text-sm font-semibold text-[#111827]">
              Ready Status
            </p>
          </div>
        </div>

        {/* Sample Service Rows */}
        <div className="mt-4 flex-1 overflow-x-auto rounded-xl border border-[#E5E7EB] bg-white">
          <div className="min-w-[460px] divide-y divide-[#E5E7EB]">
            <div className="grid grid-cols-12 bg-[#F5F7FA]/80 px-4 py-2.5 text-[11px] font-medium text-[#64748B]">
              <span className="col-span-5">Device &amp; Service</span>
              <span className="col-span-3">Assignment</span>
              <span className="col-span-2">Stage</span>
              <span className="col-span-2 text-right">Type</span>
            </div>
            {filtered.length === 0 ? (
              <div className="px-4 py-8 text-center text-xs text-[#64748B]">
                No workflow entries match your filter.
              </div>
            ) : (
              filtered.map((row, idx) => (
                <div
                  key={`${row.device}-${idx}`}
                  className="grid grid-cols-12 items-center px-4 py-3 text-xs transition-colors hover:bg-[#F5F7FA]/50"
                >
                  <div className="col-span-5 pr-2">
                    <p className="font-medium text-[#111827]">{row.device}</p>
                    <p className="mt-0.5 text-[11px] text-[#64748B]">
                      {row.note}
                    </p>
                  </div>
                  <div className="col-span-3 text-[#64748B]">{row.assignee}</div>
                  <div className="col-span-2">
                    <span
                      className={`text-[11px] font-medium ${
                        row.stage === 'Ready'
                          ? 'text-[#1D4ED8]'
                          : row.stage === 'In Repair'
                            ? 'text-[#111827]'
                            : 'text-[#64748B]'
                      }`}
                    >
                      {row.stage}
                    </span>
                  </div>
                  <div className="col-span-2 text-right text-[11px] text-[#64748B]">
                    {row.id}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
