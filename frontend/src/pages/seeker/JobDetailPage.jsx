import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchJobById } from '../../features/jobs/jobsSlice';
import { fetchMyApplications } from '../../features/applications/applicationSlice';
import { ROLES } from '../../constants/roles';

function JobDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedJob: job, loading, error } = useSelector((state) => state.jobs);
  const { list: applications } = useSelector((state) => state.applications);
  const { user } = useSelector((state) => state.auth);

  const hasApplied = applications.some((app) => app.jobId === job?.id);

  useEffect(() => {
    dispatch(fetchJobById(id));
    if (user?.role === ROLES.seeker) {
      dispatch(fetchMyApplications());
    }
  }, [dispatch, id, user]);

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
            {job.experienceLevel && (
              <span className="bg-gray-100 rounded px-2 py-1">{job.experienceLevel}</span>
            )}
            {job.category?.name && (
              <span className="bg-gray-100 rounded px-2 py-1">{job.category.name}</span>
            )}
          </div>

          {job.salary && (
            <p className="font-medium mt-4">
              {job.salary}{job.isNegotiable ? ' (Negotiable)' : ''}
            </p>
          )}
          <p className="text-xs text-gray-500 mt-1">
            Posted {new Date(job.createdAt).toLocaleDateString()}
          </p>

          {hasApplied ? (
            <button
              type="button"
              disabled
              className="inline-block bg-green-600 text-white text-sm rounded-lg px-4 py-2 mt-4 opacity-90 cursor-default"
            >
              Applied
            </button>
          ) : (
            job.status === 'Open' && (
              <Link
                to={`/jobs/${job.id}/apply`}
                state={{ from: `/jobs/${job.id}` }}
                className="inline-block bg-blue-600 text-white text-sm rounded-lg px-4 py-2 mt-4 hover:bg-blue-700"
              >
                Apply for this job
              </Link>
            )
          )}

          <h2 className="font-medium mt-6 mb-2">Description</h2>
          <p className="text-gray-700 whitespace-pre-line">{job.description}</p>

          {job.company && (
            <div className="border-t mt-6 pt-4">
              <h2 className="font-medium mb-2">About {job.company.name}</h2>
              <p className="text-gray-700 text-sm">{job.company.description}</p>
              {job.company.location && (
                <p className="text-sm text-gray-500 mt-1">{job.company.location}</p>
              )}
              {job.company.website && (
                <a
                  href={job.company.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-blue-600"
                >
                  Website
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default JobDetailPage;