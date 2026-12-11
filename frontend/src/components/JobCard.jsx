
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function JobCard({ job }) {
  const companyName = job.company?.name;
  const logoUrl = job.company?.logoUrl;

  const { list: applications } = useSelector(
    (state) => state.applications
  );

  const myApplication = applications.find(
    (app) => String(app.jobId) === String(job.id)
  );

  const hasApplied = Boolean(myApplication);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="flex items-start gap-3">
        {logoUrl ? (
          <img
            src={logoUrl}
            alt={companyName || 'Company logo'}
            className="h-12 w-12 rounded-lg object-cover shrink-0"
          />
        ) : (
          <div className="h-12 w-12 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-semibold text-lg shrink-0">
            {companyName?.charAt(0) || '?'}
          </div>
        )}

        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-tight">
            <Link to={`/jobs/${job.id}`} className="hover:text-blue-600">
              {job.title}
            </Link>
          </h3>
          <p className="text-sm text-gray-600 truncate">{companyName}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-xs mt-4">
        {job.location && (
          <span className="bg-gray-100 text-gray-700 rounded-full px-3 py-1">{job.location}</span>
        )}
        {job.jobType && (
          <span className="bg-gray-100 text-gray-700 rounded-full px-3 py-1">{job.jobType}</span>
        )}
        {job.experienceLevel && (
          <span className="bg-gray-100 text-gray-700 rounded-full px-3 py-1">{job.experienceLevel}</span>
        )}
        {job.category?.name && (
          <span className="bg-blue-50 text-blue-700 rounded-full px-3 py-1">{job.category.name}</span>
        )}
      </div>

      {job.salary && (
        <p className="text-sm font-medium mt-4">
          {job.salary}{job.isNegotiable ? ' (Negotiable)' : ''}
        </p>
      )}

      <div className="flex items-center justify-between mt-auto pt-4 flex-wrap gap-3">
        {job.createdAt && (
          <span className="text-xs text-gray-500">
            Posted {new Date(job.createdAt).toLocaleDateString()}
          </span>
        )}

        <Link to={`/jobs/${job.id}`} className="text-sm text-blue-600 font-medium">
          View details
        </Link>

        {hasApplied ? (
          <button
            type="button"
            disabled
            className="bg-green-600 text-white text-sm rounded-lg px-4 py-2 opacity-90 cursor-default"
          >
            ✓ Applied
          </button>
        ) : (
          job.status === 'Open' && (
            <Link
              to={`/jobs/${job.id}/apply`}
              state={{ from: `/jobs/${job.id}` }}
              className="bg-blue-600 text-white text-sm rounded-lg px-4 py-2 hover:bg-blue-700"
            >
              Apply
            </Link>
          )
        )}
      </div>
    </div>
  );
}

export default JobCard;
