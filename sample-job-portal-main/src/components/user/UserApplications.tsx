import { Database } from '../../lib/database.types';
import { Briefcase, MapPin, Calendar, ExternalLink, FileText } from 'lucide-react';

type Application = Database['public']['Tables']['applications']['Row'];
type Job = Database['public']['Tables']['jobs']['Row'];

interface ApplicationWithJob extends Application {
  job: Job | null;
}

interface UserApplicationsProps {
  applications: ApplicationWithJob[];
  loading: boolean;
}

export const UserApplications = ({ applications, loading }: UserApplicationsProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'reviewed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'accepted':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusMessage = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Your application is pending review';
      case 'reviewed':
        return 'Your application has been reviewed';
      case 'accepted':
        return 'Congratulations! Your application has been accepted';
      case 'rejected':
        return 'Your application was not selected';
      default:
        return '';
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
        <p className="text-gray-600">Start browsing jobs and submit your first application</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {applications.map((application) => (
        <div
          key={application.id}
          className="bg-white rounded-lg shadow-md p-6 border border-gray-200"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {application.job?.title}
              </h3>
              <p className="text-lg text-blue-600 font-medium mb-3">
                {application.job?.company}
              </p>
              <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {application.job?.location}
                </div>
                <div className="flex items-center">
                  <Briefcase className="h-4 w-4 mr-1" />
                  {application.job?.job_type}
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  Applied {new Date(application.created_at).toLocaleDateString()}
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span
                className={`px-4 py-2 rounded-lg text-sm font-semibold border ${getStatusColor(
                  application.status
                )}`}
              >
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

          <div className={`p-4 rounded-lg border ${getStatusColor(application.status)}`}>
            <p className="text-sm font-medium">{getStatusMessage(application.status)}</p>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <details className="group">
              <summary className="cursor-pointer text-sm font-medium text-blue-600 hover:text-blue-700 list-none">
                <span className="group-open:hidden">Show Cover Letter</span>
                <span className="hidden group-open:inline">Hide Cover Letter</span>
              </summary>
              <div className="mt-3 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700 whitespace-pre-wrap">
                  {application.cover_letter}
                </p>
              </div>
            </details>
          </div>
        </div>
      ))}
    </div>
  );
};
