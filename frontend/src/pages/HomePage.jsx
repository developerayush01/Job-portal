import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../features/auth/authSlice';
import { ROLES } from '../constants/roles';
import SeekerHome from './seeker/SeekerHome';
import ProviderHome from './provider/ProviderHome';

function HomePage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Welcome, {user?.name}</h1>
        <button
          onClick={() => dispatch(logoutUser())}
          className="bg-red-600 text-white rounded px-4 py-2"
        >
          Logout
        </button>
      </div>

      {user?.role === ROLES.seeker && <SeekerHome />}
      {user?.role === ROLES.provider && <ProviderHome />}
    </div>
  );
}

export default HomePage;