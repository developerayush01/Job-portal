import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchActiveJobs } from '../../features/jobs/jobsSlice';
import JobCard from '../../components/JobCard';

function JobsPage() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.jobs);

  useEffect(() => {
    dispatch(fetchActiveJobs());
  }, [dispatch]);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Find a job</h1>

      {loading && <p>Loading jobs...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && !error && list.length === 0 && (
        <p className="text-gray-600">No jobs available right now.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}

export default JobsPage;