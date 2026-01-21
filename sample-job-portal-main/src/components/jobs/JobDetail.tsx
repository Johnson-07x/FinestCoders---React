import { useState, useEffect } from 'react';
import { Database } from '../../lib/database.types';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { X, MapPin, Briefcase, DollarSign, Building2, CheckCircle } from 'lucide-react';

type Job = Database['public']['Tables']['jobs']['Row'];

interface JobDetailProps {
  job: Job;
  onClose: () => void;
  onApply: (job: Job) => void;
}

export const JobDetail = ({ job, onClose, onApply }: JobDetailProps) => {
  const { profile } = useAuth();
  const [hasApplied, setHasApplied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkApplicationStatus();
  }, [job.id, profile?.id]);

  const checkApplicationStatus = async () => {
    if (!profile?.id) {
      setLoading(false);
      return;
    }

    const { data } = await supabase
      .from('applications')
      .select('id')
      .eq('job_id', job.id)
      .eq('user_id', profile.id)
      .maybeSingle();

    setHasApplied(!!data);
    setLoading(false);
  };

  const canApply = profile?.role === 'user' && !hasApplied;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">{job.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <div className="flex items-center gap-2 text-xl text-blue-600 font-semibold mb-4">
              <Building2 className="h-6 w-6" />
              {job.company}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center text-gray-700">
                <MapPin className="h-5 w-5 mr-2 text-gray-500" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Briefcase className="h-5 w-5 mr-2 text-gray-500" />
                <span>{job.job_type}</span>
              </div>
              {job.salary_range && (
                <div className="flex items-center text-gray-700">
                  <DollarSign className="h-5 w-5 mr-2 text-gray-500" />
                  <span>{job.salary_range}</span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Job Description</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{job.description}</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Requirements</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{job.requirements}</p>
            </div>

            {job.benefits && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Benefits</h3>
                <p className="text-gray-700 whitespace-pre-wrap">{job.benefits}</p>
              </div>
            )}

            <div className="pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Posted on {new Date(job.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            {!loading && (
              <>
                {canApply ? (
                  <button
                    onClick={() => onApply(job)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
                  >
                    Apply Now
                  </button>
                ) : hasApplied ? (
                  <div className="flex-1 bg-green-50 text-green-700 font-medium py-3 px-6 rounded-lg flex items-center justify-center gap-2">
                    <CheckCircle className="h-5 w-5" />
                    Already Applied
                  </div>
                ) : profile?.role === 'recruiter' ? (
                  <div className="flex-1 bg-gray-100 text-gray-600 font-medium py-3 px-6 rounded-lg text-center">
                    Recruiters cannot apply to jobs
                  </div>
                ) : null}
              </>
            )}
            <button
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
