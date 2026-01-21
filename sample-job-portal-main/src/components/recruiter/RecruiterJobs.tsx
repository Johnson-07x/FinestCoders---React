import { Database } from '../../lib/database.types';
import { supabase } from '../../lib/supabase';
import { MapPin, Briefcase, Calendar, Eye, EyeOff } from 'lucide-react';

type Job = Database['public']['Tables']['jobs']['Row'];

interface RecruiterJobsProps {
  jobs: Job[];
  onJobSelect: (job: Job) => void;
  onJobUpdated: () => void;
}

export const RecruiterJobs = ({ jobs, onJobUpdated }: RecruiterJobsProps) => {
  const handleToggleStatus = async (job: Job) => {
    const newStatus = job.status === 'open' ? 'closed' : 'open';

    const { error } = await supabase
      .from('jobs')
      .update({ status: newStatus })
      .eq('id', job.id);

    if (!error) {
      onJobUpdated();
    }
  };

  if (jobs.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <Briefcase className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs posted yet</h3>
        <p className="text-gray-600">Click "Post New Job" to create your first job posting</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {jobs.map((job) => (
        <div
          key={job.id}
          className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
              <p className="text-lg text-blue-600 font-medium">{job.company}</p>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  job.status === 'open'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {job.status === 'open' ? 'Open' : 'Closed'}
              </span>
              <button
                onClick={() => handleToggleStatus(job)}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                title={job.status === 'open' ? 'Close job' : 'Open job'}
              >
                {job.status === 'open' ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
            <div className="flex items-center text-gray-600">
              <MapPin className="h-4 w-4 mr-2" />
              <span className="text-sm">{job.location}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Briefcase className="h-4 w-4 mr-2" />
              <span className="text-sm">{job.job_type}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Calendar className="h-4 w-4 mr-2" />
              <span className="text-sm">
                Posted {new Date(job.created_at).toLocaleDateString()}
              </span>
            </div>
          </div>

          <p className="text-gray-700 text-sm line-clamp-2">
            {job.description}
          </p>
        </div>
      ))}
    </div>
  );
};
