import { Link } from 'react-router-dom';

function ProviderHome() {
  return (
    <div>
      <h2 className="text-lg font-medium mb-3">Job Provider home</h2>
      <ul className="space-y-2 text-gray-700">
        <li>Post a job (coming soon)</li>
        <li>My jobs and applicants (coming soon)</li>
      </ul>
      <Link to="/my-profile" className="inline-block mt-4 text-blue-600">My Profile</Link>
    </div>
  );
}

export default ProviderHome;