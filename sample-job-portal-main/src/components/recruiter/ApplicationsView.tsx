import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Database } from '../../lib/database.types';
import { FileText, Mail, ExternalLink, Calendar } from 'lucide-react';

type Job = Database['public']['Tables']['jobs']['Row'];
type Application = Database['public']['Tables']['applications']['Row'];

interface ApplicationWithDetails extends Application {
  job: Job | null;
  applicant: {
    full_name: string;
    email: string;
    phone: string | null;
  } | null;
}

interface ApplicationsViewProps {
  jobs: Job[];
}

export const ApplicationsView = ({ jobs }: ApplicationsViewProps) => {
  const [applications, setApplications] = useState<ApplicationWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJobId, setSelectedJobId] = useState<string>('all');
  const [selectedApplication, setSelectedApplication] = useState<ApplicationWithDetails | null>(null);

  useEffect(() => {
    fetchApplications();
  }, [jobs]);

  const fetchApplications = async () => {
    if (jobs.length === 0) {
      setLoading(false);
      return;
    }

    const jobIds = jobs.map(job => job.id);

    const { data, error } = await supabase
      .from('applications')
      .select(`
        *,
        job:jobs(*),
        applicant:profiles(full_name, email, phone)
      `)
      .in('job_id', jobIds)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setApplications(data as ApplicationWithDetails[]);
    }
    setLoading(false);
  };

  const handleStatusChange = async (applicationId: string, newStatus: string) => {
    const { error } = await supabase
      .from('applications')
      .update({ status: newStatus })
      .eq('id', applicationId);

    if (!error) {
      fetchApplications();
      if (selectedApplication?.id === applicationId) {
        setSelectedApplication({
          ...selectedApplication,
          status: newStatus as 'pending' | 'reviewed' | 'accepted' | 'rejected',
        });
      }
    }
  };

  const filteredApplications = selectedJobId === 'all'
    ? applications
    : applications.filter(app => app.job_id === selectedJobId);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'reviewed':
        return 'bg-blue-100 text-blue-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-600">Loading applications...</div>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No applications yet</h3>
        <p className="text-gray-600">Applications will appear here once candidates apply to your jobs</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-4">
        <label htmlFor="jobFilter" className="block text-sm font-medium text-gray-700 mb-2">
          Filter by Job
        </label>
        <select
          id="jobFilter"
          value={selectedJobId}
          onChange={(e) => setSelectedJobId(e.target.value)}
          className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
        >
          <option value="all">All Jobs ({applications.length})</option>
          {jobs.map((job) => {
            const count = applications.filter(app => app.job_id === job.id).length;
            return (
              <option key={job.id} value={job.id}>
                {job.title} ({count})
              </option>
            );
          })}
        </select>
      </div>

      <div className="grid gap-4">
        {filteredApplications.map((application) => (
          <div
            key={application.id}
            className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {application.applicant?.full_name}
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  Applied for: <span className="font-medium text-blue-600">{application.job?.title}</span>
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 mr-1" />
                    {application.applicant?.email}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(application.created_at).toLocaleDateString()}
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
                  {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                </span>
                <a
                  href={application.resume_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"
                >
                  <ExternalLink className="h-4 w-4" />
                  View Resume
                </a>
              </div>
            </div>

            <div className="mb-4">
              <button
                onClick={() => setSelectedApplication(selectedApplication?.id === application.id ? null : application)}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                {selectedApplication?.id === application.id ? 'Hide' : 'View'} Cover Letter
              </button>
            </div>

            {selectedApplication?.id === application.id && (
              <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Cover Letter</h4>
                <p className="text-gray-700 whitespace-pre-wrap text-sm">
                  {application.cover_letter}
                </p>
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => handleStatusChange(application.id, 'reviewed')}
                disabled={application.status === 'reviewed'}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Mark Reviewed
              </button>
              <button
                onClick={() => handleStatusChange(application.id, 'accepted')}
                disabled={application.status === 'accepted'}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Accept
              </button>
              <button
                onClick={() => handleStatusChange(application.id, 'rejected')}
                disabled={application.status === 'rejected'}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
