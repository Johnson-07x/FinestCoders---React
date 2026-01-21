import { Database } from '../../lib/database.types';
import { MapPin, Briefcase, DollarSign } from 'lucide-react';

type Job = Database['public']['Tables']['jobs']['Row'];

interface JobCardProps {
  job: Job;
  onClick: () => void;
}

export const JobCard = ({ job, onClick }: JobCardProps) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer p-6 border border-gray-200"
    >
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
        <p className="text-lg text-blue-600 font-medium">{job.company}</p>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-gray-600">
          <MapPin className="h-4 w-4 mr-2" />
          <span className="text-sm">{job.location}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <Briefcase className="h-4 w-4 mr-2" />
          <span className="text-sm">{job.job_type}</span>
        </div>
        {job.salary_range && (
          <div className="flex items-center text-gray-600">
            <DollarSign className="h-4 w-4 mr-2" />
            <span className="text-sm">{job.salary_range}</span>
          </div>
        )}
      </div>

      <p className="text-gray-700 text-sm line-clamp-3 mb-4">
        {job.description}
      </p>

      <div className="pt-4 border-t border-gray-200">
        <span className="text-xs text-gray-500">
          Posted {new Date(job.created_at).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};
