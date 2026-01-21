import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Database } from '../../lib/database.types';
import { PostJobForm } from './PostJobForm';
import { RecruiterJobs } from './RecruiterJobs';
import { ApplicationsView } from './ApplicationsView';
import { Plus, Briefcase, FileText } from 'lucide-react';

type Job = Database['public']['Tables']['jobs']['Row'];

export const RecruiterDashboard = () => {
  const { profile } = useAuth();
  const [activeTab, setActiveTab] = useState<'jobs' | 'applications'>('jobs');
  const [showPostJobForm, setShowPostJobForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    if (profile?.id) {
      fetchJobs();
    }
  }, [profile?.id]);

  const fetchJobs = async () => {
    if (!profile?.id) return;

    const { data, error } = await supabase
      .from('jobs')
      .select('*')
      .eq('recruiter_id', profile.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setJobs(data);
    }
  };

  const handleJobPosted = () => {
    setShowPostJobForm(false);
    fetchJobs();
  };

  const handleJobUpdated = () => {
    fetchJobs();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Recruiter Dashboard</h1>
        <p className="text-gray-600">Manage your job postings and applications</p>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'jobs'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Briefcase className="h-5 w-5" />
            My Jobs
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'applications'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <FileText className="h-5 w-5" />
            Applications
          </button>
        </div>

        {activeTab === 'jobs' && (
          <button
            onClick={() => setShowPostJobForm(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <Plus className="h-5 w-5" />
            Post New Job
          </button>
        )}
      </div>

      {activeTab === 'jobs' ? (
        <RecruiterJobs
          jobs={jobs}
          onJobSelect={setSelectedJob}
          onJobUpdated={handleJobUpdated}
        />
      ) : (
        <ApplicationsView jobs={jobs} />
      )}

      {showPostJobForm && (
        <PostJobForm
          onClose={() => setShowPostJobForm(false)}
          onSuccess={handleJobPosted}
        />
      )}
    </div>
  );
};
