import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Login } from './components/auth/Login';
import { Signup } from './components/auth/Signup';
import { Navigation } from './components/layout/Navigation';
import { JobList } from './components/jobs/JobList';
import { JobDetail } from './components/jobs/JobDetail';
import { ApplicationForm } from './components/applications/ApplicationForm';
import { RecruiterDashboard } from './components/recruiter/RecruiterDashboard';
import { UserDashboard } from './components/user/UserDashboard';
import { Database } from './lib/database.types';

type Job = Database['public']['Tables']['jobs']['Row'];

function AppContent() {
  const { user, profile, loading } = useAuth();
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');
  const [currentView, setCurrentView] = useState<'browse' | 'dashboard'>('browse');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  const handleJobSelect = (job: Job) => {
    setSelectedJob(job);
  };

  const handleApply = (job: Job) => {
    setSelectedJob(null);
    setShowApplicationForm(true);
  };

  const handleApplicationSuccess = () => {
    setShowApplicationForm(false);
    setSelectedJob(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!user || !profile) {
    return authView === 'login' ? (
      <Login onToggle={() => setAuthView('signup')} />
    ) : (
      <Signup onToggle={() => setAuthView('login')} />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100">
      {/* <Navigation currentView={currentView} onNavigate={setCurrentView} /> */}

      <main>
        {currentView === 'browse' ? (
          <JobList onJobSelect={handleJobSelect} />
        ) : profile.role === 'recruiter' ? (
          <RecruiterDashboard />
        ) : (
          <UserDashboard />
        )}
      </main>

      {selectedJob && (
        <JobDetail
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onApply={handleApply}
        />
      )}

      {showApplicationForm && selectedJob && (
        <ApplicationForm
          job={selectedJob}
          onClose={() => setShowApplicationForm(false)}
          onSuccess={handleApplicationSuccess}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
