import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchActiveJobs } from '../../features/jobs/jobsSlice';
import { fetchMyApplications } from '../../features/applications/applicationSlice';
import { ROLES } from '../../constants/roles';
import JobCard from '../../components/JobCard';

function JobsPage() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.jobs);
  const { list: applications } = useSelector((state) => state.applications);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchActiveJobs());
    if (user?.role === ROLES.seeker) {
      dispatch(fetchMyApplications());
    }
  }, [dispatch, user]);

  const appliedJobIds = useMemo(
    () => new Set(applications.map((app) => app.jobId)),
    [applications]
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Find a job</h1>

      {loading && <p>Loading jobs...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && !error && list.length === 0 && (
        <p className="text-gray-600">No jobs available right now.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((job) => (
          <JobCard key={job.id} job={job} hasApplied={appliedJobIds.has(job.id)} />
        ))}
      </div>
    </div>
  );
}

export default JobsPage;