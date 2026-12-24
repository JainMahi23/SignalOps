import {
  Activity,
  Bell,
  FileText,
  Gauge,
  GitFork,
  Settings,
  ShieldAlert,
  Sparkles,
  Waypoints,
} from 'lucide-react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AppLayout } from '@/src/components/layout/AppLayout';
import { ServiceProvider } from '@/src/context/ServiceContext';
import { ComingSoon } from '@/src/pages/ComingSoon';
import { Overview } from '@/src/pages/Overview';
import { ServiceDetailPage } from '@/src/pages/ServiceDetailPage';
import { Services } from '@/src/pages/Services';

export default function App() {
  return (
    <ServiceProvider>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:serviceId" element={<ServiceDetailPage />} />

            <Route
              path="/metrics"
              element={
                <ComingSoon
                  title="Metrics"
                  description="Time-series infrastructure and application performance metrics across monitored services."
                  icon={Activity}
                  plannedCapabilities={[
                    'Request throughput, error rate, and latency time-series graphs',
                    'Service and environment breakdown comparisons',
                    'Custom dashboard queries and retention windows',
                  ]}
                />
              }
            />
            <Route
              path="/logs"
              element={
                <ComingSoon
                  title="Logs"
                  description="Centralized structured log exploration with fast full-text filtering."
                  icon={FileText}
                  plannedCapabilities={[
                    'Severity, service, and environment faceted log search',
                    'Live tail streaming for active incident triage',
                    'Correlation links between log events and distributed traces',
                  ]}
                />
              }
            />
            <Route
              path="/traces"
              element={
                <ComingSoon
                  title="Traces"
                  description="End-to-end distributed request tracing across microservices."
                  icon={Waypoints}
                  plannedCapabilities={[
                    'Waterfall span inspection and bottleneck highlighting',
                    'Latency outlier filtering by route and upstream caller',
                    'Cross-service context propagation views',
                  ]}
                />
              }
            />
            <Route
              path="/alerts"
              element={
                <ComingSoon
                  title="Alerts"
                  description="Threshold-based and anomaly alert rules with escalation policies."
                  icon={Bell}
                  plannedCapabilities={[
                    'Configurable health-check and error-rate alerting rules',
                    'Routing schedules for Slack, email, and paging targets',
                    'Alert silencing and maintenance windows',
                  ]}
                />
              }
            />
            <Route
              path="/incidents"
              element={
                <ComingSoon
                  title="Incidents"
                  description="Collaborative incident lifecycle tracking from detection through postmortem."
                  icon={ShieldAlert}
                  plannedCapabilities={[
                    'Severity classification, owner assignment, and status timelines',
                    'Linked impacted services and alert triggers',
                    'Structured post-incident review templates',
                  ]}
                />
              }
            />
            <Route
              path="/dependencies"
              element={
                <ComingSoon
                  title="Dependencies"
                  description="Service topology graph showing upstream and downstream runtime relationships."
                  icon={GitFork}
                  plannedCapabilities={[
                    'Interactive service dependency map derived from traffic',
                    'Blast-radius inspection for degraded or unhealthy services',
                    'Environment-scoped topology filters',
                  ]}
                />
              }
            />
            <Route
              path="/ai-copilot"
              element={
                <ComingSoon
                  title="AI SRE Copilot"
                  description="Assisted root-cause investigation and remediation guidance during incidents."
                  icon={Sparkles}
                  plannedCapabilities={[
                    'Automated summarization of correlated alerts and service changes',
                    'Suggested diagnostic queries across metrics, logs, and traces',
                    'Runbook retrieval and postmortem drafting support',
                  ]}
                />
              }
            />
            <Route
              path="/slo"
              element={
                <ComingSoon
                  title="SLO & Reliability"
                  description="Service level objectives, error budget tracking, and availability targets."
                  icon={Gauge}
                  plannedCapabilities={[
                    'Availability and latency SLO definitions per service',
                    'Error budget burn-rate projections and alerts',
                    'Historical compliance reporting across environments',
                  ]}
                />
              }
            />
            <Route
              path="/settings"
              element={
                <ComingSoon
                  title="Settings"
                  description="Workspace preferences, backend endpoint configuration, and team integrations."
                  icon={Settings}
                  plannedCapabilities={[
                    'API connectivity configuration for the Spring Boot backend',
                    'Team directory and ownership mapping',
                    'Notification channels and access preferences',
                  ]}
                />
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>

        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#0F1623',
              border: '1px solid #1E293B',
              color: '#F1F5F9',
            },
          }}
        />
      </BrowserRouter>
    </ServiceProvider>
  );
}
