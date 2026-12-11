import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchJobById } from '../../features/jobs/jobsSlice';
import { createApplication, clearApplicationError } from '../../features/applications/applicationSlice';

function ApplyPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user } = useSelector((state) => state.auth);
  const { selectedJob: job, loading: jobLoading, error: jobError } = useSelector((state) => state.jobs);
  const { loading: submitting, error: submitError } = useSelector((state) => state.applications);

  const [coverLetter, setCoverLetter] = useState('');

  const backTo = location.state?.from || `/jobs/${id}`;

  useEffect(() => {
    if (!job || job.id !== id) {
      dispatch(fetchJobById(id));
    }
  }, [dispatch, id, job]);

  useEffect(() => {
    dispatch(clearApplicationError());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(createApplication({ jobId: id, coverLetter }));

    if (createApplication.fulfilled.match(result)) {
      navigate(backTo);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <Link to={backTo} className="text-sm text-blue-600">← Back</Link>

      {jobLoading && <p className="mt-4">Loading job...</p>}
      {jobError && <p className="mt-4 text-red-500">{jobError}</p>}

      {job && (
        <>
          <h1 className="text-2xl font-semibold mt-4">Apply</h1>
          <p className="text-gray-600 mt-1">{job.title} at {job.company?.name}</p>

          <div className="bg-white rounded-lg shadow p-6 mt-4">
            <h2 className="font-medium mb-3">Your details</h2>
            <div className="text-sm text-gray-700 space-y-1 mb-6">
              <p>Name: {user?.name}</p>
              <p>Email: {user?.email}</p>
            </div>

            <form onSubmit={handleSubmit}>
              <h2 className="font-medium mb-3">Application details</h2>

              <label className="block text-sm font-medium mb-1">Cover letter</label>
              <textarea
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                rows={5}
                placeholder="Tell the employer why you're a good fit"
                className="w-full border rounded px-3 py-2 mb-4"
              />

              <div>
                <label className="block text-sm font-medium mb-1">Resume</label>
                <p className="text-xs text-gray-500 mb-4">
                  Resume upload is being built and will appear here.
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="bg-blue-600 text-white rounded px-4 py-2 disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit application'}
              </button>

              {submitError && <p className="text-red-500 text-sm mt-3">{submitError}</p>}
            </form>
          </div>
        </>
      )}
    </div>
  );
}

export default ApplyPage;