import { Link } from 'react-router-dom';

function JobCard({ job }) {
  return (
    <div className="bg-white rounded-lg shadow p-5">
      <h3 className="text-lg font-semibold">{job.title}</h3>
      <p className="text-sm text-gray-600">{job.company?.name}</p>

      <div className="flex flex-wrap gap-2 text-xs text-gray-600 mt-3">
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

      <Link to={`/jobs/${job.id}`} className="inline-block mt-4 text-blue-600 text-sm">
        View details
      </Link>
    </div>
  );
}

export default JobCard;