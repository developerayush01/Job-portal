import { Link } from 'react-router-dom';

function SeekerHome() {
  return (
    <div>
      <h2 className="text-lg font-medium mb-3">Job Seeker home</h2>
      <ul className="space-y-2 text-gray-700">
        <li><Link to="/jobs" className="text-blue-600">Browse jobs</Link></li>
        <li>My applications (coming soon)</li>
      </ul>
      <Link to="/my-profile" className="inline-block mt-4 text-blue-600">My Profile</Link>
    </div>
  );
}

export default SeekerHome;