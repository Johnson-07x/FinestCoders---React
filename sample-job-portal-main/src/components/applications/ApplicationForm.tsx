import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Database } from '../../lib/database.types';
import { X, FileText } from 'lucide-react';

type Job = Database['public']['Tables']['jobs']['Row'];

interface ApplicationFormProps {
  job: Job;
  onClose: () => void;
  onSuccess: () => void;
}

export const ApplicationForm = ({ job, onClose, onSuccess }: ApplicationFormProps) => {
  const { profile } = useAuth();
  const [coverLetter, setCoverLetter] = useState('');
  const [resumeUrl, setResumeUrl] = useState(profile?.resume_url || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!profile?.id) {
      setError('You must be logged in to apply');
      return;
    }

    if (!coverLetter.trim()) {
      setError('Cover letter is required');
      return;
    }

    if (!resumeUrl.trim()) {
      setError('Resume URL is required');
      return;
    }

    setLoading(true);

    const { error: applicationError } = await supabase
      .from('applications')
      .insert({
        job_id: job.id,
        user_id: profile.id,
        cover_letter: coverLetter,
        resume_url: resumeUrl,
      });

    if (applicationError) {
      setError(applicationError.message);
      setLoading(false);
      return;
    }

    if (resumeUrl !== profile.resume_url) {
      await supabase
        .from('profiles')
        .update({ resume_url: resumeUrl })
        .eq('id', profile.id);
    }

    onSuccess();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Apply for Position</h2>
            <p className="text-sm text-gray-600 mt-1">{job.title} at {job.company}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div className="space-y-6">
            <div>
              <label htmlFor="resumeUrl" className="block text-sm font-medium text-gray-700 mb-2">
                Resume URL
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="resumeUrl"
                  type="url"
                  required
                  value={resumeUrl}
                  onChange={(e) => setResumeUrl(e.target.value)}
                  placeholder="https://example.com/your-resume.pdf"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <p className="mt-1 text-sm text-gray-500">
                Provide a link to your resume (Google Drive, Dropbox, etc.)
              </p>
            </div>

            <div>
              <label htmlFor="coverLetter" className="block text-sm font-medium text-gray-700 mb-2">
                Cover Letter
              </label>
              <textarea
                id="coverLetter"
                required
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                rows={10}
                placeholder="Tell us why you're a great fit for this position..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              />
              <p className="mt-1 text-sm text-gray-500">
                {coverLetter.length} characters
              </p>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting...' : 'Submit Application'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
