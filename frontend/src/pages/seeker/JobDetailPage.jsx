import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchJobById } from '../../features/jobs/jobsSlice';

function JobDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedJob: job, loading, error } = useSelector((state) => state.jobs);

  useEffect(() => {
    dispatch(fetchJobById(id));
  }, [dispatch, id]);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link to="/jobs" className="text-sm text-blue-600">← Back to jobs</Link>

      {loading && <p className="mt-4">Loading job...</p>}
      {error && <p className="mt-4 text-red-500">{error}</p>}

      {job && (
        <div className="bg-white rounded-lg shadow p-6 mt-4">
          <h1 className="text-2xl font-semibold">{job.title}</h1>
          <p className="text-gray-600 mt-1">{job.company?.name}</p>

          <div className="flex flex-wrap gap-2 text-xs text-gray-600 mt-4">
            {job.location && (
              <span className="bg-gray-100 rounded px-2 py-1">{job.location}</span>
            )}
            {job.jobType && (
              <span className="bg-gray-100 rounded px-2 py-1">{job.jobType}</span>
            )}
            {job.salary && (
              <span className="bg-gray-100 rounded px-2 py-1">{job.salary}</span>
            )}
          </div>

          <h2 className="font-medium mt-6 mb-2">Description</h2>
          <p className="text-gray-700 whitespace-pre-line">{job.description}</p>
        </div>
      )}
    </div>
  );
}

export default JobDetailPage;